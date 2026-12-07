# Funcionalidades

Estado das funcionalidades com base no código da branch `feature/redesign-figma` (redesign em `docs/referencias/redesign/`).

**Legenda:** ✅ implementado · 🟡 parcial · ⬜ planejado, não implementado

## Resumo

| Funcionalidade | Estado | Arquivos |
|---|---|---|
| Navegação entre páginas | ✅ | `src/App.jsx`, `src/components/Header.jsx` |
| Página inicial | ✅ | `src/pages/Home.jsx`, `src/pages/Home.css`, `src/data/home.js` (arte da capa recortada do redesign; alguns textos a confirmar) |
| Rodapé | ✅ | `src/components/Footer.jsx`, `src/data/rodape.js` (contatos a confirmar) |
| Sobre | 🟡 | `src/pages/Sobre.jsx` (layout com conteúdo provisório) |
| Atividades promovidas | ✅ | `src/pages/Atividades.jsx`, `src/data/atividades.js`, `src/components/atividades/`  |
| Galeria de registros | ✅ | `src/pages/Galeria.jsx`, `src/data/galeria.js`, `src/components/galeria/` |
| Agendamento de visitas | 🟡 | `src/pages/Agendamento.jsx` (interface pronta; os dados ainda não são enviados) |
| Curiosidades | ✅ | `src/pages/Curiosidades.jsx`, `src/data/curiosidades.js`, `src/components/curiosidades/` |
| Coleta de saberes populares (mascote) | ⬜ | Não há arquivo nem rota |
| Exposição de saberes populares | ⬜ | Não há arquivo nem rota |
| Chatbot | ⬜ | `src/components/Chatbot.jsx` (vazio) |

## Detalhes

### ✅ Navegação entre páginas

- `src/App.jsx` usa `BrowserRouter` e define as rotas `/`, `/atividades`, `/galeria`, `/curiosidades`, `/agendamento` e `/sobre`.
- `src/components/Header.jsx` mostra o logotipo, seis links (`<Link>`) e Contatos (âncora `/#contatos`, no rodapé), com menu recolhível no celular.
- O cabeçalho fica fixo no topo durante a rolagem em todas as páginas (`position: sticky`). No celular, a lista aberta tem altura limitada à tela e rolagem interna.
- A opção atual fica amarela e sublinhada e recebe `aria-current="page"` (Contatos recebe `aria-current="location"` quando a URL é `/#contatos`). O destaque segue a rota e o fragmento da URL, não a rolagem manual.
- Todas as páginas usam o fundo estrelado compartilhado (`src/assets/compartilhados/vetores/fundo-estrelado.svg`, aplicado em `#root` por `src/styles/layout.css`).
- Uma rota inexistente não mostra página de erro: aparece só o cabeçalho.

### ✅ Página inicial

Implementada a partir do protótipo do Figma (`docs/referencias/home-figma.svg`), substituindo a versão provisória. O conteúdo fica em `src/data/home.js` e as imagens em `src/assets/home/`.

1. **Capa:** título "Conectando tradição, ciência e educação", texto de apresentação e boas-vindas. A arte da capa (`src/assets/home/arte-capa.svg`: fundo roxo estrelado, Choconauta com luneta, lua pequena cortada pela borda direita e onda) foi recortada de `docs/referencias/redesign/Home.svg` (faixa y 140–940, 1440 × 800). Em telas largas os textos ficam dentro da área roxa, acima da onda; em tablet e celular ficam abaixo da arte. A partir de 1100px a arte é dividida em três camadas (`capa-fundo.svg`, `capa-mascote.svg`, `capa-lua.svg`): o fundo roxo com a onda vai até as bordas da tela, a mascote acompanha o quadro de 1440px e a lua fica cortada pela borda direita. As nuvens da chamada final também vão até as bordas. Em "Identidade & valores", as colunas seguem a fonte e as quebras de linha do redesign, com separadores de linha fina, estrela amarela e ponto.
2. **Quem somos nós?:** faixa roxa com a apresentação do projeto.
3. **Nosso objetivo em três pilares principais:** três cartões azuis (Observação, Divulgação e Ensino da Astronomia) com ícones em círculos (telescópio e professor em azul-marinho, conforme o redesign).
4. **Identidade & valores:** três colunas separadas por linhas verticais.
5. **Nossa mascote:** etiqueta, título "Conheça a Choconauta…", texto, balão de fala, ilustração creme da mascote (redesign) e três cartões.
6. **Mapa:** faixa "MAPA", texto e mapa interativo do Google Maps (iframe) com a UFC Campus Quixadá, mais o link "Abrir no Google Maps". A captura estática do protótipo (`mapa-quixada.png`) não é usada.
7. **Fechamento:** "Mas, e aí? Você já observou o céu hoje?", "Continue de olho no céu com a gente lá no nosso Instagram!", perfil `@ceusertanejo.ufcquixada`, nuvens e logotipos (UFC, Céu Sertanejo, Instituto UFC Virtual).

- **Responsividade:** fiel ao Figma a partir de 1100px; uma coluna no tablet e no celular, com o espaço da arte mantido na proporção do protótipo.
- Textos a confirmar estão em [pendencias.md](pendencias.md).

### ✅ Rodapé

Implementado a partir do protótipo do Figma (`docs/referencias/rodape-figma.svg`) e exibido em todas as páginas pelo `src/App.jsx`:

- **Coluna 1:** logotipo (leva à Home), frase do projeto e "Universidade Federal do Ceará (UFC) / Campus Quixadá".
- **Navegação:** Home, Atividades, Curiosidades, Sobre, Agendamento e Galeria. Os links levam a nova página ao topo.
- **Entre em Contato:** e-mail (link `mailto:`, `ceusertanejo.ufcquixada@gmail.com`, conforme o redesign) e endereço, com os ícones do protótipo.
- **Siga o Céu Sertanejo:** chamada e link para o Instagram (abre em nova aba), com o perfil em uma linha só.
- **Faixa inferior:** linha divisória, a galinha com a luneta azul apoiada na linha (versão atualizada do protótipo, `galinha-luneta-rodape.svg`) e os textos "Céu Sertanejo - Desvendando o cosmos e a cultura de Quixadá" e "Projeto de extensão da Universidade Federal do Ceará."
- **Responsividade:** fiel ao Figma a partir de 1100px, 2 colunas no tablet e 1 no celular.
- O conteúdo fica em `src/data/rodape.js`. O e-mail e o perfil do Instagram vieram do protótipo e precisam ser confirmados (Q09).

### ✅ Galeria de registros

Implementada a partir do protótipo do Figma (`docs/referencias/galeria-figma.svg`):

- **Topo:** título "Um tantão de momentos pra recordar!", texto de apresentação, botão "Bora reviver esses momentos comigo?" e a ilustração da galinha creme na lua (`galinha-e-lua.svg`, recortada do redesign).
- **Botão:** leva à galeria de fotos (âncora `#registros`). É a única interação da página.
- **Fotos:** 12 cartões com foto, moldura colorida, título e descrição curta, nas posições do protótipo (4 colunas desalinhadas). Os dados ficam em `src/data/galeria.js`.
- **Decoração:** 6 estrelas penduradas por fios (`Estrela.svg`), escondidas dos leitores de tela.
- **Fechamento:** "Gostou?", "Temos muitos registros legais por aqui!" e um parágrafo.
- **Responsividade:** fiel ao Figma a partir de 1100px, 2 colunas no tablet e 1 no celular. As estrelas penduradas aparecem só no desktop.
- A foto `detalhe-da-superficie-lunar.jpeg` não foi usada (o protótipo tem 12 espaços para 13 fotos, e ela repete o tema da lua crescente).

### 🟡 Agendamento de visitas

Desenvolvida por outra integrante da equipe (PR #5):

- Apresentação com a ilustração de Saturno (versão creme do redesign, `src/assets/agendamento/vetores/saturno.svg`), seção "Como funciona?" em 3 passos e formulário com os campos instituição, responsável, e-mail, telefone, turma, quantidade de alunos, data, horário (manhã/tarde) e observações.
- Ao enviar, o formulário valida os campos obrigatórios, limpa os campos e mostra a mensagem "Enviado com sucesso!" por 5 segundos.
- **Os dados não são enviados nem guardados em lugar nenhum**: não há backend (DP01). A mensagem de sucesso é só visual por enquanto.
- Usa ícones da biblioteca `lucide-react` (DT15) e as imagens de `src/assets/images/`.
- Estrelas de quatro pontas e pontinhos de luz decorativos em volta de Saturno (`src/assets/agendamento/vetores/`), adicionados a pedido da equipe; são só decoração (`aria-hidden`) e não cobrem o texto em nenhuma largura.

### ✅ Curiosidades

Implementada a partir do protótipo do Figma (`docs/referencias/curiosidades-figma.svg`), substituindo a versão anterior (cartões com filtro por categoria):

- **Topo:** "E aí! Você sabia disso sobre o céu?", texto de apresentação, botão "Prepare-se para aprender e descobrir!" (leva à seção Universo) e a galinha com luneta sobre o planeta.
- **Universo?:** 3 cartões (Lua, Sol, ano-luz) com ícones em círculos acima de cada cartão.
- **Saberes?:** 3 cartões (Lua cheia e cabelo, OVNI, verruga), na ordem do redesign.
- **Ilustrações:** recortadas de [Curiosidade.svg do redesign](referencias/redesign/Curiosidade.svg) e guardadas em `src/assets/curiosidades/vetores/`.
- **Fechamento:** "Minha gente, quanta história boa!", texto, botão e e-mail (links `mailto:`), com o telescópio.
- O conteúdo fica em `src/data/curiosidades.js`, com as quebras de linha do protótipo.
- **Responsividade:** fiel ao Figma a partir de 1100px; cartões em fluxo no tablet; topo e fechamento empilhados no celular.

### ✅ Atividades

Atualizada conforme o [protótipo do redesign](referencias/redesign/Atividades.svg). O topo reúne título, constelação e link para os registros, sobre fundo estrelado. A página usa a navbar compartilhada (ver Navegação). A forma creme do carrossel segue a curva corrigida: desce à esquerda e passa por baixo da foto; abaixo de 600px vira um fundo creme contínuo.

- **Carrossel de fotos** (`src/components/atividades/CarrosselFotos.jsx`) sobre a forma creme do protótipo, com as 7 fotos de `src/assets/atividades/`. Setas nos dois lados: a direita desliza para a esquerda e a esquerda para a direita, com transição suave e navegação infinita (da última foto volta à primeira no mesmo sentido). Também funciona com gesto de deslizar no celular e com as setas do teclado, e anuncia "Foto X de 7" para leitores de tela.
- **Cinedebate, Observação astronômica guiada e Visitas nas escolas:** títulos, textos com quebra adaptável, destaque roxo do Cinedebate e botões "AGENDAMENTO" (levam a `/agendamento`).
- **Fotos das atividades:** `cinedebate.jpg`, `observacao.jpg` e `visitacao-escola.jpg`, enviadas pela equipe, usadas em versões reduzidas para a web (`*-web.jpg`, mesma pasta). O enquadramento de cada foto é ajustado por `posicao` em `src/data/atividades.js`.
- **Responsividade:** o layout alterna fotos e textos em telas largas e organiza os blocos em uma coluna em telas estreitas.

### 🟡 Sobre

Página atualizada pela equipe (PRs #9 e #10). Com o redesign, recebeu a nova mascote lendo, o novo ícone do Corpo discente (`src/assets/sobre/vetores/`) e os textos da capa e de "Relação com Quixadá" do protótipo; o cartão duplicado "Nosso propósito" foi removido. As fotos da equipe continuam pendentes.

### ⬜ Saberes populares

Previsto no PDF do projeto (coleta por formulário do mascote e exposição dos saberes coletados). Não existe nenhuma rota, página ou componente para isso.

### ⬜ Chatbot

`src/components/Chatbot.jsx` e `Chatbot.css` existem, mas estão vazios. Não há documentação sobre o objetivo desse componente. A relação com o mascote é **a confirmar**.
