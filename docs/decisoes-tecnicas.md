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
- **Decisão:** usar <https://joinmastodon.org/pt-BR> como inspiração de layout. Paleta de cores definida como **provisória** (veja [visao-geral.md](visao-geral.md#identidade-visual)).
- **Observação:** a paleta ainda não foi aplicada no código.

## Decisões pendentes

| ID | Decisão | Por que importa |
|---|---|---|
| DP01 | Backend e armazenamento dos dados dos formulários (servidor próprio, serviço externo, planilha, e-mail) | Bloqueia agendamento e saberes populares |
| DP02 | Hospedagem e processo de implantação | Define a configuração de rotas e o domínio |
| DP03 | Armazenamento e otimização das fotos da galeria | Desempenho e tamanho do repositório |
| DP04 | Ferramenta de testes automatizados | Hoje não existem testes |
| DP05 | Versão mínima do Node.js | Não está fixada (`engines` ou `.nvmrc`) |
| DP06 | Uso do componente `Layout` com rotas aninhadas | O componente existe, mas não é usado |
| DP07 | Suporte a modo escuro | `index.css` ativa o modo escuro, mas a Home não o suporta |
| DP08 | Integração contínua (GitHub Actions ou outra) | Não há automação de lint e build |
| DP09 | Fontes e logotipo | Não definidos |
| DP10 | Licença do código | Não há arquivo de licença |
