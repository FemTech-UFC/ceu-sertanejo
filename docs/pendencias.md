# Pendências

Problemas conhecidos, código incompleto e informações que dependem de confirmação. Situação levantada na branch `main`, commit `e29fede`.

Ao resolver um item, remova-o ou marque-o como resolvido indicando o pull request.

## Resolvidos

| ID | Problema | Resolução |
|---|---|---|
| P03 | Variáveis CSS em `:root` duplicadas e conflitantes | Tokens únicos em `src/styles/index.css`; `:root` removido de `Home.css` (etapa de identidade visual) |
| P04 | Modo escuro inconsistente com a Home | Site fixado como escuro (DT10) |
| P05 | Rolagem horizontal no cabeçalho | `box-sizing: border-box` global; verificado sem rolagem em 375px e 1280px |
| P07 | `index.html` com `lang="en"` e título `ceu-sertanejo` | `lang="pt-BR"` e título "Céu Sertanejo" |

## 1. Problemas no código

| ID | Problema | Onde | Efeito |
|---|---|---|---|
| P01 | O rodapé não aparece | `src/App.jsx` não usa `src/components/Layout.jsx` | As informações de contato não são exibidas. O rodapé já tem estilo (`Footer.css`), mas sem verificação visual porque não é renderizado |
| P02 | `npm run lint` falha com 2 erros (`'React' is defined but never used`) | `src/App.jsx:1`, `src/pages/Home.jsx:1` | O lint não passa |
| P06 | Os botões da Home não fazem nada | `src/pages/Home.jsx` ("Explorar Atividades", "Ver Histórico") | Atalhos de navegação sem efeito |
| P08 | Menu sem versão própria para celular | `src/components/Header.css` | Os botões quebram em duas linhas em telas pequenas (sem rolagem horizontal). Menu recolhível segue como sugestão SF01 |
| P09 | Sem página para rotas inexistentes | `src/App.jsx` | Rota inválida mostra só o cabeçalho |

## 2. Código incompleto ou sem uso

| Item | Situação |
|---|---|
| `src/pages/Sobre.jsx`, `Atividades.jsx`, `Galeria.jsx`, `Agendamento.jsx`, `Curiosidades.jsx` | Modelos com "Nome da Página" |
| `src/pages/*.css` (exceto `Home.css`) | Vazios (as páginas modelo usam `.page-container`, de `src/styles/layout.css`) |
| `src/components/Chatbot.jsx` e `Chatbot.css` | Vazios, finalidade não documentada |
| `src/App.css` | Não é importado |
| `src/assets/hero.png`, `react.svg`, `vite.svg` | Não usados (os dois últimos vêm do template) |
| `public/icons.svg` | Ícones do template, não usados |

Nenhum desses arquivos deve ser removido sem aprovação. Alguns podem ter sido criados de propósito para uso futuro.

## 3. Ausências

- Testes automatizados
- Integração contínua
- Configuração de hospedagem e implantação
- Backend e armazenamento de dados
- Arquivo de licença
- Versão mínima do Node.js

## 4. Informações a confirmar

| Informação | Onde aparece hoje | Situação |
|---|---|---|
| E-mail `contato@ceusertanejo.ufc.br` | `src/components/Footer.jsx` | A confirmar |
| Perfil `@ceusertanejo` nas redes sociais | `src/components/Footer.jsx` | A confirmar (quais redes?) |
| Depoimentos (Ana Beatriz, Prof. Carlos Silva, Mariana Souza) | `src/pages/Home.jsx` | A confirmar se são reais |
| Textos da Home (título, pilares, descrições) | `src/pages/Home.jsx` | A confirmar |
| Uso futuro das cores `#32649C`, `#323481`, `#80388C` do PDF | PDF do projeto | A confirmar (fora da paleta atual) |
| Fontes via Google Fonts e privacidade (LGPD) | `index.html` | A confirmar se é aceitável |
| Mascote | PDF do projeto | A definir |
| Ordem e itens do menu | `src/components/Header.jsx` vs. PDF | A confirmar |
| Público-alvo, hospedagem, domínio | — | A definir |

A lista completa de questões de negócio está em [requisitos.md](requisitos.md#4-questões-que-precisam-de-aprovação).
