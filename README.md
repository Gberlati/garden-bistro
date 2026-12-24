# Garden Bistrô Vegano

Site do restaurante e painel de publicação do almoço. A reserva é uma consulta por WhatsApp. A equipe confirma o atendimento, o valor e a disponibilidade.

[Guia da equipe](docs/guia-da-equipe.md) · [Operação e vendas](docs/worklog.md)

## Desenvolvimento

Use Node 24 e npm. Rode os comandos na raiz do repositório.

```sh
npm ci
npm run check
npm run cf:db:local
npm run dev
```

Abra a URL local do Wrangler e o painel em `/admin/`. O desenvolvimento usa D1 e R2 locais. A autenticação local é simulada. Mantenha o servidor em localhost. Execute novamente `npm run build` após editar arquivos estáticos.

## Estrutura

- `site/` contém a página, as imagens e as regras de atendimento em `service.js`.
- `admin/` edita o prato, a operação e os dados de contato.
- `worker/` atende a API, valida o Cloudflare Access e usa D1 e R2. A migração fica em `cloudflare/migrations/`.
- `content/garden-content.json` é a configuração inicial. O D1 tem prioridade.
- `npm run build:cloudflare` cria `dist/`, inclui somente os ícones usados e prepara os arquivos para o Worker. Para conferir o layout sem servidor, abra `dist/index.html`. Essa prévia usa os dados de exemplo.

O CI verifica cada PR. Somente o merge em `main` aciona a publicação. A equipe administra os acessos e os dados de produção.
