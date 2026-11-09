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
├── public/               Arquivos servidos sem processamento (favicon.svg, icons.svg)
├── src/
│   ├── main.jsx          Ponto de entrada
│   ├── App.jsx           Definição das rotas
│   ├── App.css           Não é importado
│   ├── styles/
│   │   ├── index.css     Tokens de identidade visual e estilos base (importado em main.jsx)
│   │   └── layout.css    Estruturas de layout (.page-container)
│   ├── components/       Componentes reutilizáveis
│   │   ├── Header.jsx/.css
│   │   ├── Footer.jsx/.css
│   │   ├── Layout.jsx        (não usado)
│   │   └── Chatbot.jsx/.css  (vazios)
│   ├── pages/            Uma página por rota, cada uma com seu .css
│   └── assets/           Imagens importáveis (nenhuma em uso)
└── docs/                 Documentação
```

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

1. `Layout.jsx` foi criado para ser usado com rotas aninhadas (usa `<Outlet/>`), mas `App.jsx` renderiza o `Header` diretamente. O rodapé fica de fora.
2. `BrowserRouter` usa URLs como `/galeria`. Na hospedagem, o servidor precisa devolver `index.html` para qualquer rota, ou o acesso direto à URL resultará em erro 404. Isso deve ser configurado quando a hospedagem for escolhida.
3. Não existe camada de dados: o conteúdo das páginas está fixo no JSX.
