# Como cuidar do site do Garden Bistro

[Site publicado](https://garden-bistro.gonzaloberlati.workers.dev/) · [GitHub](https://github.com/Gberlati/garden-bistro) · [Cloudflare](https://dash.cloudflare.com/) · [Claude Code](https://claude.ai/code)

## Editar o site sem assinatura paga

- **Google Antigravity Free.** É a opção indicada para pedir alterações completas pelo navegador. Entre com uma conta pessoal do Google, crie um projeto a partir do repositório `Gberlati/garden-bistro` e conecte a integração do GitHub. Peça que a ferramenta faça a mudança em uma branch e abra um pull request. O plano gratuito tem uma cota semanal. [Plano gratuito](https://antigravity.google/pricing/) · [Conectar o GitHub](https://antigravity.google/docs/remote-agents/)
- **Claude Free + editor do GitHub.** Para corrigir um texto ou link, peça ao chat uma sugestão, abra o arquivo no GitHub e clique no lápis para editar. Salve a mudança em uma nova branch e abra um pull request. O **Claude Code**, que edita o repositório diretamente, exige um plano pago ou acesso à API. [Editor do GitHub](https://docs.github.com/en/codespaces/the-githubdev-web-based-editor) · [Planos do Claude Code](https://support.claude.com/en/articles/14554922-claude-code-user-faq)

Os dois caminhos usam a mesma revisão no GitHub e a mesma publicação automática no Cloudflare.

## Publicar uma mudança

1. Escolha uma opção acima. Se já usa o **Claude Code**, conecte sua conta GitHub e selecione `garden-bistro`. Sua conta GitHub precisa ter acesso de escrita para criar uma branch no repositório. [Configurar o Claude Code na nuvem](https://code.claude.com/docs/en/claude-code-on-the-web)
2. Peça uma mudança por vez. Exemplo para copiar:

   > Atualize o texto da seção de eventos no site. Use este texto: [cole o texto]. Faça a mudança em uma branch, rode as verificações e abra um pull request. Diga onde posso conferir o resultado. Deixe a publicação comigo.

3. Abra o link do **pull request** (PR), que é a proposta de alteração. Confira o resumo e a aba **Files changed**. Espere o check **Verificar site** ficar verde. Se algo sair diferente do pedido, peça um ajuste no mesmo PR.
4. Se estiver tudo certo, use **Squash and merge**. Depois de passar nas verificações de `main`, o GitHub Actions solicita a publicação ao Cloudflare Workers Builds. Em **Workers & Pages → garden-bistro → Builds**, espere o build terminar com sucesso e confira a página pública no celular.

Se um build falhar, abra o log em **Builds** e compartilhe com a IA só as linhas do erro. Peça uma correção em um novo PR. Se o deploy falhar antes de publicar, a última versão publicada continua atendendo o site.

## Voltar atrás

- **Desfazer no GitHub.** Abra o PR que causou o problema, clique em **Revert** e faça o merge do PR de reversão depois que o check ficar verde. Se houver conflito ou o botão estiver indisponível, peça ao Claude para abrir um PR que desfaça aquele PR específico, preservando as mudanças posteriores. [Reverter um PR](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/reverting-a-pull-request)
- **Recuperar o site com urgência.** No Cloudflare, abra **Workers & Pages → garden-bistro → Deployments**, escolha a última versão que funcionava e use **Rollback**. Depois faça a reversão no GitHub para que o próximo deploy também tenha a correção. [Rollback no Cloudflare](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)
- **Recuperar conteúdo do painel.** Mudanças de cardápio, horários e fotos salvas no painel ficam no D1 e no R2. Um rollback de código mantém esses dados. Corrija pelo painel quando possível. Para uma restauração de D1, um responsável técnico deve exportar a base atual antes de usar o Time Travel. [D1 Time Travel](https://developers.cloudflare.com/d1/reference/time-travel/)

## Configuração para quem recebe o projeto

- O repositório e o Worker precisam de um responsável com acesso administrativo. Convide as pessoas responsáveis para suas próprias contas e combine a transferência de propriedade antes de remover a conta anterior.
- Em **Workers & Pages → garden-bistro → Settings → Builds**, conecte o repositório GitHub e selecione `main` como branch de produção, raiz `/`, comando de build `npm run check && npm run build:cloudflare` e comando de deploy `npm exec -- wrangler deploy`. Crie um [Deploy Hook](https://developers.cloudflare.com/workers/ci-cd/builds/deploy-hooks/) para `main` e salve a URL como o segredo `CLOUDFLARE_DEPLOY_HOOK` em **GitHub → Settings → Secrets and variables → Actions**. O GitHub Actions é responsável por acionar a publicação. Configure as exclusões de observação do build com `**` para evitar que o Cloudflare também dispare uma segunda compilação a partir do mesmo push. Mantenha os builds de outras branches desativados enquanto os bindings de prévia não estiverem isolados do D1 e R2 de produção. [Configuração do Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
- Para liberar o painel, ative o Cloudflare Zero Trust Free e configure uma aplicação Access com regra de permissão por e-mail nos caminhos `/admin/*` e `/garden-bistro/admin/*` do site. Inclua também os caminhos sem a barra final conforme a configuração da aplicação. No Worker, configure `CF_ACCESS_TEAM_DOMAIN` e `CF_ACCESS_AUD` com os valores da aplicação. Teste com uma pessoa autorizada e em uma janela anônima. O site público deve continuar acessível. [Cloudflare Access por hostname ou caminho](https://developers.cloudflare.com/workers/configuration/cloudflare-access/)
- O **GitHub Actions** é gratuito para este repositório público com os executores padrão. O **Cloudflare Workers Builds** inclui **3.000 minutos de compilação por mês** no plano gratuito. Acompanhe também o uso de Workers e D1. O bucket **R2 Standard** tem franquia gratuita e pode gerar cobrança se o armazenamento ou as operações ultrapassarem essa franquia. [GitHub Actions](https://docs.github.com/en/billing/concepts/product-billing/github-actions) · [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/) · [R2](https://developers.cloudflare.com/r2/pricing/)
