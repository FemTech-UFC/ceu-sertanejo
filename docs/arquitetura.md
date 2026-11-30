# Arquitetura

## Visão atual

O site é uma **aplicação de página única (SPA) feita só com frontend**. Todo o conteúdo é escrito diretamente nos componentes React, e a troca de página acontece no navegador com o React Router.

```
Navegador
  └── index.html
        └── src/main.jsx  (monta o React e carrega styles/index.css)
              └── App.jsx  (BrowserRouter)
                    ├── Header       (menu, sempre visível)
                    └── <main> → Routes
                          ├── /             → pages/Home
                          ├── /sobre        → pages/Sobre
                          ├── /atividades   → pages/Atividades
                          ├── /galeria      → pages/Galeria
                          ├── /agendamento  → pages/Agendamento
                          └── /curiosidades → pages/Curiosidades
```

| Camada | Situação |
|---|---|
| Frontend | React + Vite (existe) |
| Backend / API | Não existe. **A definir** (veja [decisoes-tecnicas.md](decisoes-tecnicas.md), DP01) |
| Banco de dados | Não existe. **A definir** |
| Armazenamento de imagens | Não existe. **A definir** |
| Serviços externos | Nenhum |
| Hospedagem e implantação | Não configuradas. **A definir** |
| Integração contínua (CI) | Não configurada |

Os requisitos de agendamento e de saberes populares (RF07, RF09, RF10) precisam receber e guardar dados. Isso exige uma decisão sobre backend ou serviço externo **antes** da implementação.

## Organização das pastas

```
.
├── index.html            HTML base do Vite
├── vite.config.js        Configuração do Vite (plugin React)
├── eslint.config.js      Regras do ESLint
├── package.json          Dependências e scripts (npm)
├── public/               Arquivos servidos sem processamento (favicon.svg)
├── src/
│   ├── main.jsx          Ponto de entrada
│   ├── App.jsx           Definição das rotas
│   ├── styles/
│   │   ├── index.css     Tokens de identidade visual e estilos base (importado em main.jsx)
│   │   └── layout.css    Estruturas de layout (.page-container)
│   ├── components/       Componentes
│   │   ├── Header.jsx/.css       (compartilhado)
│   │   ├── Footer.jsx/.css       (compartilhado)
│   │   ├── Linhas.jsx            (compartilhado: texto com as quebras de linha do protótipo)
│   │   ├── Layout.jsx            (não usado)
│   │   ├── Chatbot.jsx/.css      (vazios)
│   │   ├── atividades/           Componentes usados só pela página Atividades
│   │   │   └── CarrosselFotos.jsx/.css
│   │   ├── curiosidades/         Componentes usados só pela página Curiosidades
│   │   │   └── CartaoCuriosidade.jsx/.css
│   │   └── galeria/              Componentes usados só pela página Galeria
│   │       ├── CartaoFoto.jsx/.css
│   │       └── EstrelaPendurada.jsx/.css
│   ├── data/             Conteúdo das páginas (textos, listas de fotos)
│   │   ├── atividades.js
│   │   ├── curiosidades.js
│   │   ├── galeria.js
│   │   ├── home.js
│   │   └── rodape.js
│   ├── pages/            Uma página por rota, cada uma com seu .css
│   └── assets/           Imagens importáveis, separadas por página
│       ├── agendamento/vetores/     Estrelas e pontinhos de luz em volta de Saturno
│       ├── atividades/              Fotos do carrossel e das atividades (*-web.jpg)
│       ├── compartilhados/vetores/  Logotipo, ícone do Instagram e galinha do rodapé
│       ├── home/                    Ícones, mascote, mapa e logotipos da Home
│       ├── curiosidades/            Ilustrações da página Curiosidades (SVG)
│       └── galeria/
│           ├── fotos/    Fotografias (JPEG)
│           └── vetores/  Ilustrações exportadas do Figma (SVG)
└── docs/                 Documentação
    └── referencias/      Exportações do Figma usadas como referência visual
```

## Organização para novas páginas

Padrão adotado a partir da página Galeria, para as próximas páginas do menu:

| O quê | Onde | Exemplo |
|---|---|---|
| Página (rota) | `src/pages/<Pagina>.jsx` + `<Pagina>.css` | `src/pages/Galeria.jsx` |
| Componentes usados só por essa página | `src/components/<pagina>/` | `src/components/galeria/CartaoFoto.jsx` |
| Componentes usados por várias páginas | `src/components/` (raiz) | `Header.jsx`, `Footer.jsx` |
| Conteúdo (textos, listas, imagens importadas) | `src/data/<pagina>.js` | `src/data/galeria.js` |
| Imagens da página | `src/assets/<pagina>/fotos/` e `src/assets/<pagina>/vetores/` | `src/assets/galeria/` |
| Imagens usadas por várias partes | `src/assets/compartilhados/vetores/` | logotipo, ícone do Instagram |
| Referência do Figma | `docs/referencias/<pagina>-figma.svg` | `docs/referencias/galeria-figma.svg` |

- Quando um componente de uma página passar a ser usado em outra, mova-o para a raiz de `src/components/`.
- Separar o conteúdo em `src/data/` permite trocar textos e fotos sem mexer no layout.

## Fidelidade ao Figma (escala `--u`)

A Galeria define, em `.pagina-galeria`, a unidade `--u: min(1px, 100cqw / 1440)`. Com ela, as medidas do Figma (quadro de 1440px) são escritas como `calc(N * var(--u))`: valem exatamente N px em telas de 1440px ou mais e diminuem proporcionalmente em telas menores. Abaixo de 1100px, a galeria troca as posições absolutas por colunas no fluxo normal; abaixo de 768px, o topo é empilhado. O mesmo recurso pode ser reaproveitado nas próximas páginas feitas a partir do Figma.

## Convenções observadas no código

- Um componente por arquivo, com nome em PascalCase e `export default function`.
- Páginas em `src/pages/` e componentes reutilizáveis em `src/components/`.
- Cada componente ou página importa o seu próprio `.css` (ex.: `import './Home.css'`).
- Nomes de classes CSS em kebab-case (`hero-section`, `nav-button`).
- Textos e comentários em português.

## Estilos

- O Vite junta todos os arquivos CSS importados em um único pacote. **Qualquer regra escrita em um arquivo vale para o site inteiro**, inclusive variáveis em `:root`.
- **`src/styles/index.css`** é a única fonte dos tokens de identidade visual (cores `--color-*`, fontes `--font-*`, tamanhos `--text-*`, espaçamentos `--space-*`, raios e foco), além dos estilos base de títulos, links, foco, botões e campos de formulário.
- **`src/styles/layout.css`** (importado em `src/main.jsx`) contém estruturas reutilizáveis, como `.page-container`.
- Os arquivos `.css` das páginas e componentes usam apenas os tokens, sem cores fixas e sem redefinir `:root`.
- As fontes são carregadas uma única vez em `index.html` (Google Fonts).

## Pontos de atenção

1. `App.jsx` renderiza o `Header`, o `<main>` com as rotas e o `Footer`. O `Layout.jsx` (rotas aninhadas com `<Outlet/>`) não é usado (DP06).
2. `BrowserRouter` usa URLs como `/galeria`. Na hospedagem, o servidor precisa devolver `index.html` para qualquer rota, ou o acesso direto à URL resultará em erro 404. Isso deve ser configurado quando a hospedagem for escolhida.
3. Não existe camada de dados: o conteúdo das páginas está fixo no JSX.
