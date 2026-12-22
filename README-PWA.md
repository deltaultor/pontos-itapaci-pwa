# Pontos Itapaci — versão web/PWA (iPhone)

Versão web do aplicativo **Pontos Itapaci** para quem usa iPhone (e qualquer
navegador). É o **mesmo servidor** do aplicativo Android: mesmos cadastros,
mesmos pontos, mesma aprovação do administrador. Quem usa Android **não
precisa instalar nada novo** — continua com o APK.

Não passa pela App Store e não tem taxa da Apple. A pessoa abre um link no
Safari e adiciona à Tela de Início, ficando um ícone igual a aplicativo.

Link atual da equipe: https://deltaultor.github.io/pontos-itapaci-pwa/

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
- **Fotos do ponto**: até 3 por ponto, direto da câmera ou da galeria,
  com miniaturas no detalhe, toque para ampliar e indicador 📷 na lista.
- **Novidades** (aba 🔔): aviso com número de pontos novos criados por
  outras pessoas desde a última leitura e, para o administrador, cadastros
  aguardando aprovação.
- Exportar **KML** (pinos para o Google My Maps) e **CSV**.
- **Relatório PDF** dos pontos da busca/filtros atuais, pela folha de
  impressão do iPhone (salvar em Arquivos ou compartilhar).
- Administrador: tela **Equipe** para aprovar como operador/visualizador,
  recusar, desativar, reativar e trocar papel — igual ao Android.
- Exclusão é lógica (soft delete): só quem criou ou o administrador exclui;
  o administrador pode restaurar.

## Fotos do ponto

- No detalhe do ponto: **📷 Tirar foto** (câmera) ou **🖼️ Da galeria**.
  Máximo de **3 fotos por ponto**. Ponto novo: salve primeiro — ao salvar,
  o app abre o detalhe para anexar as fotos em seguida.
- Quem pode: **operador e administrador anexam**; visualizador só vê.
  **Excluir** foto: só quem anexou ou o administrador. A conta de
  demonstração só vê fotos de demonstração e não anexa.
- Antes de enviar, a foto é **reduzida no próprio aparelho**: lado maior
  de no máximo 1280px, JPEG com alvo de ~350KB (reduz qualidade/tamanho
  até caber). Isso economiza o armazenamento gratuito e também **remove
  os dados EXIF da foto original, inclusive a localização** onde ela foi
  tirada.
- As fotos ficam num compartimento **privado** do Supabase
  (`pontos-fotos`). Para exibir, o app pede um link assinado válido por
  1 hora — sem login aprovado, ninguém abre a foto pelo link.
- **Limite do plano gratuito**: o Supabase grátis tem cerca de **1GB** de
  armazenamento de arquivos. Com ~350KB por foto, isso dá na casa de
  **2.500–3.000 fotos** (e o teto de 3 por ponto ajuda a não estourar).
  Se um dia encher, será preciso excluir fotos antigas ou migrar de plano.

## Novidades (aba 🔔)

- O número vermelho na aba conta **pontos criados por outras pessoas**
  desde a última vez que você tocou em **Marcar como lido**, mais — só
  para o administrador — **cadastros aguardando aprovação**.
- Na primeira vez que a pessoa abre esta versão, a base é “agora”: pontos
  antigos não inundam a tela. Cadastros pendentes aparecem sempre para o
  admin, até aprovar/recusar (marcar como lido não os esconde).
- A leitura fica guardada **neste aparelho, por usuário** — não sincroniza
  entre celular e computador, e não é notificação push: o aviso atualiza
  ao abrir o app, tocar em **Atualizar** na lista ou abrir a aba Novidades.

## Relatório PDF

1. Na lista, ajuste busca/filtros do jeito que quer o relatório.
2. Toque em **🧾 Relatório PDF** e confira a prévia (título, data/hora,
   filtros aplicados, total, resumo por risco/status e um bloco por ponto
   com categoria, risco, status, bairro, endereço, coordenadas,
   observações e nº de fotos).
3. Toque em **🖨️ Imprimir / Salvar PDF**. No iPhone, na folha que abrir,
   toque em **Compartilhar** para **Salvar em Arquivos** (vira PDF) ou
   enviar o PDF direto para alguém. Em computador, a mesma folha salva
   como PDF na impressora “Salvar como PDF”.

O relatório contém os pontos em texto: guarde e compartilhe com o mesmo
cuidado dos dados em si (igual ao KML/CSV). As fotos em si não vão no
relatório — só a quantidade por ponto.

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
  compartilhe com o mesmo cuidado dos pontos em si. O mesmo vale para o
  relatório em PDF.
- Fotos ficam em compartimento privado e só são exibidas por link
  assinado temporário (1 hora) para quem já está aprovado. O service
  worker **não** guarda fotos nem links assinados em cache.
- Como o cadastro não confirma e-mail, confira a identidade da pessoa fora
  do app antes de aprovar.

## Hospedagem

Os arquivos desta pasta são estáticos e funcionam em qualquer hospedagem
HTTPS. Hoje o app está publicado no **GitHub Pages**, no link da equipe:
https://deltaultor.github.io/pontos-itapaci-pwa/

Para atualizar: publicar os arquivos novos (`index.html`, `sw.js`,
`manifest.webmanifest`, `icons/`) no mesmo repositório. O service worker
está na versão de cache **v2** (fotos/novidades/relatório) e a navegação
busca a versão nova na rede primeiro — quem já adicionou à Tela de Início
pega a atualização ao abrir com internet, sem reinstalar.

Observações:

- No GitHub Pages gratuito o repositório é **público** (código e endereço
  do servidor visíveis). Os dados continuam protegidos pelo login e pelas
  políticas do Supabase, mas se um dia quiser mais reserva, o
  **Cloudflare Pages** (grátis, upload direto da pasta/ZIP, endereço
  `*.pages.dev`) hospeda os mesmos arquivos sem repositório público.
- **“Esqueci minha senha”:** no painel do Supabase, em
  **Authentication → URL Configuration**, a **Site URL** e as
  **Redirect URLs** precisam conter o link do app, senão o link de
  recuperação aponta para o lugar errado.
- **Supabase Storage/Edge Functions** não serve para hospedar o HTML — o
  Supabase entrega HTML como texto puro com CSP sandbox nos domínios do
  projeto, então a página não roda. O Supabase é o servidor dos dados
  (e das fotos); a página mora na hospedagem estática.

## Arquivos

- `index.html` — o app inteiro (HTML/CSS/JS, sem dependência externa)
- `manifest.webmanifest` — nome/ícones para instalação
- `sw.js` — service worker (cache só da casca do app)
- `icons/` — ícones 180 (iPhone), 192, 512 e maskable

## Limitações honestas

- Precisa de internet para ver/sincronizar pontos (igual à parte em grupo
  do Android). Não há fila offline de cadastro como no APK.
- Não foi testado num iPhone real ainda — foi testado em navegador
  simulado (jsdom) com a API mockada e dados fictícios, sem tocar nos
  pontos reais. Em especial, vale conferir num iPhone da equipe: tirar
  foto pela câmera, escolher da galeria (incluindo foto HEIC), foto
  tirada deitada (orientação) e salvar o relatório em PDF pela folha de
  impressão. Se o Safari não conseguir abrir algum formato de foto, o
  app avisa e pede JPEG/PNG.
- “Colar coordenadas” lendo direto da área de transferência pode ser
  bloqueado pelo Safari; nesse caso, cole o texto no campo e toque de novo.
- O projeto Supabase gratuito pode pausar após cerca de uma semana sem uso;
  se o app parar de responder, abra o painel do Supabase para reativar.
