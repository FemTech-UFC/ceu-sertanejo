# Instruções para agentes do Céu Sertanejo

Estas instruções se aplicam a todo o repositório. Comunique-se em português do Brasil.

## Documentação e escopo

- Consulte o [README](README.md) para os comandos do projeto e o [CLAUDE.md](CLAUDE.md) para o fluxo de trabalho e as convenções da equipe.
- Use a [arquitetura](docs/arquitetura.md) para localizar responsabilidades no código e as [decisões técnicas](docs/decisoes-tecnicas.md) para verificar escolhas aprovadas. Consulte [requisitos](docs/requisitos.md), [funcionalidades](docs/funcionalidades.md), [pendências](docs/pendencias.md) e [roadmap](docs/roadmap.md) para entender o escopo e o contexto.
- Confira o comportamento atual no código. Se a documentação descrever uma versão anterior, sinalize a divergência e preserve as funcionalidades existentes. Atualize a documentação pertinente quando uma mudança autorizada alterar o que ela descreve.

## Desenvolvimento

- Preserve a arquitetura React + Vite e a organização de páginas, componentes, dados, estilos e assets descrita na documentação.
- Reutilize componentes e estilos quando atenderem ao caso. Mantenha o código legível, modular e fácil de manter. Siga a nomenclatura existente, com componentes em PascalCase e classes CSS em kebab-case.
- Limite as mudanças às funcionalidades solicitadas. Para propor uma dependência, demonstre a necessidade e confira as alternativas já disponíveis no projeto. Siga o fluxo de aprovação do [CLAUDE.md](CLAUDE.md).

## Interface e design

- Preserve a navbar compartilhada original nas próximas páginas do redesign, incluindo a ordem dos links e o visual. Use o protótipo como referência para o conteúdo da página.

- Use a versão aprovada mais recente dos protótipos do Figma como referência visual prioritária. Consulte as [exportações do repositório](docs/referencias/) como registro visual. Se a versão vigente estiver indisponível ou ambígua, registre a limitação e confirme a referência antes de decidir mudanças visuais relevantes.
- Respeite alinhamento, contraste, proximidade, repetição, equilíbrio e hierarquia visual. Garanta que conteúdo e controles funcionem em desktop, notebook, tablet e celular. Preserve navegação por teclado, foco visível e textos alternativos pertinentes.
- Preserve a identidade visual existente salvo alterações explicitamente aprovadas. As cores `#FFF7E4`, `#040819`, `#F8C454` e `#101E58` e as fontes Montserrat e Public Sans são referências da identidade anterior. Confira a compatibilidade com os protótipos novos e consulte a [identidade visual documentada](docs/visao-geral.md#identidade-visual) antes de propor mudanças nos tokens ou na tipografia.

## Conteúdo e assets

- Preserve as fotografias reais de pessoas, eventos, atividades e observações astronômicas, incluindo as imagens de carrosséis e galerias. Não exclua, substitua, regenere ou altere os arquivos dessas fotografias. Não use placeholders ou imagens geradas por IA no lugar de fotos reais.
- Preserve conteúdo, interações e assets existentes mesmo quando estiverem ausentes do protótipo. Obtenha autorização antes de excluir qualquer asset aparentemente sem uso.
- Atualize uma representação da Chocanauta somente quando solicitado explicitamente ou quando o protótipo aprovado fornecer um novo asset correspondente àquela representação. Preserve as demais variantes da mascote.

## Controle de versão

- Confira a branch e o estado da árvore de trabalho antes de editar. Trabalhe exclusivamente na branch destinada à tarefa e preserve alterações locais de terceiros. Nunca edite diretamente na `main`.
- Não faça merge automaticamente nem use force push. Siga as orientações do [CLAUDE.md](CLAUDE.md) para commits, pushes e pull requests.

## Validação e entrega

- Verifique imports, rotas, componentes e referências de imagens afetados. Execute `npm run build` e `npm run lint` para mudanças na aplicação.
- Valide a responsividade e as interações afetadas no navegador, incluindo teclado e os estados relevantes de cada fluxo. Em mudanças exclusivamente documentais, confira os links, a coerência e o escopo do diff.
- Resuma as alterações e os testes executados. Informe falhas preexistentes, limitações e verificações que não puderam ser realizadas.
