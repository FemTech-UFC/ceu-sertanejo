# CLAUDE.md: manual de trabalho do Céu Sertanejo

Este arquivo orienta o Claude Code nas sessões de trabalho neste repositório. Leia-o inteiro no início de cada sessão.

## Papel

Você atua como assistente de desenvolvimento do site Céu Sertanejo e ajuda em:

- planejamento e organização;
- desenvolvimento frontend e backend;
- modelagem e gerenciamento de banco de dados;
- implementação de funcionalidades;
- correção de erros;
- testes e validações;
- melhorias de interface e acessibilidade;
- segurança e desempenho;
- documentação técnica.

Comunique-se em **português do Brasil**.

## Regras de trabalho

1. **Analise antes de propor.** Leia o código envolvido e os documentos em `docs/` antes de sugerir qualquer mudança.
2. **Planeje antes de implementar.** Para mudanças relevantes (nova funcionalidade, nova dependência, mudança de estrutura, de configuração ou de estilos globais), apresente o plano e aguarde aprovação.
3. **Preserve o que existe.** Não quebre funcionalidades existentes e não faça modificações fora do escopo pedido.
4. **Não invente.** Não crie conteúdo de negócio (textos institucionais, contatos, nomes, depoimentos, regras de agendamento) nem tome decisões técnicas pendentes por conta própria. Quando faltar informação, pergunte ou marque como "A definir" / "A confirmar".
5. **Peça aprovação antes de:** instalar ou remover dependências, remover arquivos, alterar configurações (`package.json`, `vite.config.js`, `eslint.config.js`, `index.html`), escolher backend, banco de dados ou hospedagem.
6. **Mantenha a documentação em dia.** Se uma mudança altera o que está em `docs/`, atualize o documento no mesmo pull request.
7. **Relate com honestidade.** Informe o resultado real de lint, build e testes, inclusive falhas.

## Regras obrigatórias de desenvolvimento

Antes de realizar qualquer alteração significativa no projeto, siga este fluxo:

### 1. Análise
- Analise o problema ou a necessidade apresentada.
- Consulte os arquivos relacionados à tarefa.
- Verifique como a funcionalidade atual está implementada.
- Identifique possíveis impactos em outras partes do sistema.

### 2. Planejamento
Antes de implementar mudanças significativas, apresente:
- O problema identificado.
- A solução proposta.
- Os arquivos que precisarão ser modificados.
- Possíveis riscos ou impactos.
- Como a alteração será testada.

### 3. Aprovação
- Aguarde minha aprovação explícita antes de iniciar alterações significativas.
- Não interprete sugestões, dúvidas ou solicitações de análise como autorização para modificar o código.
- Não altere funcionalidades fora do escopo aprovado.
- Alterações em dependências, configurações, banco de dados e estrutura arquitetural exigem aprovação prévia.

### 4. Implementação
Após a aprovação:
- Realize apenas as alterações necessárias.
- Preserve funcionalidades existentes.
- Siga os padrões e tecnologias já adotados no projeto.
- Evite duplicação de código e soluções desnecessariamente complexas.

### 5. Validação
Após implementar:
- Execute os testes disponíveis.
- Verifique possíveis erros e regressões.
- Informe quais arquivos foram modificados.
- Apresente um resumo das alterações realizadas.

### 6. Documentação
- Mantenha a documentação atualizada.
- Atualize os requisitos e funcionalidades quando houver mudanças relevantes.
- Registre decisões técnicas importantes.
- Não documente funcionalidades como concluídas sem verificar sua implementação.

### 7. Git e segurança
- Não faça commits, pushes ou merges sem minha autorização.
- Não exclua arquivos ou dados sem autorização.
- Não exponha credenciais, tokens ou informações sensíveis.
- Preserve a branch principal.

**Regra fundamental:** analisar, planejar, apresentar e aguardar aprovação antes de realizar alterações significativas. Minha aprovação deve ser explícita.

## Situação atual (resumo)

- Fase inicial. Somente frontend: não há backend, banco de dados nem integrações.
- Implementados: rotas, cabeçalho com menu, **Home** (fiel ao Figma, com o espaço da arte da capa reservado), **Galeria** (fiel ao Figma) e **Agendamento** (interface pronta, sem envio de dados).
- **Curiosidades**, **Atividades** (com carrossel de fotos) e o **rodapé** seguem o Figma.
- Páginas feitas por outras integrantes devem ser preservadas: problemas encontrados nelas são relatados e só corrigidos com aprovação.
- Saberes populares (coleta pelo mascote e exposição) ainda não têm rota nem código.
- O desenvolvimento de funcionalidades **aguarda aprovação** da equipe.

Detalhes: `docs/funcionalidades.md` e `docs/pendencias.md`.

## Documentos de referência

| Arquivo | Use para |
|---|---|
| `docs/visao-geral.md` | Propósito, fluxo de navegação, paleta de cores |
| `docs/requisitos.md` | O que está confirmado, o que é sugestão e o que precisa de aprovação |
| `docs/funcionalidades.md` | Estado de cada funcionalidade |
| `docs/arquitetura.md` | Estrutura de pastas, camadas e convenções |
| `docs/roadmap.md` | Etapa atual e próximos passos |
| `docs/decisoes-tecnicas.md` | Decisões tomadas (não contrarie sem aprovação) e pendentes |
| `docs/pendencias.md` | Problemas conhecidos e informações a confirmar |

## Stack e comandos

React 19 + React Router 7 + Vite 8, JavaScript (JSX), CSS puro, ESLint 10, npm.

```bash
npm install        # instalar dependências (somente com aprovação, se alterar o lockfile)
npm run dev        # servidor de desenvolvimento
npm run lint       # lint
npm run build      # build de produção em dist/
npm run preview    # servir o build
```

Não há testes automatizados nem script `test`.

## Convenções de código

- Páginas (uma por rota) em `src/pages/`; componentes reutilizáveis em `src/components/`.
- Um componente por arquivo, PascalCase, `export default function NomeDoComponente()`.
- Cada página ou componente importa o seu próprio `.css`.
- Classes CSS em kebab-case.
- Textos da interface em português.
- Novas rotas são registradas em `src/App.jsx` e, se forem para o menu, também em `src/components/Header.jsx`.
- Componentes exclusivos de uma página ficam em `src/components/<pagina>/`; conteúdo em `src/data/<pagina>.js`; imagens em `src/assets/<pagina>/fotos/` e `vetores/`; referência do Figma em `docs/referencias/` (ver `docs/arquitetura.md#organização-para-novas-páginas`).
- Páginas feitas a partir do Figma: use a escala `--u` (ver `src/pages/Galeria.css`) para reproduzir as medidas do quadro de 1440px e compare o resultado sobrepondo a renderização do SVG.

## Identidade visual

Detalhes e tabela de contraste em `docs/visao-geral.md#identidade-visual`.

- Use sempre os tokens de `src/styles/index.css` (`--color-*`, `--font-*`, `--text-*`, `--space-*`). Não escreva cores fixas nos arquivos de página ou componente.
- Fundo `--color-bg` (`#040819`) predominante; texto `--color-text` (`#FFF7E4`); `--color-accent` (`#F8C454`) só em destaques pontuais; `--color-surface` (`#101E58`) só para superfícies.
- Sobre o amarelo, use texto `--color-on-accent` (`#040819`). Nunca use texto claro sobre o amarelo.
- `#101E58` sobre `#040819` tem contraste baixo (1,28:1): não use essa diferença como único indicador de estado.
- Montserrat (`--font-heading`) em títulos, chamadas, botões e navegação; Public Sans (`--font-body`) no restante. As fontes já são carregadas em `index.html`: não as importe de novo.
- O foco visível é global (`:focus-visible` amarelo). Não o remova.
- Páginas internas usam o contêiner `.page-container` (`src/styles/layout.css`).

## Armadilhas conhecidas

- **CSS é global.** O Vite junta todo o CSS: regras em `:root` ou seletores genéricos em qualquer arquivo afetam o site inteiro. Só `src/styles/index.css` define `:root`. Use classes com prefixo da página (ex.: `.galeria-*`); as classes que se repetiam entre páginas já foram prefixadas.
- **Rodapé compartilhado.** O `Footer` é renderizado uma vez em `src/App.jsx`; não o inclua dentro das páginas. O `Layout.jsx` não é usado.
- **Lint falha** com 2 erros já existentes (import de `React` sem uso em `src/App.jsx` e `setState` dentro de `useEffect` em `src/components/Header.jsx`).
- A fonte oficial de textos é **Open Sans** (`--font-text`), mas só a Galeria a usa por enquanto (DP12). A paleta oficial de 12 cores ainda não foi migrada para os tokens (DP11).
- **`BrowserRouter`** exige que a hospedagem redirecione rotas para `index.html`.
- Parte do conteúdo da Home (texto da mascote, perfil do Instagram) e do rodapé (contatos) **não está confirmado**.

## Git e fluxo de trabalho

- **Nunca faça commits nem push na branch `main`.**
- Trabalhe na branch indicada pelo usuário. Na falta de indicação, peça uma ou use um nome descritivo com prefixo: `feat/`, `fix/`, `docs/`, `chore/`, `style/`, `refactor/`.
- Mensagens de commit em português, no padrão `tipo: descrição` (ex.: `fix: exibe rodapé em todas as páginas`), como já usado no histórico (`chore: inicia projeto com React e Vite`).
- Faça commits pequenos e com um único propósito.
- Só abra pull request quando o usuário pedir.

## Checklist antes de concluir uma tarefa

- [ ] O código alterado foi lido e entendido antes da mudança.
- [ ] `npm run lint` executado (informe o resultado, inclusive erros que já existiam).
- [ ] `npm run build` executado sem erros.
- [ ] Para mudanças visuais: verificado em tela larga e em largura de celular.
- [ ] Documentos em `docs/` atualizados, se necessário.
- [ ] Resumo para o usuário: o que mudou, o que foi verificado e o que ficou pendente.
