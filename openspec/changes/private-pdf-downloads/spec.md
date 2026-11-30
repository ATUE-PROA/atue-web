# Download privado do PDF original

## Escopo

Na aba Central de Downloads, quando VITE_API_URL estiver configurada, listar os
PDFs já anexados à organização autenticada e baixar o original pelo Core:

- GET /api/v1/documents?page=N
- GET /api/v1/documents/{id}/download
- Authorization: Bearer usando a sessão existente.

Não gerar relatórios, converter arquivos, exportar TXT, alterar a análise ou
introduzir upload. Os outros fluxos demonstrativos e o visual atual são mantidos.
O Core já possui essas rotas na main (PR ATUE-PROA/atue-core-api#15).

## Requisitos

- Exibir nome, data e tamanho do PDF, com paginação, estado vazio, carregamento,
  falha e tentativa novamente. Não esconder páginas só porque não contêm PDFs.
- Arquivo com extensão .pdf, inclusive maiúscula, é baixado com nome e bytes
  originais. Não requer análise concluída.
- Não criar URL pública nem colocar token na URL; erros HTTP não viram arquivos.
- API indisponível não pode cair silenciosamente em dados demonstrativos.
- Sem VITE_API_URL, preservar a central demonstrativa existente.
- A entrada demonstrativa do diálogo de plano não pode substituir a conta real
  enquanto a API está configurada.

## Aceitação

- Baixar PDF com nome acentuado e extensão maiúscula; comparar SHA-256 ao upload.
- Confirmar 401 sem autenticação e 404 para arquivo de outra organização.
- Falha e repetição de download; confirmar que o botão é liberado.
- Navegar páginas e confirmar que erros não mostram dados de outra página.
- Validar lint, formatação, TypeScript e build do PR.
