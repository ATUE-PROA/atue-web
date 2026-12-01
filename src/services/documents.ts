import {
  mockAnalyzeDocument,
  mockGetDocuments,
  mockGetDownloadContent,
  mockGetDownloads,
} from '@/mocks/documents'
import { setLatestDiagnostic } from '@/services/diagnostic'
import type {
  AnalysisProgressListener,
  DocumentAnalysisResult,
  DocumentAnalysisTarget,
  DownloadContent,
  DownloadItem,
  SampleDocument,
} from '@/types/documents.types'

export function getDocuments(): Promise<SampleDocument[]> {
  return mockGetDocuments()
}

export async function analyzeDocument(
  target: DocumentAnalysisTarget,
  onProgress?: AnalysisProgressListener,
): Promise<DocumentAnalysisResult> {
  const result = await mockAnalyzeDocument(target, onProgress)
  setLatestDiagnostic(result.report)
  return result
}

export function getDownloads(): Promise<DownloadItem[]> {
  return mockGetDownloads()
}

export function getDownloadContent(itemId: string): Promise<DownloadContent> {
  return mockGetDownloadContent(itemId)
}
