# Entrega

- [x] Partir da main atual e preservar o redesign existente.
- [x] Listar PDFs anexados pelo Core, com paginação e estados de erro/vazio.
- [x] Baixar o original autenticado, sem geração de relatórios ou TXT.
- [x] Preservar a conta real ao continuar pelo diálogo demonstrativo.
- [x] Teste Node: filtro, paginação, bytes/nome, JWT, erros HTTP/rede/arquivo vazio.
- [x] ESLint e build (incluindo TypeScript).
- [x] Formatação com `--end-of-line auto` no checkout Windows.
- [x] Navegador: login real, PDFs existentes, download com nome acentuado/.PDF.
- [x] Comparação SHA-256 do download ao original anexado.
- [x] Core: download sem token bloqueado (401), outra organização bloqueada (404).

## Observações

`npm run format:check` sem override aponta CRLF em 167 arquivos preexistentes
do checkout Windows. Não reformatar arquivos alheios ao fluxo; o check com
`npm run format:check -- --end-of-line auto` passa.

A sessão continua em memória, como na main: após recarregar é necessário entrar
novamente. Sem VITE_API_URL a demonstração anterior permanece intacta.
