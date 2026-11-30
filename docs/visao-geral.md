# Visão geral

## Propósito

O **Céu Sertanejo: Desvendando o Cosmos e a Cultura de Quixadá** é um projeto de extensão e divulgação científica em astronomia promovido pela Universidade Federal do Ceará (UFC), Campus Quixadá (fonte: descrição do repositório no GitHub). Este repositório contém o site oficial do projeto, que deve:

- apresentar o projeto e sua história;
- mostrar as iniciativas e atividades promovidas, principalmente por meio de fotos;
- permitir que visitantes peçam o agendamento de uma visita;
- coletar saberes populares por meio de um formulário ligado a um mascote;
- exibir os saberes populares coletados.

Fontes: descrição do repositório no GitHub, documento "Informações Importantes" (PDF do projeto) e textos da página inicial (`src/pages/Home.jsx`).

## O que ainda não está definido

| Tema | Situação |
|---|---|
| Nome e área de atuação do projeto | Definidos (descrição do repositório no GitHub) |
| Missão e equipe responsável | A confirmar |
| Público-alvo do site | A definir |
| Mascote (nome, aparência, papel no site) | A definir |
| Domínio e endereço do site | A definir |
| Conteúdos reais (textos, fotos, contatos) | A confirmar |

Os textos atuais da página inicial ("Conectando tradição, ciência e inovação", pilares e depoimentos) foram escritos durante o desenvolvimento e **não devem ser tratados como conteúdo oficial** até serem confirmados.

## Fase atual

Fase inicial. Existem a estrutura de rotas, o cabeçalho com menu e uma página inicial provisória. As demais páginas ainda são modelos vazios. Veja [funcionalidades.md](funcionalidades.md).

## Fluxo de navegação (definido no PDF do projeto)

1. **Acesso:** o usuário entra no site e chega à página inicial.
2. **Página inicial:** apresenta o projeto, uma imagem de destaque e atalhos para facilitar a navegação. A partir dela o usuário acessa o menu e o rodapé.
3. **Menu**, com as opções:
   - **Sobre:** história do projeto.
   - **Atividades promovidas:** o que o projeto oferece.
   - **Galeria de registros:** registros fotográficos de atividades.
   - **Agendamento:** formulário de agendamento de visitas.
   - **Curiosidades:** informações técnicas.
4. **Rodapé:** informações de contato.

O PDF não indica em que lugar da navegação ficam a coleta e a exposição de saberes populares (**a definir**).

## Identidade visual

Definida na etapa de identidade visual (branch `feat/identidade-visual`). Os valores ficam como tokens CSS em `src/styles/index.css`.

### Paleta de cores

| Papel | Cor | Token | Uso |
|---|---|---|---|
| Fundo principal | `#040819` | `--color-bg` | Cor predominante de fundos, seções e páginas |
| Texto principal | `#FFF7E4` | `--color-text` | Títulos, subtítulos e textos sobre o fundo escuro |
| Destaque | `#F8C454` | `--color-accent` | Só para destaque: botões de ação, links, indicadores, foco. Evitar excesso |
| Secundária | `#101E58` | `--color-surface` | Variações de superfície e profundidade (cards, áreas de destaque) |

Tons derivados (transparências do texto principal, sem cor nova):

| Token | Valor | Uso |
|---|---|---|
| `--color-text-muted` | `#FFF7E4` a 78% | Textos de apoio e descrições |
| `--color-border` | `#FFF7E4` a 16% | Bordas decorativas |
| `--color-border-strong` | `#FFF7E4` a 45% | Bordas de botões e campos |
| `--color-on-accent` | `#040819` | Texto sobre o amarelo |

O site é sempre escuro: não há modo claro nem troca automática pelo sistema.

As cores `#32649C` (azul claro), `#323481` (roxo azulado) e `#80388C` (roxo), listadas no PDF, **não fazem parte da paleta atual**. Se serão usadas no futuro: **a confirmar**.

### Contraste (WCAG 2.2)

| Combinação | Contraste | Situação |
|---|---|---|
| Texto `#FFF7E4` sobre `#040819` | 18,67:1 | AAA |
| Texto `#FFF7E4` sobre `#101E58` | 14,59:1 | AAA |
| Texto de apoio (78%) sobre `#040819` / `#101E58` | 11,28:1 / 9,29:1 | AAA |
| `#F8C454` sobre `#040819` | 12,35:1 | AAA |
| `#040819` sobre `#F8C454` (botões) | 12,35:1 | AAA |
| Borda de controles (45%) sobre `#040819` / `#101E58` | 4,26:1 / 3,98:1 | Atende 3:1 para componentes |
| `#FFF7E4` sobre `#F8C454` | 1,51:1 | **Proibido** para texto |
| `#101E58` sobre `#040819` | 1,28:1 | Só decorativo, nunca como único indicador |

### Tipografia

| Fonte | Token | Uso | Pesos carregados |
|---|---|---|---|
| Montserrat | `--font-heading` | Títulos, cabeçalhos, chamadas, títulos de seção, botões e navegação | 500, 600, 700, 800 |
| Open Sans | `--font-text` | Fonte oficial de textos, informada pela equipe. Usada na Galeria e no rodapé | 400, 600, 700, 800 |
| Public Sans | `--font-body` | Textos das demais páginas, até a troca para Open Sans (DP12), e títulos das colunas do rodapé (800, como no protótipo) | 400, 500, 600, 800 |

- Carregadas uma única vez pelo Google Fonts em `index.html`, com `display=swap`.
- Fallback: `system-ui, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif`.
- Escala de títulos em `index.css` (`--text-h1` a `--text-h4`), com `clamp()` para se ajustar à largura da tela.

### Paleta oficial recebida

A equipe enviou a paleta oficial com 12 cores: `#000217`, `#081A5C`, `#181B38`, `#32649C`, `#36377E`, `#3E3271`, `#583271`, `#946033`, `#DA7F2E`, `#FFC54A`, `#F9E2A9` e `#FCF3E3`. O protótipo da Galeria e os tokens atuais usam cores próximas, mas não idênticas. A migração dos tokens está pendente (DP11 em [decisoes-tecnicas.md](decisoes-tecnicas.md)).

As molduras das fotos da Galeria usam as cores dos cartões do protótipo, como tokens: `--color-indigo` (`#323481`), `--color-purple` (`#80388C`) e `--color-blue` (`#32649C`).

### Referência de design

O PDF indica como inspiração o site <https://joinmastodon.org/pt-BR>. A página inicial atual segue a estrutura dessa referência: seção de destaque, seção com imagem invertida, grade de 4 cards e grade de depoimentos.

### A definir

- Logotipo (hoje o cabeçalho mostra apenas o texto "Céu Sertanejo")
