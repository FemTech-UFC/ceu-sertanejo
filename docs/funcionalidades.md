# Funcionalidades

Estado das funcionalidades com base no código da branch `main` no momento desta documentação (commit `e29fede`).

**Legenda:** ✅ implementado · 🟡 parcial · ⬜ planejado, não implementado

## Resumo

| Funcionalidade | Estado | Arquivos |
|---|---|---|
| Navegação entre páginas | ✅ | `src/App.jsx`, `src/components/Header.jsx` |
| Página inicial | 🟡 | `src/pages/Home.jsx`, `src/pages/Home.css` |
| Rodapé de contato | 🟡 | `src/components/Footer.jsx`, `src/components/Layout.jsx` |
| Sobre | ⬜ | `src/pages/Sobre.jsx` |
| Atividades promovidas | ⬜ | `src/pages/Atividades.jsx` |
| Galeria de registros | ✅ | `src/pages/Galeria.jsx`, `src/data/galeria.js`, `src/components/galeria/` |
| Agendamento de visitas | ⬜ | `src/pages/Agendamento.jsx` |
| Curiosidades | ⬜ | `src/pages/Curiosidades.jsx` |
| Coleta de saberes populares (mascote) | ⬜ | Não há arquivo nem rota |
| Exposição de saberes populares | ⬜ | Não há arquivo nem rota |
| Chatbot | ⬜ | `src/components/Chatbot.jsx` (vazio) |

## Detalhes

### ✅ Navegação entre páginas

- `src/App.jsx` usa `BrowserRouter` e define as rotas `/`, `/atividades`, `/galeria`, `/curiosidades`, `/agendamento` e `/sobre`.
- `src/components/Header.jsx` mostra o nome "Céu Sertanejo" em texto e seis links (`<Link>`) em formato de botão.
- O cabeçalho não tem versão adaptada para celular e não indica qual página está ativa.
- Uma rota inexistente não mostra página de erro: aparece só o cabeçalho.

### 🟡 Página inicial

`src/pages/Home.jsx` tem quatro seções:

1. **Destaque (hero):** chamada, título, descrição e botão "Explorar Atividades".
2. **Nossa Trajetória:** texto, botão "Ver Histórico" e um quadro reservado com o texto "Espaço para Carrossel / Imagem".
3. **Pilares:** quatro cards (Tradição, Ciência, Inovação, Extensão) com ícones em emoji.
4. **Depoimentos:** três depoimentos com nome e função.

O que falta:
- Os botões são `<button>` sem ação e não levam a nenhuma página.
- Não há imagem de destaque real (`src/assets/hero.png` existe, mas não é usado).
- Os textos e depoimentos precisam ser confirmados (veja [requisitos.md](requisitos.md), Q10).

### 🟡 Rodapé de contato

- `src/components/Footer.jsx` mostra e-mail e redes sociais. Os valores precisam ser confirmados.
- `src/components/Layout.jsx` monta cabeçalho, conteúdo (`<Outlet/>`) e rodapé, mas **não é usado** em `App.jsx`. Por isso o rodapé não aparece no site.
- `src/components/Footer.css` está vazio e não é importado.

### ✅ Galeria de registros

Implementada a partir do protótipo do Figma (`docs/referencias/galeria-figma.svg`):

- **Topo:** título "Um tantão de momentos pra recordar!", texto de apresentação, botão "Bora reviver esses momentos comigo?" e a ilustração da galinha na lua (`galinhaNaLua.svg`).
- **Botão:** leva à galeria de fotos (âncora `#registros`). É a única interação da página.
- **Fotos:** 12 cartões com foto, moldura colorida, título e descrição curta, nas posições do protótipo (4 colunas desalinhadas). Os dados ficam em `src/data/galeria.js`.
- **Decoração:** 6 estrelas penduradas por fios (`Estrela.svg`), escondidas dos leitores de tela.
- **Fechamento:** "Gostou?", "Temos muitos registros legais por aqui!" e um parágrafo.
- **Responsividade:** fiel ao Figma a partir de 1100px, 2 colunas no tablet e 1 no celular. As estrelas penduradas aparecem só no desktop.
- A foto `detalhe-da-superficie-lunar.jpeg` não foi usada (o protótipo tem 12 espaços para 13 fotos, e ela repete o tema da lua crescente).

### ⬜ Páginas Sobre, Atividades, Agendamento e Curiosidades

Cada uma tem rota e arquivo `.jsx`, mas mostra apenas o título genérico "Nome da Página". Os arquivos `.css` correspondentes estão vazios.

### ⬜ Saberes populares

Previsto no PDF do projeto (coleta por formulário do mascote e exposição dos saberes coletados). Não existe nenhuma rota, página ou componente para isso.

### ⬜ Chatbot

`src/components/Chatbot.jsx` e `Chatbot.css` existem, mas estão vazios. Não há documentação sobre o objetivo desse componente. A relação com o mascote é **a confirmar**.
