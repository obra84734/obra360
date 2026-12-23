# Obra360 v2.1.2 — Gestão Inteligente de Obras

Aplicativo web (HTML5 + CSS3 + JavaScript) que funciona offline e pode ser instalado na tela inicial do celular ou do tablet (PWA). Não precisa de servidor próprio, banco de dados externo nem de nenhum programa instalado no computador.

## Novidades da versão 2.7.0 — Studio: estrutura nos dois sentidos

- **Desenhar a estrutura no Studio:** na ferramenta Estrutura, use **Desenhar novo** (Pilar, Viga, Baldrame, Sapata ou Bloco). Informe as medidas do projeto estrutural: seção, altura, base e profundidade são obrigatórias, e o app não dimensiona nada sozinho. O elemento é criado em Cálculos com o selo **Studio**.
- **Sincronização automática:** nos elementos criados no Studio, a **quantidade** (sapatas, blocos e pilares) e o **comprimento** (vigas e baldrames) vêm sempre do desenho. Esses campos ficam travados em Cálculos com o aviso "Vem do desenho no Obra360 Studio". A seção, a altura e o fck continuam editáveis em Cálculos. Concreto, formas, aço e custos são recalculados a partir disso.
- **Comprimento de vigas e baldrames:** é medido pelo eixo desenhado, menos o trecho dentro dos pilares posicionados, para não contar o concreto duas vezes. A conferência dos elementos vindos de Cálculos usa a mesma medida.
- **Elementos cadastrados em Cálculos:** continuam só conferidos. Quando o desenho difere, aparece **Atualizar Cálculos pelo desenho**, com confirmação.
- **Duplicar em Cálculos:** a cópia de um elemento do Studio vira um elemento comum de Cálculos.

## Novidades da versão 2.6.0 — Studio: estrutura posicionada (sapatas, blocos, pilares, vigas e baldrames)

- **Ferramenta Estrutura:** lista os elementos já dimensionados em **Cálculos › Elementos estruturais** (sapata isolada, sapata trapezoidal, bloco, pilar, viga e baldrame), com as medidas cadastradas.
- **Sapatas, blocos e pilares:** toque no canto ou cruzamento das paredes; o centro fica no encontro dos eixos (o ímã ajuda). A identificação segue o cadastro (S1, S2… a partir de "S1 a S35").
- **Vigas e baldrames:** toque nas paredes por onde passam; eles seguem o eixo da parede e acompanham se a parede mudar.
- **Planta 2D:** base tracejada, pedestal, pilar hachurado e vigas tracejadas, cada um com seu nome.
- **3D:** as fundações aparecem abaixo do piso, na profundidade cadastrada (desligue o Terreno para vê-las); os pilares e as vigas aparecem acima e os baldrames na base das paredes. A camada **Estrutura** pode ser ligada e desligada.
- **Conferência sem alterar Cálculos:** o painel mostra "posicionadas × cadastradas" e "metros desenhados × cadastrados". O app pede confirmação antes de passar da quantidade cadastrada. O Studio não dimensiona nem muda quantidades.
- Os elementos podem ser selecionados, girados 90°, movidos com precisão pelas setas, bloqueados e excluídos, e entram no Desfazer. O menu **Exibir** tem a opção **Estrutura**.

## Novidades da versão 2.5.0 — Studio: janelas centralizadas, afastamento das portas e movimento de precisão

- **Janelas:** a janela inserida vai para o centro do trecho livre da parede, que é o espaço entre as faces das paredes que encostam nela (cantos, T e uniões). Exemplo: num trecho de 3,00 m, uma janela de 1,50 m fica com 0,75 m de cada lado. Ao mudar a largura, o centro é mantido. O cartão mostra **Afast. início** e **Afast. fim**, que podem ser digitados. Se não houver espaço, o app avisa e não reduz a janela.
- **Portas:**
  - Cada porta tem a **folha** (largura nominal) e o **batente** (padrão 0,03 m por lado). O vão na alvenaria é a folha mais os dois batentes.
  - Há um **afastamento mínimo** da face da parede perpendicular, padrão 0,05 m, configurável em Padrões de desenho (por exemplo, 0,03 m).
  - O afastamento vale ao inserir, ao arrastar, nas setas e na digitação. Uma porta que interfere fica com contorno vermelho e aviso no cartão.
  - Inverter abertura e Trocar dobradiça continuam funcionando.
- **Ao selecionar uma porta ou janela,** aparecem cotas temporárias (afastamento | largura | afastamento) até as faces.
- **Mover com precisão:** ao selecionar uma parede, porta, janela, cômodo ou um grupo, aparece um painel com setas. O incremento pode ser 1 mm, 5 mm, 1 cm, 5 cm, 10 cm ou um valor digitado, e cada toque move exatamente esse valor, sem ímã, em qualquer zoom.
  - Para paredes há dois modos: **Mover parede** (o comprimento se mantém e as paredes ligadas acompanham a junção) e **Ajustar ponta** (só a ponta escolhida se move; com o Orto ativo, só na direção da parede).
  - Portas e janelas andam só ao longo da parede, dentro dos limites.
  - Segurar a seta repete o movimento, e o gesto inteiro vira um único Desfazer. As cotas, o 3D e os quantitativos acompanham. O painel pode ser recolhido.

## Novidades da versão 2.4.0 — Studio: percurso inteligente no Desenho Direcional

- **Análise do percurso:** antes de criar uma parede, o modo direcional verifica se o caminho passa sobre paredes que já existem, em qualquer sentido em que tenham sido desenhadas.
  - **Sobreposição total:** só desloca o ponto ativo, exatamente na distância informada, sem criar parede.
  - **Sobreposição parcial:** cria somente os trechos que ainda não têm parede.
  - **Sem sobreposição:** cria a parede normalmente.
- **Divisões internas:** dá para andar sobre uma parede existente e virar para criar uma divisória. A ponta que chega no meio da parede vira uma união em T. A parede existente não é dividida, não muda de medida e os vãos dela ficam onde estão.
- **Sem duplicidade:** a parede existente não é contada de novo. Comprimento, áreas, volume, materiais, custos e o 3D usam só as paredes realmente criadas.
- **Prévia:** o percurso aparece em laranja tracejado, os trechos existentes em laranja e os trechos novos em verde. Um resumo mostra o percurso, quanto passa sobre parede existente e quanto é parede nova. Quando só há deslocamento, o botão vira "→ Deslocar ponto".
- **Segurança:** paredes paralelas próximas, mas fora do alinhamento, não são reaproveitadas, e o app pede confirmação antes de criar uma parede sobreposta. Se o trecho novo continua uma parede com outra espessura ou altura, o app avisa antes e usa as medidas dela para ficar alinhado.
- **Desfazer/Refazer** também valem para os deslocamentos.

## Novidades da versão 2.3.0 — Studio: Desenho Direcional

- **Ferramenta Parede:** ganhou dois modos, **Livre** (o de antes) e **Direcional**. A troca fica na barra abaixo do desenho e pode ser feita a qualquer momento.
- **Como usar:** toque no ponto inicial (um ponto livre, a extremidade de uma parede ou um ponto no meio de uma parede). Depois escolha a seta, digite o comprimento e toque em **Adicionar parede**. A ponta final vira automaticamente o início da próxima parede.
- **Referência do comprimento:** face interna, face externa ou eixo, mantida durante toda a sequência. O comprimento digitado é preservado exatamente naquela referência, considerando a espessura; as quinas são tratadas automaticamente.
- **Prévia:** a nova parede aparece tracejada antes de confirmar. A extremidade ativa pisca em amarelo e o ponto inicial fica em verde.
- **Fechamento:** o app avisa quando o último segmento encontra o ponto inicial e fecha o ambiente. Quando não fecha, mostra quanto falta, sem ajuste silencioso.
- A espessura, a altura, o tipo e o material vêm da parede anterior. **⇄ Lado** troca o lado do corpo da parede. **Desfazer** volta um segmento.
- **Continuar de uma parede existente:** selecione a parede e use ⋯ › Continuar desenho daqui.
- O painel é flutuante e pode ser recolhido. Com o tablet deitado, ele vai para a direita. O campo de comprimento abre o teclado numérico.

## Novidades da versão 2.2.0 — Studio: cotagem, edição contextual e exibição

**Cotagem**
- As cotas agora têm linhas de chamada, linha de cota e traços a 45°. O valor fica centralizado e acompanha a direção da medida.
- A ferramenta Cota permite escolher a referência (face externa, face interna, eixo ou livre entre dois pontos) e o tipo (individual, consecutiva ou total).
- As cotas ficam vinculadas às paredes e às portas/janelas. Elas se atualizam sozinhas quando um elemento muda e consideram a espessura e as uniões. As dimensões cadastradas não são alteradas.
- Para arrastar uma cota, selecione-a e arraste; o lado (dentro ou fora) pode ser invertido. Ao tocar numa cota, os pontos medidos ficam destacados.
- As cotas automáticas mostram a face externa por fora e a face interna de cada ambiente por dentro. Uma cota automática pode virar editável.
- Cotas de versões anteriores são convertidas automaticamente.

**Edição contextual (botão ⋯ no cartão)**
- O menu oferece Duplicar, Dividir, Girar 90°, Espelhar ↔/↕, Bloquear/Desbloquear, Inverter abertura e Trocar dobradiça (portas), Selecionar vários e Excluir.
- Seleção múltipla: toque e segure um elemento, ou use ⋯ › Selecionar vários. Os itens selecionados podem ser movidos, duplicados, girados, espelhados, unidos, bloqueados ou excluídos juntos.
- Contra movimentos acidentais, só se arrasta o que já está selecionado. Elementos bloqueados não se movem e pedem confirmação antes de serem excluídos.

**Atração (ímã)**
- O ímã reconhece extremidades, pontos médios, quinas reais, interseções de eixos, face externa, face interna e eixo, com marcador e nome do ponto.
- Com o Atrair desligado, o desenho fica livre (vale só o Orto).

**Exibir (menu compacto)**
- Liga e desliga cotas externas, cotas internas, cotas automáticas, nomes e áreas dos ambientes, identificação das paredes, dimensões de portas e janelas e a grade.

## Novidades da versão 2.1.4 — Studio: Unir paredes (Wall Join)

- **Unir paredes:** toque em uma parede, depois em **Unir** (no cartão ou no painel). Toque nas outras paredes do encontro e confirme em **Unir paredes**. Dá para selecionar 2 ou mais paredes de uma vez.
- **As paredes não são movidas:** coordenadas, comprimento, espessura e altura cadastrados continuam iguais. O app calcula o complemento da quina conforme a espessura e o ângulo, e recorta as saliências.
- Funciona em uniões **L, T, X**, em **ângulos diferentes de 90°** e em **paredes em linha**.
- A quina fica contínua, **sem linha divisória**, na Planta 2D e no Modelo 3D. Cada parede continua sendo um elemento individual e editável.
- Ao editar uma parede unida, a quina é **recalculada sozinha**. **Desfazer união** fica no painel da parede, e o botão Desfazer também volta a união.
- **Quantitativos:** área e volume usam o **comprimento efetivo** (com o complemento e sem contar sobreposição duas vezes). O resumo mostra o total cadastrado e o efetivo.
- O "Unir" da 2.1.3, que movia as pontas, foi substituído por esta união.

## Novidades da versão 2.1.3 — Studio

- **Unir paredes:** selecione uma parede, toque em **Unir** no cartão e depois na outra parede. O canto é formado no encontro dos eixos (em L), ou a parede é encaixada no meio da outra (em T).
- **Ímã das pontas corrigido:** ao arrastar a ponta de uma parede, ela não gruda mais na própria posição. Ela é atraída pela extremidade, pelo eixo ou pelo alinhamento das outras paredes, e mantém o ângulo reto.
- **Área de atração maior no toque** (dedo), para facilitar o encaixe no tablet e no celular.
- Ao soltar uma ponta no meio de outra parede, a junção em T é criada automaticamente.

## Conteúdo do pacote

| Arquivo | Função |
|---|---|
| `index.html` | O aplicativo completo (interface, cálculos, desenhos técnicos em SVG, IndexedDB) |
| `manifest.json` | Nome, cores e ícones para a instalação na tela inicial |
| `service-worker.js` | Cache offline e controle de versões |
| `icons/` | Ícones de 192 × 192, 512 × 512, ícone adaptável (maskable) e ícone para iPhone |
| `lib/three-studio.min.js` | Motor 3D do Obra360 Studio (Three.js r160, licença MIT), carregado só ao abrir o Modelo 3D |
| `lib/pdf.min.js` e `lib/pdf.worker.min.js` | Leitor de PDF (pdf.js 3.11, licença Apache 2.0), carregado só ao importar uma planta em PDF |
| `LEIAME.md` | Este guia |

O `index.html` também funciona sozinho, aberto direto do armazenamento do aparelho. Nesse modo ele salva os dados e funciona offline, mas não pode ser instalado como aplicativo: para instalar, publique no GitHub Pages.

---

## Novidade da versão 2.1.0 — Obra360 Studio (fases 1 e 2)

Novo item no menu: **Obra360 Studio — Modelagem e Engenharia Visual**. A planta fica salva dentro da obra (campo `studio`) e entra normalmente nos backups JSON. Nenhum dado ou módulo existente foi alterado.

### Planta 2D
- **Parede:** toque no início e nos pontos seguintes. Para medida exata, digite o comprimento na barra abaixo do desenho e confirme. Duplo toque, Enter ou **Concluir** encerra; voltar ao primeiro ponto fecha o contorno.
- **Porta / Janela:** toque sobre a parede. Ajuste largura, altura, peitoril e posição no painel, ou arraste o vão ao longo da parede.
- **Ambiente:** toque dentro de um espaço fechado, ou use **Detectar ambientes**. A área é medida pelos eixos das paredes.
- **Cota** (dois pontos e o afastamento) e **Medir** (dois pontos).
- **Selecionar:** toque no elemento para editar. Arraste as extremidades da parede selecionada (as paredes ligadas acompanham) ou a parede inteira.
- **Grade, Atrair e Orto:** grade de 5 cm a 1 m, atração aos pontos e ângulos de 15°/90°, com guias de alinhamento automáticas.
- **Desfazer / Refazer:** botões ou Ctrl+Z / Ctrl+Y. Zoom: botões, roda do mouse ou pinça com dois dedos.
- **Paredes externas e internas:** classificação automática pelo contorno; pode ser trocada no painel.

### Ajustes da versão 2.1.2
- **Edição rápida sobre o desenho:** ao tocar numa parede, porta, janela, cômodo ou cota, uma caixa aparece no topo da área de desenho com as medidas principais. Não é preciso rolar até o painel; o botão ⋯ leva às demais opções.
- **Desenhou, já digita:** ao soltar o dedo depois de puxar uma parede, o campo Comprimento abre selecionado com o teclado numérico.
- **Cômodo:** largura e profundidade internas editáveis na caixa rápida (o cômodo e os vizinhos ligados acompanham).
- Confirmação para paredes com mais de 25 m, para evitar vírgula fora do lugar.

### Ajustes da versão 2.1.1
- **Parede como no papel:** pressione num ponto e arraste o dedo até o fim da parede. O toque ponto a ponto com comprimento digitado continua.
- **Cômodo:** arraste de um canto ao outro, ou digite largura × profundidade (medidas internas ou pelos eixos) e toque onde colocar. Arraste o cômodo com **Selecionar** até outro: as paredes coincidentes se unem numa só e os nós em T são criados.
- **Borracha:** toque em parede, porta, janela, ambiente ou cota para apagar (Desfazer recupera).
- **Importar** direto na barra de ferramentas.
- **Área útil** dos ambientes (interna) além da área pelos eixos.
- **PDF:** se a página sair preta ou em branco no aparelho, o app tenta de novo em resolução menor automaticamente.
- Painel lateral só em telas largas; em tablet deitado com menu aberto, o desenho ocupa a largura toda.

### Importação e referência
- **Foto, esboço, JPG/PNG ou PDF:** a imagem fica por baixo do desenho. Use **Calibrar escala**: toque nas duas pontas de uma cota conhecida e informe a medida real. Ajuste opacidade, rotação e posição.
- **DXF:** linhas, polilinhas e arcos entram como guias vetoriais (os pontos atraem o cursor). Blocos (INSERT) não são expandidos.
- **Copiar de outra obra:** reaproveita uma planta já desenhada.
- **Obra360 AI (em preparação):** contrato pronto para um serviço de reconhecimento. Tudo chega como sugestão, em roxo tracejado, e só entra na planta depois de aceito. A chave da IA deve ficar em um servidor intermediário, nunca no app.

### Modelo 3D
- Gerado das dimensões cadastradas (Three.js/WebGL), com paredes recortadas nos vãos, portas, janelas e pisos dos ambientes.
- Vistas Perspectiva, Isométrica, Superior, Frontal e Lateral. Girar, ampliar e mover com mouse ou toque.
- Toque em um elemento para selecionar e editar no painel. Material da parede (tijolo, reboco, concreto, pintura) e tipo de piso.
- Camadas: paredes, esquadrias, pisos e terreno. Qualquer alteração atualiza a planta e o modelo.

### Publicar esta atualização no GitHub
1. Envie o novo `index.html` e o novo `service-worker.js` (já com `VERSAO = '2.1.0'`).
2. Crie a pasta `lib` (no celular: **Add file › Create new file**, nome `lib/x`) e envie os três arquivos da pasta `lib`. Depois apague o `x`.
3. Abra o app com internet uma vez e toque em **Atualizar**. O motor 3D fica guardado para uso offline; o leitor de PDF é guardado na primeira importação de PDF.

### Limitações conhecidas
- O modelo 3D e a importação de PDF dependem da pasta `lib` publicada; abrindo só o `index.html` do armazenamento do aparelho, o desenho 2D funciona, mas o 3D e o PDF não carregam.
- A imagem de referência fica guardada no aparelho e **não** entra no backup JSON (o desenho entra).
- Áreas de ambientes são pelos eixos das paredes. Paredes curvas, pilares, lajes e cobertura ainda não são modelados.
- Quantitativos do Studio ainda não alimentam o orçamento (previsto na fase 3).
- DXF muito grandes são limitados a 40 mil segmentos.

### Testes realizados (navegador Chrome automatizado)
- Desenho de retângulo de 10 × 8 m com parede interna e comprimento digitado: 50,00 m de paredes; ambientes detectados com 32, 24 e 24 m².
- Inserção e arraste de portas e janelas, cotas, medição, edição de altura e comprimento, excluir, desfazer e refazer.
- Calibração: imagem de 12 × 9 m calibrada pela cota de 12 m mediu exatamente 9,00 m na vertical.
- Importação de PNG, PDF (pdf.js), DXF em centímetros (atração aos pontos), sugestões da IA em JSON e cópia entre obras.
- Modelo 3D: geração, cinco vistas, seleção por toque, troca de material, camadas e liberação da memória ao sair da tela.
- Celular (390 px, toque e pinça), tablet (1024 px, 3D e painel lado a lado), tema claro e escuro, funcionamento offline após a primeira abertura e obras antigas sem planta.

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
