import { z } from 'zod'
import { downloadBlob } from '@/lib/download'
import { API_BASE_URL, getAuthToken, HttpError, requestJson } from '@/services/http'

const originalPdfSchema = z.object({
  id: z.uuid(),
  fileName: z.string(),
  size: z.number().nonnegative(),
  createdAt: z.iso.datetime({ offset: true }),
})

const pageSchema = z.object({
  items: z.array(originalPdfSchema),
  page: z.number().int().positive(),
  hasMore: z.boolean(),
})

export type OriginalPdf = z.infer<typeof originalPdfSchema>

export function listOriginalPdfs(page: number) {
  return requestJson(
    `/api/v1/documents?page=${page}`,
    (value) => {
      const result = pageSchema.parse(value)
      return { ...result, items: result.items.filter((item) => /\.pdf$/i.test(item.fileName)) }
    },
    { signal: AbortSignal.timeout(30_000) },
  )
}

export async function downloadOriginalPdf(pdf: OriginalPdf): Promise<void> {
  const id = z.uuid().parse(pdf.id)
  const token = getAuthToken()
  if (!token) throw new HttpError('Entre na sua conta para baixar o PDF.', 401, null)
  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}/api/v1/documents/${id}/download`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(120_000),
      cache: 'no-store',
    })
  } catch {
    throw new Error('Não foi possível conectar ao serviço. Tente baixar o PDF novamente.')
  }
  if (!response.ok) {
    const message =
      response.status === 401
        ? 'Sua sessão expirou. Entre na conta novamente.'
        : response.status === 404
          ? 'O PDF original não está disponível para sua conta.'
          : 'Não foi possível baixar o PDF. Tente novamente.'
    throw new HttpError(message, response.status, null)
  }
  const blob = await response.blob()
  if (!blob.size) throw new Error('O serviço retornou um arquivo vazio. Tente novamente.')
  downloadBlob(blob, pdf.fileName)
}
