# Visão geral

## Propósito

O **Céu Sertanejo: Desvendando o Cosmos e a Cultura de Quixadá** é um projeto de extensão e divulgação científica em astronomia promovido pela Universidade Federal do Ceará (UFC), Campus Quixadá (fonte: descrição do repositório no GitHub). Este repositório contém o site oficial do projeto, que deve:

- apresentar o projeto e sua história;
- mostrar as iniciativas e atividades promovidas, principalmente por meio de fotos;
- permitir que visitantes peçam o agendamento de uma visita;
- coletar saberes populares por meio de um formulário ligado a um mascote;
- exibir os saberes populares coletados.

Fontes: descrição do repositório no GitHub, documento "Informações Importantes" (PDF do projeto) e textos da página inicial (`src/pages/Home.jsx`).

## O que ainda não está definido

| Tema | Situação |
|---|---|
| Nome e área de atuação do projeto | Definidos (descrição do repositório no GitHub) |
| Missão e equipe responsável | A confirmar |
| Público-alvo do site | A definir |
| Mascote (nome, aparência, papel no site) | A definir |
| Domínio e endereço do site | A definir |
| Conteúdos reais (textos, fotos, contatos) | A confirmar |

Os textos atuais da página inicial ("Conectando tradição, ciência e inovação", pilares e depoimentos) foram escritos durante o desenvolvimento e **não devem ser tratados como conteúdo oficial** até serem confirmados.

## Fase atual

Fase inicial. Existem a estrutura de rotas, o cabeçalho com menu e uma página inicial provisória. As demais páginas ainda são modelos vazios. Veja [funcionalidades.md](funcionalidades.md).

## Fluxo de navegação (definido no PDF do projeto)

1. **Acesso:** o usuário entra no site e chega à página inicial.
2. **Página inicial:** apresenta o projeto, uma imagem de destaque e atalhos para facilitar a navegação. A partir dela o usuário acessa o menu e o rodapé.
3. **Menu**, com as opções:
   - **Sobre:** história do projeto.
   - **Atividades promovidas:** o que o projeto oferece.
   - **Galeria de registros:** registros fotográficos de atividades.
   - **Agendamento:** formulário de agendamento de visitas.
   - **Curiosidades:** informações técnicas.
4. **Rodapé:** informações de contato.

O PDF não indica em que lugar da navegação ficam a coleta e a exposição de saberes populares (**a definir**).

## Identidade visual

### Paleta de cores (provisória, segundo o PDF)

| Cor | Hex |
|---|---|
| Azul escuro | `#040819` |
| Azul | `#101E58` |
| Azul claro | `#32649C` |
| Roxo azulado | `#323481` |
| Roxo | `#80388C` |
| Amarelo | `#F8C454` |
| Bege | `#FFF7E4` |

A paleta está marcada como **provisória** no PDF e **ainda não foi aplicada no código**.

### Referência de design

O PDF indica como inspiração o site <https://joinmastodon.org/pt-BR>. A página inicial atual segue a estrutura dessa referência: seção de destaque, seção com imagem invertida, grade de 4 cards e grade de depoimentos.

### A definir

- Tipografia (fontes)
- Logotipo (hoje o cabeçalho mostra apenas o texto "Céu Sertanejo")
- Suporte a modo escuro
