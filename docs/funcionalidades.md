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
| Galeria de registros | ⬜ | `src/pages/Galeria.jsx` |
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

### ⬜ Páginas Sobre, Atividades, Galeria, Agendamento e Curiosidades

Cada uma tem rota e arquivo `.jsx`, mas mostra apenas o título genérico "Nome da Página". Os arquivos `.css` correspondentes estão vazios.

### ⬜ Saberes populares

Previsto no PDF do projeto (coleta por formulário do mascote e exposição dos saberes coletados). Não existe nenhuma rota, página ou componente para isso.

### ⬜ Chatbot

`src/components/Chatbot.jsx` e `Chatbot.css` existem, mas estão vazios. Não há documentação sobre o objetivo desse componente. A relação com o mascote é **a confirmar**.
