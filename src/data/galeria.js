// Conteúdo da página Galeria.
//
// As coordenadas (x, y, w, h) vêm do protótipo do Figma (docs/referencias/galeria-figma.svg),
// em pixels de um quadro de 1440px de largura. O "y" é contado a partir do topo da área da
// galeria (y = 817 no Figma). Na versão desktop, a página reproduz essas posições escaladas
// proporcionalmente; em telas menores, os cartões passam a fluir em colunas.
//
// "legenda" e "descricao" são os espaçamentos (imagem → título e título → descrição) medidos
// no Figma para cada cartão; quando ausentes, valem 16 e 10.
//
// A ordem do array segue as colunas do protótipo (coluna 1 de cima para baixo, depois a 2...),
// que também é a ordem de leitura nas versões tablet e celular.

import atividadeAreaExterna from '../assets/galeria/fotos/atividade-de-observacao-com-telescopio-area-externa.jpeg';
import grupoAoLadoTelescopio from '../assets/galeria/fotos/grupo-ao-lado-do-telescopio-area-externa.jpeg';
import grupoObservacaoNoturna from '../assets/galeria/fotos/grupo-durante-observacao-noturna.jpeg';
import grupoReunidoTelescopio from '../assets/galeria/fotos/grupo-reunido-ao-redor-do-telescopio.jpeg';
import luaCheia from '../assets/galeria/fotos/lua-cheia-registro-noturno.jpeg';
import luaCrescente from '../assets/galeria/fotos/lua-crescente-no-ceu-noturno.jpeg';
import participanteAreaCoberta from '../assets/galeria/fotos/participante-observando-pelo-telescopio-area-coberta.jpeg';
import participanteAreaExterna from '../assets/galeria/fotos/participante-observando-pelo-telescopio-area-externa.jpeg';
import participanteCorredor from '../assets/galeria/fotos/participante-utilizando-telescopio-corredor.jpeg';
import participantesObservando from '../assets/galeria/fotos/participantes-observando-com-telescopio.jpeg';
import registroColetivo from '../assets/galeria/fotos/registro-coletivo-dos-participantes.jpeg';
import telescopioMontado from '../assets/galeria/fotos/telescopio-montado-para-observacao.jpeg';

// Cores das molduras: as mesmas dos retângulos de reserva de cada cartão no protótipo.
const MOLDURA = {
  azulEscuro: 'var(--color-surface)', // #101E58
  indigo: 'var(--color-indigo)',      // #323481
  roxo: 'var(--color-purple)',        // #80388C
  azul: 'var(--color-blue)',          // #32649C
};

export const fotosGaleria = [
  // Coluna 1
  {
    id: 'lua-crescente',
    foto: luaCrescente,
    titulo: 'Lua crescente',
    descricao: 'A Lua crescente no céu.',
    textoAlternativo: 'Lua crescente iluminada contra o céu escuro da noite.',
    moldura: MOLDURA.azulEscuro,
    posicao: { x: 52, y: 43, w: 292, h: 290, legenda: 16.6, descricao: 4.6 },
    enquadramento: '50% 50%',
  },
  {
    id: 'telescopio-no-corredor',
    foto: participanteCorredor,
    titulo: 'Telescópio no corredor',
    descricao: 'Ajustando o telescópio.',
    textoAlternativo: 'Participante olhando pela ocular de um telescópio montado em um corredor.',
    moldura: MOLDURA.roxo,
    posicao: { x: 52, y: 467, w: 292, h: 423, legenda: 14.6 },
    enquadramento: '45% 50%',
  },
  {
    id: 'grupo-area-externa',
    foto: grupoAoLadoTelescopio,
    titulo: 'Grupo no gramado',
    descricao: 'Ao lado do telescópio.',
    textoAlternativo: 'Grupo de participantes em pé em um gramado, ao lado de um telescópio.',
    moldura: MOLDURA.azul,
    posicao: { x: 57, y: 1048, w: 282, h: 205, legenda: 20.6 },
    enquadramento: '45% 50%',
    estrela: { x: 259.3, comprimento: 420, tamanho: 29, espessura: 1.7 },
  },
  // Coluna 2
  {
    id: 'registro-coletivo',
    foto: registroColetivo,
    titulo: 'Registro coletivo',
    descricao: 'Todos juntos em uma foto.',
    textoAlternativo: 'Foto em grupo dos participantes reunidos em um corredor.',
    moldura: MOLDURA.indigo,
    posicao: { x: 413, y: 0, w: 270, h: 423, legenda: 16.6 },
    enquadramento: '50% 50%',
  },
  {
    id: 'observando-juntos',
    foto: participantesObservando,
    titulo: 'Observando juntos',
    descricao: 'Um olhar de cada vez.',
    textoAlternativo: 'Duas pessoas ao redor de um telescópio, uma delas olhando pela ocular.',
    moldura: MOLDURA.azul,
    posicao: { x: 413, y: 569, w: 270, h: 337, legenda: 14.6 },
    enquadramento: '50% 50%',
  },
  {
    id: 'telescopio-montado',
    foto: telescopioMontado,
    titulo: 'Telescópio montado',
    descricao: 'Pronto para observar.',
    textoAlternativo: 'Telescópio refletor montado em um tripé, apontado para cima.',
    moldura: MOLDURA.azulEscuro,
    posicao: { x: 413, y: 1059, w: 270, h: 423, legenda: 29.6 },
    enquadramento: '50% 50%',
  },
  // Coluna 3
  {
    id: 'observacao-ao-ar-livre',
    foto: atividadeAreaExterna,
    titulo: 'Observação ao ar livre',
    descricao: 'Atividade durante o dia.',
    textoAlternativo: 'Participantes em volta de um telescópio em uma área externa, durante o dia.',
    moldura: MOLDURA.roxo,
    posicao: { x: 748, y: 59, w: 282, h: 205, legenda: 20.6 },
    enquadramento: '35% 50%',
  },
  {
    id: 'grupo-reunido',
    foto: grupoReunidoTelescopio,
    titulo: 'Grupo reunido',
    descricao: 'Em volta do telescópio.',
    textoAlternativo: 'Grupo reunido ao redor de um telescópio em uma área coberta.',
    moldura: MOLDURA.azulEscuro,
    posicao: { x: 748, y: 410, w: 282, h: 337, legenda: 14.6 },
    enquadramento: '50% 50%',
  },
  {
    id: 'area-coberta',
    foto: participanteAreaCoberta,
    titulo: 'Na área coberta',
    descricao: 'Observando do corredor.',
    textoAlternativo: 'Participante olhando por um telescópio em um corredor externo coberto.',
    moldura: MOLDURA.roxo,
    posicao: { x: 748, y: 906, w: 282, h: 337, legenda: 14.6 },
    enquadramento: '50% 50%',
    estrela: { x: 255.4, comprimento: 325, tamanho: 50, espessura: 1.3 },
  },
  // Coluna 4
  {
    id: 'lua-cheia',
    foto: luaCheia,
    titulo: 'Lua cheia',
    descricao: 'A Lua cheia vista à noite.',
    textoAlternativo: 'Lua cheia alaranjada no centro do céu noturno.',
    moldura: MOLDURA.azulEscuro,
    posicao: { x: 1083, y: 116, w: 282, h: 337, legenda: 14.6 },
    enquadramento: '50% 50%',
  },
  {
    id: 'observacao-noturna',
    foto: grupoObservacaoNoturna,
    titulo: 'Observação noturna',
    descricao: 'Uma noite de céu aberto.',
    textoAlternativo: 'Participantes reunidos em um gramado à noite, com a Lua visível no céu.',
    moldura: MOLDURA.azul,
    posicao: { x: 1083, y: 606, w: 282, h: 205, legenda: 20.6 },
    enquadramento: '50% 50%',
  },
  {
    id: 'olho-na-ocular',
    foto: participanteAreaExterna,
    titulo: 'Olho na ocular',
    descricao: 'Observação de perto.',
    textoAlternativo: 'Participante com o corpo curvado sobre um telescópio, olhando pela ocular ao ar livre.',
    moldura: MOLDURA.indigo,
    posicao: { x: 1083, y: 956, w: 282, h: 290, legenda: 16.6, descricao: 4.6 },
    enquadramento: '62% 50%',
    estrela: { x: 260.9, comprimento: 473, tamanho: 50, espessura: 1.87 },
  },
];

// Estrelas penduradas no botão do topo (posições relativas ao canto esquerdo do botão).
export const estrelasDoBotao = [
  { x: 33.5, comprimento: 227, tamanho: 25, espessura: 1.3 },
  { x: 321, comprimento: 239, tamanho: 50, espessura: 1.3 },
  { x: 549.5, comprimento: 153, tamanho: 17, espessura: 1.03 },
];
