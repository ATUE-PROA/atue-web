import { cloneDiagnosticReport, parseDiagnosticReport } from '@/lib/diagnostics'
import { mockGetDiagnostic, mockRequestDiagnostic } from '@/mocks/diagnostics'
import { isApiConfigured, requestJson } from '@/services/http'
import type { DiagnosticReport } from '@/types/api'

/**
 * Último resultado mantido em memória.
 *
 * A Core API ainda não expõe leitura de histórico. O cache preserva o
 * resultado entre navegações da SPA; recarregar a página limpa o cache,
 * assim como a sessão JWT em memória.
 */
let latestReport: DiagnosticReport | null = null

export async function getDiagnostic(): Promise<DiagnosticReport | null> {
  if (!isApiConfigured()) {
    return mockGetDiagnostic()
  }

  return latestReport ? cloneDiagnosticReport(latestReport) : null
}

export function setLatestDiagnostic(report: DiagnosticReport): void {
  latestReport = cloneDiagnosticReport(report)
}

export async function requestDiagnostic(url: string): Promise<DiagnosticReport> {
  if (!isApiConfigured()) {
    return mockRequestDiagnostic(url)
  }

  const report = await requestJson('/api/v1/diagnostics', parseDiagnosticReport, {
    method: 'POST',
    body: { url },
    headers: { 'Idempotency-Key': crypto.randomUUID() },
  })

  // A API pode omitir a URL; a requisição já a informa para a tela.
  const result = { ...report, url: report.url ?? url }
  latestReport = cloneDiagnosticReport(result)
  return result
}
