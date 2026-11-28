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
| P02 | `npm run lint` falha com 6 erros | `src/App.jsx` e `src/pages/Curiosidades.jsx` (import de `React` sem uso) e `src/pages/Atividades.jsx` (P10) | O lint não passa |
| P06 | Os botões da Home não fazem nada | `src/pages/Home.jsx` ("Explorar Atividades", "Ver Histórico") | Atalhos de navegação sem efeito |
| P08 | Menu sem versão própria para celular | `src/components/Header.css` | Os botões quebram em duas linhas em telas pequenas (sem rolagem horizontal). Menu recolhível segue como sugestão SF01 |
| P09 | Sem página para rotas inexistentes | `src/App.jsx` | Rota inválida mostra só o cabeçalho |
| P10 | A página Atividades quebra o site inteiro | `src/pages/Atividades.jsx` (usa `useState` sem importar e chama `slideAnterior`, que não existe) | Ao abrir `/atividades`, a tela fica vazia, sem cabeçalho |
| P11 | Fotos da Galeria sem versões reduzidas | `src/assets/galeria/fotos/` | Cerca de 3 MB no total; mitigado com `loading="lazy"` |
| P12 | Classe `.mascote-container` definida em duas páginas | `src/pages/Agendamento.css` e `src/pages/Atividades.css` | Como o CSS é global, as regras do Agendamento (margens negativas, altura mínima, `overflow: hidden`) vazam para Atividades, e o `gap` de Atividades vaza para o Agendamento. Solução sugerida: renomear para classes com prefixo da página (ex.: `.agendamento-mascote`, `.atividades-mascote`), com aprovação das autoras |
| P13 | Outras classes repetidas entre páginas | `.conteiner`, `.conteudo-principal`, `.descricao-destaque`, `.etiqueta-badge`, `.invertido` em Home, Sobre, Atividades e Curiosidades | Risco de uma página alterar a outra. Mesma solução: prefixar com o nome da página |
| P14 | `<main>` dentro de `<main>` | `src/App.jsx` já envolve as rotas em `<main>`; Agendamento, Sobre e Curiosidades criam outro | Leitores de tela encontram duas regiões principais. Solução: trocar o `<main>` interno das páginas por `<div>` |
| P15 | Formulário de agendamento não envia os dados | `src/pages/Agendamento.jsx` | Mostra "Enviado com sucesso!" sem enviar nada. Depende de DP01 |

## 2. Código incompleto ou sem uso

| Item | Situação |
|---|---|
| `src/pages/Sobre.jsx`, `Atividades.jsx`, `Galeria.jsx`, `Agendamento.jsx`, `Curiosidades.jsx` | Modelos com "Nome da Página" |
| `src/pages/*.css` (exceto `Home.css`) | Vazios (as páginas modelo usam `.page-container`, de `src/styles/layout.css`) |
| `src/components/Chatbot.jsx` e `Chatbot.css` | Vazios, finalidade não documentada |
| `src/assets/galeria/fotos/detalhe-da-superficie-lunar.jpeg` | Não usada na Galeria (sobra uma foto para os 12 espaços do protótipo) |
| `public/favicon.svg` | Ainda é o logotipo do Vite (depende do logotipo do projeto, DP09) |
| `src/assets/images/` (imagens do Agendamento) | Organização diferente do padrão `src/assets/<pagina>/` (DT12). Mover só com aprovação da autora |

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
| Paleta oficial recebida (12 cores: `#000217`, `#081A5C`, `#181B38`, `#32649C`, `#36377E`, `#3E3271`, `#583271`, `#946033`, `#DA7F2E`, `#FFC54A`, `#F9E2A9`, `#FCF3E3`) | Imagem enviada pela equipe | Diferente dos tokens atuais e das cores do Figma. Migrar os tokens globais é uma decisão a aprovar (DP11) |
| `#323481` e `#80388C` (molduras da Galeria) | Protótipo da Galeria | Não estão na paleta oficial (as mais próximas são `#36377E` e `#583271`). A confirmar |
| Fonte de textos: Open Sans (oficial) | Galeria usa `--font-text`; demais páginas ainda usam Public Sans | Trocar em todo o site é uma decisão a aprovar (DP12) |
| Fontes via Google Fonts e privacidade (LGPD) | `index.html` | A confirmar se é aceitável |
| Mascote | PDF do projeto | A definir |
| Ordem e itens do menu | `src/components/Header.jsx` vs. PDF | A confirmar |
| Público-alvo, hospedagem, domínio | — | A definir |

A lista completa de questões de negócio está em [requisitos.md](requisitos.md#4-questões-que-precisam-de-aprovação).
