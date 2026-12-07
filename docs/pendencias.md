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
| P10 | A página Atividades quebrava o site inteiro | O carrossel tinha o JavaScript e o CSS comentados, mas o JSX ainda os usava. Reativados, com o import de `useState` |
| P12 | `.mascote-container` em Agendamento e Atividades | A classe da Atividades virou `.atividades-mascote`; o Agendamento não mudou |
| P13 | Classes repetidas entre páginas | Prefixadas com o nome da página (`.sobre-conteiner`, `.curiosidades-etiqueta`, `.home-descricao-destaque` etc.). `.invertido` ficou como está: só é usada em seletores compostos, sem conflito |
| P01 | O rodapé não aparecia | Rodapé refeito conforme o Figma e renderizado em `src/App.jsx`, depois do `<main>` |
| P14 | `<main>` dentro de `<main>` | Trocado por `<div>` em Agendamento, Atividades, Sobre e Curiosidades |

## 1. Problemas no código

| ID | Problema | Onde | Efeito |
|---|---|---|---|
| P02 | `npm run lint` falha com 2 erros | `src/App.jsx` (import de `React` sem uso) e `src/components/Header.jsx` (linha 21: `setState` chamado direto dentro de um `useEffect`, regra `react-hooks`) | O lint não passa |
| P08 | Menu sem versão própria para celular | `src/components/Header.css` | Os botões quebram em duas linhas em telas pequenas (sem rolagem horizontal). Menu recolhível segue como sugestão SF01 |
| P09 | Sem página para rotas inexistentes | `src/App.jsx` | Rota inválida mostra só o cabeçalho |
| P11 | Fotos da Galeria sem versões reduzidas | `src/assets/galeria/fotos/` | Cerca de 3 MB no total; mitigado com `loading="lazy"` |
| P15 | Formulário de agendamento não envia os dados | `src/pages/Agendamento.jsx` | Mostra "Enviado com sucesso!" sem enviar nada. Depende de DP01 |

## 2. Código incompleto ou sem uso

| Item | Situação |
|---|---|
| `src/pages/Sobre.jsx`, `Atividades.jsx`, `Galeria.jsx`, `Agendamento.jsx`, `Curiosidades.jsx` | Modelos com "Nome da Página" |
| `src/pages/*.css` (exceto `Home.css`) | Vazios (as páginas modelo usam `.page-container`, de `src/styles/layout.css`) |
| `src/components/Chatbot.jsx` e `Chatbot.css` | Vazios, finalidade não documentada |
| `src/assets/galeria/fotos/detalhe-da-superficie-lunar.jpeg` | Não usada na Galeria (sobra uma foto para os 12 espaços do protótipo) |
| `public/favicon.svg` | Ainda é o logotipo do Vite (depende do logotipo do projeto, DP09) |
| `src/assets/galeria/vetores/GalinhaRodape.svg` e `src/assets/compartilhados/vetores/galinha-rodape.svg` | Não usados: o rodapé passou a usar `galinha-luneta-rodape.svg` (protótipo atualizado). Podem ser removidos com aprovação |
| `src/components/Layout.jsx` | Não usado: o rodapé é renderizado direto no `src/App.jsx` |
| `src/assets/curiosidades/galinha topete (1).svg`, `nave com galinha (1).svg`, `tentativa falha da verruga no dedo da galinha (1).svg`, `logo antiga.svg` | Não usados: as cores não correspondem ao protótipo. A página usa versões extraídas do próprio Figma (`galinha-topete-creme.svg`, `nave-creme.svg`, `galinha-astronauta-creme.svg`; o mascote do topo hoje é `galinha-e-saturno.svg`). Podem ser removidos com aprovação |
| `src/assets/curiosidades/` (nomes com espaços e "(1)") | Fora do padrão de nomes (kebab-case) e da pasta `vetores/`. Renomear só com aprovação |
| `src/assets/atividades/cinedebate.jpg`, `observacao.jpg`, `visitacao-escola.jpg` | Originais (cerca de 13 MB juntos) não usados: a página usa as versões `*-web.jpg`. Podem ser removidos com aprovação |
| Mapa da Home | Imagem estática (captura do protótipo). Um mapa interativo incorporado é sugestão a aprovar |
| `src/assets/atividades/` (nomes `1786…_polarr.jpeg`) | Nomes fora do padrão; são as mesmas fotos da Galeria em versão editada. Renomear só com aprovação |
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
| E-mail `ceusertanejo.ufcquixada@gmail.com` (protótipo do redesign) | `src/data/rodape.js` | Atualizado conforme `docs/referencias/redesign/`; vira link `mailto:` em todas as páginas. A confirmar se o endereço está ativo |
| Instagram `@ceusertanejo.ufcquixada` | `src/data/rodape.js` | A confirmar se o perfil existe |
| E-mail da Curiosidades: o protótipo mostra `@ceusertanejo.ufcquixada@gmail.com` (com "@" no início) | `src/data/curiosidades.js` | A confirmar. O link usa `ceusertanejo.ufcquixada@gmail.com`; o texto exibido segue o protótipo |
| Botão "Compartilhe sua saber pelo e-mail…" | `src/data/curiosidades.js` | Texto do protótipo; provavelmente "seu saber". A confirmar |
| Nome da mascote: "Choconauta" no título e "Chocanauta" no texto (ambos do redesign) | `src/data/home.js` (`mascote`) | A confirmar a grafia correta |
| Perfil do Instagram no fechamento da Home | `src/data/home.js` | Unificado com o rodapé (`@ceusertanejo.ufcquixada`), conforme o redesign |
| Texto do MAPA no redesign ("Vem explorar a nossa cidade e alguns dos seus pontos…") descreve um mapa com vários pontos | `src/data/home.js` (`mapa`) | Mantido o texto atual, que descreve o mapa interativo da UFC. Trocar exige decidir se o mapa vira a imagem estática do redesign (`mapa-quixada.png`) |
| Fotos da equipe na página Sobre não carregam (aparece só o texto alternativo) | `src/pages/Sobre.jsx` | Pendente. O redesign usa um avatar genérico; aguardando as fotos reais |
| Selo "Vem ver a gente!" do Agendamento não aparece no redesign | `src/pages/Agendamento.jsx` | Mantido. A confirmar se deve sair |
| Texto dos colaboradores no redesign: "Docente … que atuam" | `src/pages/Sobre.jsx` | Mantido "atua" (concordância). A confirmar |
| Ilustrações antigas sem uso após o redesign: `curiosidades/galinha-e-saturno.svg`, `lua amarela (1).svg`, `sol 2 (1).svg`, `estrelaa.svg`, `galinha-topete-creme.svg`, `galinha-astronauta-creme.svg`, `nave-creme.svg`, `telescopiosvg (1).svg`, `images/mascoteLendo.svg`, `images/mascoteAluno.svg`, `images/saturno.svg` | `src/assets/` | Não removidas. Apagar depende de aprovação |
| "observação astrônomica" (acento do protótipo) no texto do mapa | `src/data/home.js` | Mantido como no protótipo; provavelmente "astronômica". A confirmar |
| Demais textos da Home | `src/data/home.js` | Seguem o protótipo; a confirmar |
| Paleta oficial recebida (12 cores: `#000217`, `#081A5C`, `#181B38`, `#32649C`, `#36377E`, `#3E3271`, `#583271`, `#946033`, `#DA7F2E`, `#FFC54A`, `#F9E2A9`, `#FCF3E3`) | Imagem enviada pela equipe | Diferente dos tokens atuais e das cores do Figma. Migrar os tokens globais é uma decisão a aprovar (DP11) |
| `#323481` e `#80388C` (molduras da Galeria) | Protótipo da Galeria | Não estão na paleta oficial (as mais próximas são `#36377E` e `#583271`). A confirmar |
| Fonte de textos: Open Sans (oficial) | Galeria usa `--font-text`; demais páginas ainda usam Public Sans | Trocar em todo o site é uma decisão a aprovar (DP12) |
| Fontes via Google Fonts e privacidade (LGPD) | `index.html` | A confirmar se é aceitável |
| Mascote | PDF do projeto | A definir |
| Ordem e itens do menu | `src/components/Header.jsx` vs. PDF | A confirmar |
| Público-alvo, hospedagem, domínio | — | A definir |

A lista completa de questões de negócio está em [requisitos.md](requisitos.md#4-questões-que-precisam-de-aprovação).
