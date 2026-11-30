// Run: node tests/original-pdfs.mjs
// Native Node assertions + the project's TypeScript compiler; no new dependency.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import ts from 'typescript'

const root = fileURLToPath(new URL('../', import.meta.url))
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('@/')) {
      return {
        url: pathToFileURL(resolve(root, 'src', `${specifier.slice(2)}.ts`)).href,
        shortCircuit: true,
      }
    }
    return nextResolve(specifier, context)
  },
  load(url, context, nextLoad) {
    if (url.endsWith('.ts')) {
      const source = readFileSync(fileURLToPath(url), 'utf8').replace(
        'import.meta.env.VITE_API_URL',
        JSON.stringify('http://api.test'),
      )
      return {
        format: 'module',
        source: ts.transpileModule(source, {
          compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
        }).outputText,
        shortCircuit: true,
      }
    }
    return nextLoad(url, context)
  },
})

const { listOriginalPdfs, downloadOriginalPdf } = await import('../src/services/original-pdfs.ts')
const { setAuthToken, HttpError } = await import('../src/services/http.ts')
const pdf = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  fileName: 'proteção de dados.PDF',
  size: 15,
  createdAt: '2026-11-30T12:00:00Z',
}
let calls = []
let respond = () => new Response()
globalThis.fetch = async (url, options) => {
  calls.push({ url, options })
  return respond()
}
let clicks = 0
let downloadedBlob
let filename
globalThis.document = {
  body: { append() {} },
  createElement() {
    return {
      set href(value) {
        assert.equal(value, 'blob:test')
      },
      set download(value) {
        filename = value
      },
      click() {
        clicks += 1
      },
      remove() {},
    }
  },
}
URL.createObjectURL = (blob) => {
  downloadedBlob = blob
  return 'blob:test'
}
URL.revokeObjectURL = () => {}

await assert.rejects(
  downloadOriginalPdf(pdf),
  (error) => error instanceof HttpError && error.status === 401,
)
assert.equal(calls.length, 0)
setAuthToken('test-only-token')
respond = () =>
  Response.json({
    items: [pdf, { ...pdf, fileName: 'arquivo.txt' }],
    page: 2,
    hasMore: true,
  })
const page = await listOriginalPdfs(2)
assert.equal(page.items.length, 1)
assert.equal(page.items[0].fileName, pdf.fileName)
assert.equal(page.hasMore, true)
assert.match(calls.at(-1).url, /page=2$/)
respond = () => Response.json({ items: [], page: 3, hasMore: true })
assert.equal((await listOriginalPdfs(3)).hasMore, true)

const original = new TextEncoder().encode('%PDF-1.4\noriginal bytes\n%%EOF')
respond = () => new Response(original, { headers: { 'Content-Type': 'application/octet-stream' } })
await downloadOriginalPdf(pdf)
assert.equal(filename, pdf.fileName)
assert.deepEqual(new Uint8Array(await downloadedBlob.arrayBuffer()), original)
assert.equal(clicks, 1)
assert.equal(calls.at(-1).options.headers.Authorization, 'Bearer test-only-token')
assert.equal(calls.at(-1).options.cache, 'no-store')
assert.equal(calls.at(-1).url, `http://api.test/api/v1/documents/${pdf.id}/download`)
for (const status of [401, 403, 404, 500]) {
  respond = () => Response.json({ title: 'Error' }, { status })
  await assert.rejects(
    downloadOriginalPdf(pdf),
    (error) => error instanceof HttpError && error.status === status,
  )
}
respond = () => new Response()
await assert.rejects(downloadOriginalPdf(pdf), /arquivo vazio/)
respond = () => {
  throw new TypeError('offline')
}
await assert.rejects(downloadOriginalPdf(pdf), /conectar/)
assert.equal(clicks, 1, 'Errors must never trigger a file download')
await assert.rejects(downloadOriginalPdf({ ...pdf, id: '../other' }))
setAuthToken(null)
console.log('PASS: PDF filtering/pagination, original bytes/name, JWT, HTTP/network/empty errors')
