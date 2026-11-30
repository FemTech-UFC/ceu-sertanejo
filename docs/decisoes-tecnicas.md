# Decisões técnicas

Este documento registra **apenas decisões que já foram tomadas**, identificadas no código ou nos documentos do projeto, e lista separadamente as decisões que ainda estão pendentes.

Para registrar uma nova decisão, adicione uma entrada em "Decisões tomadas" com contexto, decisão e consequências, e retire o item de "Decisões pendentes", se houver.

## Decisões tomadas

### DT01: React com Vite, em JavaScript

- **Origem:** commit inicial (`a895d61`), criado a partir do template oficial React + Vite.
- **Decisão:** usar React 19 com Vite 8, escrevendo em JavaScript (JSX), sem TypeScript.
- **Consequências:** build rápido e servidor de desenvolvimento com recarga automática. Não há verificação de tipos.

### DT02: Roteamento com React Router (`BrowserRouter`)

- **Origem:** `src/App.jsx`, `package.json` (`react-router-dom` ^7.18.5).
- **Decisão:** navegação no navegador com URLs limpas (`/sobre`, `/galeria` etc.).
- **Consequências:** a hospedagem precisará redirecionar todas as rotas para `index.html`.

### DT03: CSS puro, um arquivo por página ou componente

- **Origem:** estrutura de `src/pages/` e `src/components/`.
- **Decisão:** cada página ou componente importa seu próprio arquivo `.css`. Não há framework de CSS nem CSS Modules.
- **Consequências:** os estilos são globais depois do build. Nomes de classes e variáveis precisam ser únicos para evitar conflitos.

### DT04: ESLint com regras recomendadas para React

- **Origem:** `eslint.config.js`.
- **Decisão:** usar `@eslint/js` (recomendado), `eslint-plugin-react-hooks` e `eslint-plugin-react-refresh`, ignorando `dist/`.

### DT05: npm como gerenciador de pacotes

- **Origem:** `package-lock.json` versionado.
- **Consequências:** use `npm` (não `yarn` nem `pnpm`) para manter o lockfile coerente.

### DT06: Separação entre `pages/` e `components/`

- **Origem:** estrutura de `src/`.
- **Decisão:** uma página por rota em `src/pages/`; partes reutilizáveis em `src/components/`.

### DT07: Referência visual e paleta provisória

- **Origem:** PDF "Informações Importantes".
- **Decisão:** usar <https://joinmastodon.org/pt-BR> como inspiração de layout. A paleta provisória do PDF foi substituída pela DT08.

### DT08: Paleta oficial em tokens CSS globais

- **Origem:** etapa de identidade visual, aprovada pela equipe.
- **Decisão:** quatro cores, `#040819` (fundo), `#FFF7E4` (texto), `#F8C454` (destaque) e `#101E58` (superfície), definidas como variáveis em `:root` de `src/styles/index.css`. Textos de apoio e bordas usam transparências de `#FFF7E4`.
- **Consequências:** nenhum arquivo deve usar cores fixas nem redefinir `:root`. Texto claro sobre o amarelo é proibido (contraste 1,51:1). Detalhes em [visao-geral.md](visao-geral.md#identidade-visual).

### DT09: Montserrat e Public Sans via Google Fonts

- **Origem:** etapa de identidade visual, aprovada pela equipe (opção A1).
- **Decisão:** Montserrat (500, 600, 700, 800; o 500 entrou com a Home) para títulos e chamadas e Public Sans (400, 500, 600) para textos, carregadas uma única vez por `<link>` no `index.html`, com `preconnect` e `display=swap`. Não foi instalada nenhuma dependência.
- **Consequências:** cada visitante faz uma requisição aos servidores do Google. Se for preciso evitar isso (privacidade/LGPD), a alternativa é hospedar as fontes no próprio site (`@fontsource`), o que exige instalar dependências.

### DT10: Site sempre escuro

- **Origem:** etapa de identidade visual, aprovada pela equipe (decisão C).
- **Decisão:** remover a troca automática de tema (`prefers-color-scheme`) e fixar `color-scheme: dark`.
- **Consequências:** encerra a pendência DP07.

### DT11: Contêiner padrão de página

- **Origem:** etapa de identidade visual, aprovada pela equipe (decisão E).
- **Decisão:** classe `.page-container` em `src/styles/layout.css` (importado em `src/main.jsx`), com largura máxima de 1200px e espaçamento lateral. É usada pelas páginas internas.

### DT12: Organização de arquivos por página

- **Origem:** implementação da Galeria, aprovada pela equipe.
- **Decisão:** página em `src/pages/`, componentes exclusivos em `src/components/<pagina>/`, conteúdo em `src/data/<pagina>.js`, imagens em `src/assets/<pagina>/{fotos,vetores}/` e referência do Figma em `docs/referencias/`. Detalhes em [arquitetura.md](arquitetura.md#organização-para-novas-páginas).

### DT13: Fidelidade ao Figma com a unidade `--u`

- **Origem:** implementação da Galeria.
- **Decisão:** as medidas do Figma (quadro de 1440px) são escritas como `calc(N * var(--u))`, com `--u: min(1px, 100cqw / 1440)` (container query). No desktop, os cartões usam as coordenadas do protótipo; em telas menores, a página passa a fluir em colunas.
- **Consequências:** depende de container queries (navegadores a partir de 2023).

### DT14: Open Sans na Galeria

- **Origem:** equipe informou que a fonte oficial de textos é Open Sans.
- **Decisão:** Open Sans (400, 600, 700) carregada em `index.html` e exposta como `--font-text`, usada na Galeria. As outras páginas continuam com `--font-body` (Public Sans) até a decisão DP12.

### DT15: Ícones com `lucide-react`

- **Origem:** página de Agendamento (PR #5), integrada pela equipe.
- **Decisão:** usar a biblioteca `lucide-react` para ícones (hoje só no Agendamento).
- **Consequências:** novas páginas devem usar a mesma biblioteca quando precisarem de ícones genéricos, em vez de adicionar outra. Ilustrações próprias do projeto (Figma) continuam como arquivos SVG.

### DT16: Rodapé no `App.jsx` e recursos compartilhados

- **Origem:** implementação do rodapé conforme o Figma.
- **Decisão:** o `Footer` é renderizado uma única vez em `src/App.jsx`, logo após o `<main>`, aparecendo em todas as páginas. Imagens usadas por mais de uma parte do site ficam em `src/assets/compartilhados/vetores/` (logotipo, ícone do Instagram, galinha do rodapé).
- **Fontes:** o rodapé usa Public Sans 800 nos títulos das colunas e Open Sans 600/800 nos textos, como no protótipo. Os pesos 800 das duas fontes foram acrescentados ao carregamento em `index.html`.

## Decisões pendentes

| ID | Decisão | Por que importa |
|---|---|---|
| DP01 | Backend e armazenamento dos dados dos formulários (servidor próprio, serviço externo, planilha, e-mail) | Bloqueia agendamento e saberes populares |
| DP02 | Hospedagem e processo de implantação | Define a configuração de rotas e o domínio |
| DP03 | Armazenamento e otimização das fotos da galeria | Desempenho e tamanho do repositório |
| DP04 | Ferramenta de testes automatizados | Hoje não existem testes |
| DP05 | Versão mínima do Node.js | Não está fixada (`engines` ou `.nvmrc`) |
| DP06 | Manter ou remover o componente `Layout` | Não é usado: o rodapé passou a ser renderizado direto no `App.jsx` (DT16) |
| DP08 | Integração contínua (GitHub Actions ou outra) | Não há automação de lint e build |
| DP09 | Logotipo | Não definido (as fontes foram definidas na DT09) |
| DP10 | Licença do código | Não há arquivo de licença |
| DP11 | Migrar os tokens de cor para a paleta oficial de 12 cores | Os tokens atuais (`#040819`, `#FFF7E4`, `#F8C454`, `#101E58`) e o Figma não usam exatamente essas cores |
| DP12 | Trocar a fonte de textos de todo o site para Open Sans (e deixar de carregar Public Sans) | Hoje só a Galeria usa Open Sans |
