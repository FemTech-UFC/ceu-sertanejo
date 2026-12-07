// Conteúdo da página Curiosidades.
//
// Referência visual: docs/referencias/curiosidades-figma.svg e docs/referencias/redesign/Curiosidade.svg
// (quadro de 1440px).
// Cada texto está dividido nas mesmas linhas do protótipo; para editar, altere as
// linhas mantendo cada uma com tamanho parecido. As coordenadas (x, y, largura)
// vêm do Figma, em pixels do quadro de 1440px, e só são usadas na versão desktop.
//
// Tipos de parágrafo: 'normal' (Open Sans 600), 'destaque' (Open Sans 700) e
// 'destaque-alt' (Montserrat 700, usado em dois parágrafos do protótipo).

// Ilustrações recortadas de docs/referencias/redesign/Curiosidade.svg.
import lua from '../assets/curiosidades/vetores/icone-lua.svg';
import sol from '../assets/curiosidades/vetores/icone-sol.svg';
import estrelaCadente from '../assets/curiosidades/vetores/icone-estrela-cadente.svg';
import galinhaLuaCheia from '../assets/curiosidades/vetores/saber-lua-cheia.svg';
import galinhaVerruga from '../assets/curiosidades/vetores/saber-verruga.svg';
import nave from '../assets/curiosidades/vetores/saber-ovni.svg';

export const topo = {
  saudacao: 'E aí!',
  pergunta: ['Você sabia disso', 'sobre o céu?'],
  texto: [
    'Por aqui, vou compartilhar umas curiosidades sobre o',
    'espaço, contar histórias e saberes que o nosso povo guarda',
    'com tanto carinho.',
  ],
  botao: 'Prepare-se para aprender e descobrir!',
};

// "cor": fundo do cartão. "recuo": margem esquerda do texto (Figma).
// "ilustracao.y" é negativo porque a ilustração sobe acima do cartão.
export const secaoUniverso = {
  chamada: 'Bora ciscar umas curiosidades sobre o',
  titulo: 'Universo?',
  cartoes: [
    {
      id: 'lua',
      cor: 'var(--color-surface)',
      recuo: 45,
      ilustracao: { src: lua, x: 68, y: -101, largura: 195 },
      titulo: ['Será que a Lua brilha', 'sozinha?'],
      tituloY: 123,
      paragrafos: [
        { tipo: 'normal', y: 220, linhas: ['Rapaz, tu já parou pra', 'pensar de onde vem', 'aquele brilho?'] },
        { tipo: 'destaque', y: 320, linhas: ['Pois saiba que ela não', 'produz luz própria, não!'] },
        { tipo: 'normal', y: 406, linhas: ['O que acontece é que ela', 'reflete a luz do Sol.'] },
        { tipo: 'destaque', y: 479.3, linhas: ['É como se fosse um', 'espelhão lá no meio do', 'céu!'] },
      ],
    },
    {
      id: 'sol',
      cor: 'var(--color-blue)',
      recuo: 51,
      ilustracao: { src: sol, x: 87, y: -101, largura: 195 },
      titulo: ['O Sol também é uma', 'estrela!'],
      tituloY: 124,
      paragrafos: [
        { tipo: 'normal', y: 220, linhas: ['Essa muita gente já sabe,', 'mas não custa lembrar!'] },
        { tipo: 'destaque', y: 291, linhas: ['O nosso querido Sol é uma', 'estrela como as que', 'brilham no céu à noite.'] },
        { tipo: 'normal', y: 389, linhas: ['A diferença é que ele está', 'bem pertinho da Terra.'] },
        { tipo: 'destaque-alt', y: 454.8, linhas: ['Ainda bem, né? Imagina', 'ter que esperar a luz de', 'outra estrela pra clarear', 'o nosso dia!'] },
      ],
    },
    {
      id: 'ano-luz',
      cor: 'var(--color-surface)',
      recuo: 51,
      ilustracao: { src: estrelaCadente, x: 86, y: -101, largura: 195 },
      titulo: ['O ano-luz não mede', 'tempo!'],
      tituloY: 124,
      paragrafos: [
        { tipo: 'normal', y: 228, linhas: ['Apesar do nome, o ano-luz', 'não é uma medida de', 'tempo, mas sim de', 'distância.'] },
        { tipo: 'normal', y: 356, linhas: ['Ele representa a distância', 'que a luz percorre durante', 'um ano.'] },
        { tipo: 'destaque', y: 458.3, linhas: ['É longe que só, viu?'] },
      ],
    },
  ],
};

export const secaoSaberes = {
  chamada: 'Agora, vamos explorar os mistérios dos',
  titulo: 'Saberes?',
  cartoes: [
    {
      id: 'lua-cheia-cabelo',
      cor: 'var(--color-surface)',
      recuo: 45,
      ilustracao: { src: galinhaLuaCheia, x: 71, y: -139, largura: 226 },
      titulo: ['Lua cheia faz o', 'cabelo crescer?'],
      tituloY: 123,
      paragrafos: [
        { tipo: 'normal', y: 220, linhas: ['Pois é! Esse saber popular', 'atravessa gerações e muita', 'gente ainda acredita nele.'] },
        { tipo: 'destaque', y: 323, linhas: ['A verdade é que ciência', 'ainda não encontrou', 'evidências de que as fases', 'da Lua influenciem o', 'crescimento dos fios.'] },
        { tipo: 'normal', y: 476, linhas: ['Eita, parece que essa', 'história ainda vai render', 'muita conversa!'] },
      ],
    },
    {
      id: 'ovni',
      cor: 'var(--color-blue)',
      recuo: 51,
      ilustracao: { src: nave, x: 22, y: -129, largura: 320 },
      titulo: ['Já viram um OVNI', 'por aqui?'],
      tituloY: 123,
      paragrafos: [
        { tipo: 'normal', y: 228, linhas: ['Eita, tu já ouviu alguém', 'contar que viu algo', 'estranho cruzando o céu?'] },
        { tipo: 'destaque', y: 323, linhas: ['Mas calma! OVNI significa', 'apenas Objeto Voador', 'Não Identificado. Não', 'quer dizer que seja uma', 'nave extraterrestre!'] },
        { tipo: 'normal', y: 464, linhas: ['Rapaz, tu já ouviu alguma', 'história dessas?'] },
      ],
    },
    {
      id: 'verruga',
      cor: 'var(--color-surface)',
      recuo: 51,
      ilustracao: { src: galinhaVerruga, x: 70, y: -136, largura: 230 },
      titulo: ['Apontar para estrelas', 'dá verruga?'],
      tituloY: 124,
      paragrafos: [
        { tipo: 'normal', y: 220, linhas: ['Opa! Cuidado com esse', 'dedinho apontado pro céu,', 'hein?!'] },
        { tipo: 'destaque-alt', y: 307.8, recuoExtra: -3, linhas: ['Pode ficar tranquilo! Não', 'há relação científica', 'entre apontar para uma', 'estrela e o aparecimento', 'de verrugas.'] },
        { tipo: 'normal', y: 443, linhas: ['Elas geralmente são', 'causadas por uma infecção', 'pelo papilomavírus', 'humano (HPV).'] },
      ],
    },
  ],
};

export const fechamento = {
  titulo: ['Minha gente,', 'quanta história boa!'],
  texto: ['O céu também guarda histórias, crenças e conhecimentos que', 'passam de geração em geração.'],
  textoDestaque: 'E eu quero conhecer as suas!',
  botao: 'Compartilhe sua saber pelo e-mail do Céu Sertanejo!', // a confirmar: "seu saber"?
  // a confirmar: no protótipo o endereço aparece como "@ceusertanejo.ufcquixada@gmail.com"
  emailExibido: '@ceusertanejo.ufcquixada@gmail.com',
  email: 'ceusertanejo.ufcquixada@gmail.com',
};
