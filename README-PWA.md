# Pontos Itapaci — versão web/PWA (iPhone)

Versão web do aplicativo **Pontos Itapaci** para quem usa iPhone (e qualquer
navegador). É o **mesmo servidor** do aplicativo Android: mesmos cadastros,
mesmos pontos, mesma aprovação do administrador. Quem usa Android **não
precisa instalar nada novo** — continua com o APK.

Não passa pela App Store e não tem taxa da Apple. A pessoa abre um link no
Safari e adiciona à Tela de Início, ficando um ícone igual a aplicativo.

## Como a pessoa do iPhone usa

1. Abra o link do app no **Safari** (precisa ser o Safari para virar ícone).
2. Toque em **Compartilhar** (quadrado com seta para cima).
3. Toque em **Adicionar à Tela de Início** e confirme.
4. Abra pelo ícone **Pontos Itapaci**, faça login ou cadastre-se.
5. Cadastro novo fica **aguardando aprovação** do administrador — antes de
   aprovar, a pessoa não vê nenhum ponto. Avise o Fabio com nome e e-mail.

Quem já tem cadastro no Android usa o **mesmo e-mail e senha**.

## O que funciona

- Login, cadastro (nome/e-mail/telefone/senha), tela de aguardando
  aprovação/recusado/desativado, sair da conta, sessão lembrada no aparelho.
- Lista de pontos com busca e filtros (status, categoria, risco) e ordenação.
- Detalhe do ponto, ver pino ou buscar endereço no Google Maps, compartilhar resumo.
- Criar/editar ponto (operador e administrador; visualizador só lê), com os
  mesmos campos do Android.
- **Usar minha localização** (GPS do iPhone), **Marcar no Google Maps** +
  **Colar coordenadas** (aceita `-14.96648, -49.54718`, formato pt-BR,
  hemisfério, graus/minutos/segundos e link do Maps).
- Exportar **KML** (pinos para o Google My Maps) e **CSV**.
- Administrador: tela **Equipe** para aprovar como operador/visualizador,
  recusar, desativar, reativar e trocar papel — igual ao Android.
- Exclusão é lógica (soft delete): só quem criou ou o administrador exclui;
  o administrador pode restaurar.

## Segurança

- Os dados ficam no Supabase e só aparecem para quem o administrador aprovou
  (políticas RLS no banco). Sem login, a API nega tudo.
- A chave que vai no código é a *publishable*, pública por desenho — ela
  sozinha não abre nenhum dado. Nunca coloque aqui a chave
  secret/service_role nem a senha do banco.
- O service worker guarda em cache só a “casca” do app (HTML/ícones).
  **Dados de pontos e login nunca são cacheados** — sempre vêm da rede.
  Por isso, sem internet o app abre, mas não mostra os pontos.
- KML/CSV exportados mostram os pontos a quem tiver o arquivo. Guarde e
  compartilhe com o mesmo cuidado dos pontos em si.
- Como o cadastro não confirma e-mail, confira a identidade da pessoa fora
  do app antes de aprovar.

## Hospedagem (para gerar o link da equipe)

Os arquivos desta pasta são estáticos e funcionam em qualquer hospedagem
HTTPS. **Recomendação: Cloudflare Pages (grátis)** — banda ilimitada para
arquivos estáticos, endereço `*.pages.dev`, aceita upload direto da pasta/ZIP
sem repositório público.

Passo a passo resumido:

1. Crie a conta gratuita em dash.cloudflare.com (sem cartão).
2. **Workers & Pages → Create → Pages → Upload assets**, dê um nome ao
   projeto (ex.: `pontos-itapaci`) e envie o conteúdo desta pasta
   (ou o ZIP `Pontos-Itapaci-PWA.zip`).
3. O link fica algo como `https://pontos-itapaci.pages.dev` — é esse link
   que vai para a equipe.
4. **Importante para “Esqueci minha senha” funcionar:** no painel do
   Supabase, em **Authentication → URL Configuration**, coloque esse link
   como **Site URL** e adicione-o também em **Redirect URLs**. Hoje a Site
   URL está como `http://localhost:3000`, então o link de recuperação
   apontaria para o lugar errado.
5. Para atualizar o app depois: envie a pasta de novo no mesmo projeto
   (Create deployment). Quem já adicionou à Tela de Início pega a versão
   nova ao abrir com internet.

Alternativas avaliadas:

- **GitHub Pages**: grátis na conta que o Fabio já tem, mas no plano
  gratuito o repositório precisa ser **público** (código e endereço do
  servidor visíveis para qualquer um) e os termos desaconselham uso com
  senhas/dados sensíveis. Funciona, mas expõe mais do que o necessário.
- **Supabase Storage/Edge Functions**: **não serve** para hospedar o HTML —
  o Supabase entrega HTML como texto puro com CSP sandbox nos domínios do
  projeto, então a página não roda. O Supabase continua sendo o servidor
  dos dados; a página mora no Cloudflare.

## Arquivos

- `index.html` — o app inteiro (HTML/CSS/JS, sem dependência externa)
- `manifest.webmanifest` — nome/ícones para instalação
- `sw.js` — service worker (cache só da casca do app)
- `icons/` — ícones 180 (iPhone), 192, 512 e maskable

## Limitações honestas

- Precisa de internet para ver/sincronizar pontos (igual à parte em grupo
  do Android). Não há fila offline de cadastro como no APK.
- Não foi testado num iPhone real ainda — foi testado em navegador
  simulado com a API mockada e contra o servidor real (login não testado
  com conta real para não mexer nos dados). Vale um primeiro teste com um
  iPhone da equipe antes de divulgar para todos.
- “Colar coordenadas” lendo direto da área de transferência pode ser
  bloqueado pelo Safari; nesse caso, cole o texto no campo e toque de novo.
- O projeto Supabase gratuito pode pausar após cerca de uma semana sem uso;
  se o app parar de responder, abra o painel do Supabase para reativar.
