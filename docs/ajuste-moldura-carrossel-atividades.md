# Ajustes de interface: carrossel de Atividades e cabeçalho

## Status e referência

Atualizado em 07/12/2026, na branch `feature/redesign-figma`.

- **Carrossel de Atividades:** aplicado no código (`FORMA_TOPO` em `src/pages/Atividades.jsx` e regra móvel em `src/pages/Atividades.css`), junto com a aplicação do redesign.
- **Cabeçalho compartilhado:** aplicado no código junto com o redesign. A versão anterior deste guia o dava como implementado, mas `Header.jsx` ainda usava `useMatch` e o estilo exclusivo de Atividades. Agora o cabeçalho acompanha a rolagem em todas as páginas e destaca em amarelo a opção atual.

A referência para esta correção é a linha vermelha na captura enviada pelo usuário. Ela orienta a borda inferior da moldura creme, com uma descida à esquerda e uma base suave abaixo da fotografia. A referência histórica da página está em `referencias/redesign/Atividades.svg`; não foi consultada uma versão online do Figma nesta tarefa. A proposta não redesenha o restante da página.

## Diagnóstico

Em `../src/pages/Atividades.jsx`, a constante `FORMA_TOPO` desenha o fundo creme em um SVG separado do carrossel. A curva inferior esquerda sobe para dentro da região ocupada pela foto. A janela do carrossel já tem `overflow: hidden` e cantos arredondados: o problema observado é a geometria do fundo, não um vazamento da imagem dentro da janela.

## Como foi implementado

1. Em `src/pages/Atividades.jsx`, substitua somente o valor de `FORMA_TOPO` pelo seguinte:

```jsx
const FORMA_TOPO =
  'M58 551C58 539.954 66.9543 531 78 531H1375C1386.05 531 1395 539.954 1395 551V1086.19C1395 1160 1390 1228 1340 1235C1160 1248 1080 1228 930 1238C730 1252 630 1228 460 1238C340 1244 230 1240 190 1220C130 1190 140 1135 124 1105C112 1080 78 1075 58 1060Z';
```

Mantenha o `viewBox="58 531 1337 770"`, o `preserveAspectRatio="none"` e as propriedades de acessibilidade do SVG. A nova curva mantém a foto no tamanho atual e prolonga o fundo por baixo dela.

2. Ao final de `src/pages/Atividades.css`, acrescente a adaptação móvel:

```css
@media (max-width: 599px) {
  .pagina-atividades .atividades-topo {
    background: var(--color-text);
    border-radius: 20px 20px 32px 32px;
  }

  .pagina-atividades .atividades-topo__forma {
    display: none;
  }
}
```

Nessa largura, as setas já ficam sobre a fotografia e ela ocupa quase toda a moldura. O fundo contínuo evita que a reentrância orgânica alcance a imagem. O espaçamento interno existente continua sendo usado.

3. Preserve as fotos originais, `object-fit: cover`, a proporção da janela, os cantos arredondados, os controles e toda a lógica de `CarrosselFotos`. Não são necessárias novas dependências ou alterações de conteúdo, navbar, mascotes ou assets.

## Demonstração sem editar a aplicação

A demonstração usa o Vite já aberto na porta 5173 e um intermediário local temporário na porta 5174. Ele substitui a curva apenas na resposta entregue ao navegador e acrescenta a regra móvel ao HTML dessa prévia. Nenhuma substituição é gravada no código do projeto.

Abra <http://localhost:5174/atividades> enquanto ambos os servidores estiverem ativos. A aplicação original permanece em <http://localhost:5173/atividades>. O servidor da prévia e as capturas foram criados fora do repositório, na pasta de artefatos desta conversa. A prévia depende dos processos locais e não é uma publicação do site.

## Validação realizada na prévia

- Conferência visual no desktop, em tablet de 768 × 1024 e em celular de 390 × 844.
- Foto contida na moldura nas três apresentações observadas.
- Avanço por botão e retorno pela tecla ArrowLeft no desktop, confirmados pelo estado acessível do carrossel.
- Avanço e retorno por botões no celular.
- Sem overflow horizontal na medição móvel: conteúdo de 375 px em viewport de 390 px, incluindo o espaço da barra de rolagem.
- Capturas do desktop e celular registradas fora do repositório.

Não foram testados gestos de toque em aparelho físico, todos os sete slides, todos os limites de breakpoint ou o ciclo completo de navegação por Tab. O guia não afirma que esses testes foram concluídos.

## Verificação após implementar

Execute `npm run build` e `npm run lint`. Confira também larguras de 320, 599, 600, 768, 1024 e 1440 px, todos os slides, passagem da última para a primeira foto, gesto de arrastar, Tab, foco visível e setas do teclado. Garanta que a moldura não encontre os cantos inferiores da foto e que as seções seguintes mantenham seu espaçamento.

Na etapa exclusiva da prévia do carrossel, build e lint não foram executados porque o código da aplicação permaneceu intacto. Os resultados das verificações posteriores do cabeçalho estão registrados abaixo.

## Cabeçalho fixo em todas as páginas — implementado

Arquivos: [Header.css](../src/components/Header.css) e [Header.jsx](../src/components/Header.jsx). O rodapé continua no final da página; o elemento que acompanha a rolagem é a barra superior com logo e navegação.

Em `Header.css`, a regra compartilhada `.header` recebeu:

```css
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  /* Demais estilos existentes preservados. */
}
```

Remova o `position: relative` da regra móvel de `.header`, caso esteja reproduzindo a mudança a partir da versão anterior. Ele sobrescreveria o comportamento fixo no celular. A regra de posição que antes se aplicava somente a `.header.header--atividades` passa a ser desnecessária.

O menu móvel aberto usa a mesma limitação de altura em todas as páginas:

```css
@media (max-width: 768px) {
  .header .nav-links.open {
    max-height: calc(100dvh - 72px);
    overflow-y: auto;
  }
}
```

O uso de `sticky` mantém o espaço do cabeçalho no fluxo. A ordem dos links, o logo e o visual compartilhado foram preservados.

## Opção atual amarela e sublinhada — implementado

Em `Header.jsx`, a identificação da página usa `useLocation`, já disponível no componente. A importação de `useMatch` e a variável `emAtividades` foram removidas. O elemento passa a ser `<header className="header">` em todas as páginas.

Depois de obter `location`, defina:

```jsx
const emContatos = location.pathname === '/' && location.hash === '#contatos';
const paginaAtual = (caminho) =>
  location.pathname === caminho && !emContatos ? 'page' : undefined;
```

Adicione `aria-current={paginaAtual(caminho)}` a cada link de página, preservando seu `onClick={fecharMenu}`:

| Opção | Caminho |
| --- | --- |
| Home | `/` |
| Atividades | `/atividades` |
| Galeria | `/galeria` |
| Curiosidades | `/curiosidades` |
| Agendamento | `/agendamento` |
| Sobre | `/sobre` |

Exemplo:

```jsx
<Link
  to="/galeria"
  className="nav-button"
  aria-current={paginaAtual('/galeria')}
  onClick={fecharMenu}
>
  Galeria
</Link>
```

Contatos aponta para uma seção da Home e recebe `aria-current="location"`:

```jsx
<a
  href="/#contatos"
  className="nav-button"
  aria-current={emContatos ? 'location' : undefined}
  onClick={irParaContatos}
>
  Contatos
</a>
```

No manipulador `irParaContatos`, a navegação para `/#contatos` também é feita quando o usuário já está na Home, com `navigate('/#contatos')`, preservando a rolagem para a seção e o fechamento do menu. Assim, a URL identifica a seção selecionada e Home não fica destacada junto com Contatos. O destaque acompanha a rota e o fragmento da URL; não rastreia seções durante a rolagem manual.

Em `Header.css`, substitua os seletores específicos `.header--atividades` pelos seletores compartilhados e acrescente a cor da opção ativa:

```css
.header .nav-button[aria-current] {
  color: var(--color-accent);
}

.header .nav-button[aria-current]::after,
.header .nav-button:focus-visible::after {
  width: calc(100% - 24px);
}

@media (max-width: 768px) {
  .header .nav-button::after {
    display: block;
    left: 8px;
    bottom: 7px;
  }

  .header .nav-button:is(:hover, :focus-visible, [aria-current])::after {
    width: 2.5rem;
  }
}
```

Essas regras reutilizam o pseudoelemento e o token amarelo existentes (`--color-accent`, `#F8C454`). O sublinhado oferece um indicador além da cor, e `aria-current` informa a opção atual às tecnologias assistivas. Preserve o foco visível global.

## Validação do cabeçalho

- Rolagem verificada nas seis páginas: cabeçalho permaneceu no topo da tela.
- Navegação entre todas as opções, incluindo Contatos e retorno à Home: apenas uma opção apresentou `aria-current` por vez.
- Conferência visual do destaque amarelo e sublinhado no desktop e em celular de 390 × 844.
- Abertura e fechamento do menu móvel por Enter e troca de página por teclado verificados; o destaque acompanhou a nova página.
- `npm run build`: aprovado após as alterações.
- `npm run lint`: falhou com os dois erros preexistentes, importação de `React` sem uso em `src/App.jsx` e atualização de estado dentro do efeito em `src/components/Header.jsx`. Essas falhas não foram corrigidas neste escopo.
- `git diff --check`: sem problemas de espaços em branco nas alterações verificadas.

O resumo funcional também foi atualizado em [funcionalidades.md](funcionalidades.md). Esta atualização do guia é exclusivamente documental; não aplica a proposta do carrossel ao código nem altera novamente o cabeçalho.

## Divergência documental observada

O README ainda descreve Atividades como um modelo vazio, enquanto o código atual já contém a página e o carrossel. Essa divergência foi apenas registrada; atualizar a apresentação geral do projeto está fora do escopo desta proposta.
