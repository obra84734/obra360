# Obra360 v2.0.0 — Gestão Inteligente de Obras

Aplicativo web (HTML5 + CSS3 + JavaScript) que funciona offline e pode ser instalado na tela inicial do celular ou do tablet (PWA). Não precisa de servidor próprio, banco de dados externo nem de nenhum programa instalado no computador.

## Conteúdo do pacote

| Arquivo | Função |
|---|---|
| `index.html` | O aplicativo completo (interface, cálculos, desenhos técnicos em SVG, IndexedDB) |
| `manifest.json` | Nome, cores e ícones para a instalação na tela inicial |
| `service-worker.js` | Cache offline e controle de versões |
| `icons/` | Ícones de 192 × 192, 512 × 512, ícone adaptável (maskable) e ícone para iPhone |
| `LEIAME.md` | Este guia |

O `index.html` também funciona sozinho, aberto direto do armazenamento do aparelho. Nesse modo ele salva os dados e funciona offline, mas não pode ser instalado como aplicativo: para instalar, publique no GitHub Pages.

---

## 1. Antes de trocar de versão: faça backup

Os dados ficam guardados no navegador e ficam presos ao **endereço** de onde o app foi aberto. Um arquivo aberto do celular e o mesmo app publicado no GitHub Pages são endereços diferentes, e por isso os dados **não aparecem sozinhos** no novo endereço.

1. Na versão que você usa hoje, abra **Backup e ajustes › Exportar backup (JSON)**.
2. Depois de publicar a versão nova, abra **Backup e ajustes › Importar backup** e escolha esse arquivo.

Os backups das versões anteriores são compatíveis com esta versão.

---

## 2. Publicar gratuitamente no GitHub Pages (só pelo navegador)

Dá para fazer tudo pelo navegador, no computador ou no celular. No celular, use o Chrome em modo "Versão para computador".

1. **Extraia o ZIP.** No Android, abra o app *Arquivos*, toque no ZIP e depois em **Extrair**. No computador, clique com o botão direito no ZIP e escolha **Extrair tudo**.
2. **Crie uma conta** gratuita em <https://github.com>, se ainda não tiver.
3. **Crie o repositório.** Toque em **+ › New repository** e preencha:
   - *Repository name*: `obra360`
   - Marque **Public** (o GitHub Pages gratuito exige repositório público; os dados da obra **não** vão para o GitHub, ficam só no aparelho).
   - Toque em **Create repository**.
4. **Envie os arquivos.** Na página do repositório, toque em **uploading an existing file** (ou **Add file › Upload files**) e selecione `index.html`, `manifest.json`, `service-worker.js` e `LEIAME.md`. Toque em **Commit changes**.
5. **Envie os ícones.**
   - No computador, arraste a pasta `icons` inteira para a mesma tela de upload.
   - No celular, toque em **Add file › Create new file**, digite `icons/x` no nome (isso cria a pasta) e confirme. Depois, dentro da pasta `icons`, use **Add file › Upload files** para enviar os 4 PNG e apague o arquivo `x`.
6. **Ative o Pages.** Vá em **Settings › Pages**. Em *Build and deployment › Source*, escolha **Deploy from a branch**. Em *Branch*, escolha **main** e **/(root)** e toque em **Save**.
7. Aguarde de 1 a 3 minutos. O endereço aparece no topo da mesma página: `https://SEU-USUARIO.github.io/obra360/`

### Instalar na tela inicial
- **Android (Chrome):** abra o endereço e use **menu ⋮ › Instalar aplicativo** (ou o botão **Instalar na tela inicial** em *Backup e ajustes*).
- **iPhone/iPad (Safari):** toque em **Compartilhar › Adicionar à Tela de Início**.
- **Tablet ou computador (Chrome/Edge):** use o ícone de instalação na barra de endereço.

Depois de aberto uma vez com internet, o app funciona totalmente offline.

---

## 3. Publicar uma atualização

1. No GitHub, abra o arquivo antigo e substitua: **Add file › Upload files**, enviando o novo `index.html`.
2. Abra `service-worker.js`, toque no lápis (Edit) e mude a linha `const VERSAO = '2.0.0';` para o número novo (por exemplo, `'2.0.1'`). Faça o **Commit**.
3. Na próxima vez que o app abrir com internet, ele mostra **"Nova versão do Obra360 disponível — Atualizar"**. Os dados são preservados.

Mesmo sem mudar a VERSAO, o app baixa o `index.html` novo em segundo plano e usa essa versão a partir da abertura seguinte. Ainda assim, mudar a VERSAO é a forma garantida de atualizar.

---

## 4. Sincronização com Google Drive (experimental)

A estrutura já está pronta em **Backup e ajustes › Sincronização com Google Drive**. Ela grava o backup numa pasta oculta, exclusiva do app, dentro do seu Drive (escopo `drive.appdata`): o app não enxerga seus outros arquivos. Não há senha armazenada: o acesso usa OAuth 2.0 do Google, e o token fica apenas na memória enquanto o app está aberto.

Para ativar, é preciso um **Client ID** próprio, que é gratuito:

1. Acesse <https://console.cloud.google.com> e crie um projeto (ex.: *Obra360*).
2. Em **APIs e serviços › Biblioteca**, ative a **Google Drive API**.
3. Em **APIs e serviços › Tela de consentimento OAuth**, escolha *Externo*, preencha o nome do app e o seu e-mail e, em *Usuários de teste*, adicione o seu e-mail.
4. Em **Credenciais › Criar credenciais › ID do cliente OAuth**, escolha o tipo **Aplicativo da Web**. Em *Origens JavaScript autorizadas*, adicione `https://SEU-USUARIO.github.io`.
5. Copie o **Client ID** (termina em `.apps.googleusercontent.com`) e cole no campo do app.
6. No app, use **Conectar**, depois **Enviar backup**. Em outro aparelho, use **Restaurar do Drive**.

A sincronização só funciona com o app publicado em `https://` (GitHub Pages), e não com o arquivo aberto localmente.

---

## 5. Desenhos técnicos interativos

- Ficam em **Cálculos › Fundação, Estrutura, Ferragem e Alvenaria**, dentro de cada elemento. Também aparecem no catálogo da **Biblioteca técnica**.
- As cotas mudam enquanto você digita. Ao tocar em um campo, a cota correspondente fica **amarela**. Ao tocar numa cota, o app leva ao campo correspondente.
- O botão no canto do desenho amplia a figura.
- Quando um elemento é muito longo (por exemplo, uma viga baldrame de 42 m), o desenho é encurtado para caber na tela, mas a cota mostra o valor real e aparece o aviso "fora de escala".
- Os desenhos são gerados no próprio aparelho, sem imagens externas, e funcionam offline.

O Obra360 é uma ferramenta de levantamento de quantitativos e gestão. Ele **não** faz dimensionamento estrutural: armaduras, traços, espessuras e espaçamentos devem vir do projeto e do responsável técnico.
