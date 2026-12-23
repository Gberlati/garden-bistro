# Garden Bistro

O site publicado é o Worker `garden-bistro`. O conteúdo está em português do Brasil. O guia de operação está em [docs/guia-da-equipe.md](docs/guia-da-equipe.md).

- Use uma branch própria e abra um pull request para `main`. Deixe o merge com a equipe.
- Edite o site em `site/`, o painel em `admin/` e o Worker em `worker/`. O build usa `content/garden-content.json` como conteúdo padrão. Quando existe conteúdo salvo no D1, ele tem prioridade.
- Rode `npm ci`, `npm run check` e `npm run build:cloudflare`. Informe o que mudou, como verificar e o resultado dos testes.
- Faça testes com dados locais. A equipe controla os deploys, as migrações de produção, as credenciais e as permissões. Guarde esses dados fora do repositório público.
