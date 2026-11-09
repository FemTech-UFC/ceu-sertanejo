# Pendências

Problemas conhecidos, código incompleto e informações que dependem de confirmação. Situação levantada na branch `main`, commit `e29fede`.

Ao resolver um item, remova-o ou marque-o como resolvido indicando o pull request.

## 1. Problemas no código

| ID | Problema | Onde | Efeito |
|---|---|---|---|
| P01 | O rodapé não aparece | `src/App.jsx` não usa `src/components/Layout.jsx` | As informações de contato não são exibidas |
| P02 | `npm run lint` falha com 2 erros (`'React' is defined but never used`) | `src/App.jsx:1`, `src/pages/Home.jsx:1` | O lint não passa |
| P03 | Variáveis CSS em `:root` duplicadas e conflitantes | `src/styles/index.css` e `src/pages/Home.css` | `Home.css` altera as cores do site inteiro |
| P04 | Modo escuro ativado globalmente, mas a Home usa cores fixas claras | `src/styles/index.css` (`color-scheme: light dark`), `src/pages/Home.css` | Provável aparência inconsistente em modo escuro (não testado no navegador) |
| P05 | Provável rolagem horizontal no cabeçalho | `src/components/Header.css` (`width: 100%` com `padding`, sem `box-sizing: border-box`) | Barra de rolagem lateral (não testado no navegador) |
| P06 | Os botões da Home não fazem nada | `src/pages/Home.jsx` ("Explorar Atividades", "Ver Histórico") | Atalhos de navegação sem efeito |
| P07 | `index.html` com `lang="en"` e título `ceu-sertanejo` | `index.html` | Acessibilidade e aparência na aba do navegador |
| P08 | Menu sem versão para celular | `src/components/Header.css` | Seis botões em linha em telas pequenas |
| P09 | Sem página para rotas inexistentes | `src/App.jsx` | Rota inválida mostra só o cabeçalho |

## 2. Código incompleto ou sem uso

| Item | Situação |
|---|---|
| `src/pages/Sobre.jsx`, `Atividades.jsx`, `Galeria.jsx`, `Agendamento.jsx`, `Curiosidades.jsx` | Modelos com "Nome da Página" |
| `src/pages/*.css` (exceto `Home.css`) | Vazios |
| `src/components/Chatbot.jsx` e `Chatbot.css` | Vazios, finalidade não documentada |
| `src/components/Footer.css`, `src/styles/layout.css` | Vazios |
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
| Paleta de cores | PDF do projeto | Provisória |
| Mascote | PDF do projeto | A definir |
| Ordem e itens do menu | `src/components/Header.jsx` vs. PDF | A confirmar |
| Público-alvo, hospedagem, domínio | — | A definir |

A lista completa de questões de negócio está em [requisitos.md](requisitos.md#4-questões-que-precisam-de-aprovação).
