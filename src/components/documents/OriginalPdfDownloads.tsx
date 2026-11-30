import { useEffect, useRef, useState } from 'react'
import { Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { FormAlert } from '@/components/ui/form-alert'
import { SectionCard } from '@/components/ui/section-card'
import { useAuth } from '@/contexts/auth-context'
import { formatDocumentDateTime } from '@/lib/documents'
import { downloadOriginalPdf, listOriginalPdfs, type OriginalPdf } from '@/services/original-pdfs'

export function OriginalPdfDownloads() {
  const { user } = useAuth()
  return <PdfList key={user?.user.id ?? 'signed-out'} signedIn={!!user} />
}

function PdfList({ signedIn }: { signedIn: boolean }) {
  const [items, setItems] = useState<OriginalPdf[]>([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [downloadError, setDownloadError] = useState('')
  const [pendingId, setPendingId] = useState('')
  const [reload, setReload] = useState(0)
  const downloading = useRef(false)

  useEffect(() => {
    let active = true
    if (!signedIn) return
    listOriginalPdfs(page)
      .then((result) => {
        if (!active) return
        setItems(result.items)
        setHasMore(result.hasMore)
      })
      .catch(() => {
        if (active) setLoadError('Não foi possível carregar os PDFs da sua organização.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [signedIn, page, reload])

  function refresh(nextPage: number) {
    setLoading(true)
    setLoadError('')
    setDownloadError('')
    setItems([])
    setHasMore(false)
    setPage(nextPage)
    setReload((value) => value + 1)
  }

  async function download(pdf: OriginalPdf) {
    if (downloading.current) return
    downloading.current = true
    setPendingId(pdf.id)
    setDownloadError('')
    try {
      await downloadOriginalPdf(pdf)
    } catch (cause: unknown) {
      setDownloadError(cause instanceof Error ? cause.message : 'Não foi possível baixar o PDF.')
    } finally {
      downloading.current = false
      setPendingId('')
    }
  }

  return (
    <SectionCard
      title="Central de Downloads"
      description="Baixe o PDF original anexado para validação. O arquivo não é modificado e não depende do resultado da análise."
    >
      {!signedIn ? (
        <p>
          <Link to="/login" className="underline underline-offset-4">
            Entre na sua conta
          </Link>{' '}
          para acessar os PDFs da sua organização.
        </p>
      ) : (
        <>
          {loading ? <p role="status">Carregando PDFs…</p> : null}
          {loadError ? (
            <FormAlert tone="error" title="Falha ao carregar arquivos" description={loadError} />
          ) : null}
          {downloadError ? (
            <FormAlert tone="error" title="Falha no download" description={downloadError} />
          ) : null}
          {!loading && !loadError && !items.length ? (
            <p className="text-sm text-muted-foreground">
              Nenhum PDF anexado nesta página. Os arquivos das outras páginas continuam disponíveis.
            </p>
          ) : null}
          <ul className="divide-y divide-border">
            {items.map((pdf) => (
              <li
                key={pdf.id}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="break-words font-semibold">{pdf.fileName}</p>
                  <p className="mt-1 text-sm tabular-nums text-muted-foreground">
                    {Math.ceil(pdf.size / 1024)} KiB · {formatDocumentDateTime(pdf.createdAt)}
                  </p>
                </div>
                <Button
                  variant="outline"
                  disabled={!!pendingId}
                  aria-label={`Baixar PDF original: ${pdf.fileName}`}
                  onClick={() => void download(pdf)}
                >
                  <Download aria-hidden="true" />
                  {pendingId === pdf.id ? 'Baixando…' : 'Baixar PDF original'}
                </Button>
              </li>
            ))}
          </ul>
          <p role="status" aria-live="polite" className="sr-only">
            {pendingId ? 'Preparando download do PDF original.' : ''}
          </p>
          <nav aria-label="Páginas de PDFs" className="mt-4 flex flex-wrap items-center gap-3">
            <Button
              variant="outline"
              disabled={loading || !!pendingId || page === 1}
              onClick={() => refresh(page - 1)}
            >
              Anterior
            </Button>
            <span className="text-sm tabular-nums">Página {page}</span>
            <Button
              variant="outline"
              disabled={loading || !!pendingId || !hasMore}
              onClick={() => refresh(page + 1)}
            >
              Próxima
            </Button>
            <Button
              variant="outline"
              disabled={loading || !!pendingId}
              onClick={() => refresh(page)}
            >
              {loadError ? 'Tentar novamente' : 'Atualizar'}
            </Button>
          </nav>
        </>
      )}
    </SectionCard>
  )
}
