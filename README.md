# Céu Sertanejo

Site do projeto **Céu Sertanejo**, ligado à Universidade Federal do Ceará (UFC) e mantido pela organização FemTech-UFC no GitHub.

O site deve apresentar as iniciativas do projeto, mostrar registros fotográficos das atividades, receber pedidos de agendamento de visitas e coletar e exibir saberes populares por meio de um formulário ligado a um mascote.

> **Status:** fase inicial. Existem a estrutura de rotas, o menu e uma versão provisória da página inicial. As demais páginas ainda são modelos vazios. Veja [docs/pendencias.md](docs/pendencias.md).

## Tecnologias

- React 19 (JavaScript/JSX)
- React Router DOM 7
- Vite 8
- ESLint 10
- CSS puro (um arquivo por página ou componente)

Os detalhes estão em [docs/decisoes-tecnicas.md](docs/decisoes-tecnicas.md).

## Como executar

Pré-requisito: Node.js e npm. A versão mínima de Node ainda não foi fixada no projeto (**a definir**).

```bash
npm install
```

```bash
npm run dev
```

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite |
| `npm run build` | Gera o build de produção em `dist/` |
| `npm run preview` | Serve localmente o build gerado |
| `npm run lint` | Executa o ESLint em todo o projeto |

Ainda não existem testes automatizados nem script `test`.

## Estrutura resumida

```
public/          arquivos estáticos (favicon)
src/
  main.jsx       ponto de entrada
  App.jsx        rotas da aplicação
  components/    componentes compartilhados (Header, Footer...) e pastas por página (galeria/)
  data/          conteúdo das páginas (textos, listas de fotos)
  pages/         Home, Sobre, Atividades, Galeria, Agendamento, Curiosidades
  styles/        estilos globais
  assets/        imagens, separadas por página
docs/            documentação do projeto
  referencias/   exportações do Figma
```

## Documentação

| Documento | Conteúdo |
|---|---|
| [Visão geral](docs/visao-geral.md) | Propósito, público, identidade visual e fluxo de navegação |
| [Requisitos](docs/requisitos.md) | Requisitos confirmados, sugestões e questões em aberto, por prioridade |
| [Funcionalidades](docs/funcionalidades.md) | O que está implementado, parcial ou planejado |
| [Arquitetura](docs/arquitetura.md) | Organização do código e como as partes se relacionam |
| [Roadmap](docs/roadmap.md) | Etapas de desenvolvimento, sem prazos |
| [Decisões técnicas](docs/decisoes-tecnicas.md) | Decisões tomadas e decisões pendentes |
| [Pendências](docs/pendencias.md) | Problemas conhecidos e informações a confirmar |

O arquivo [CLAUDE.md](CLAUDE.md) é o manual de trabalho para sessões com o assistente Claude Code.

## Contribuição

- Não faça commits diretamente na branch `main`. Trabalhe em uma branch própria e abra um pull request.
- Rode `npm run lint` e `npm run build` antes de abrir o pull request.
- Atualize a documentação em `docs/` quando uma mudança alterar o que está descrito nela.

## Licença

**A definir.** O repositório ainda não tem arquivo de licença.
