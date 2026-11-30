// Conteúdo da página Atividades.
//
// Referência visual: docs/referencias/atividades-figma.svg (quadro de 1440px).
// Os textos estão divididos nas mesmas linhas do protótipo; uma linha vazia ('')
// marca a separação entre parágrafos. "leve: true" usa o peso mais fino (400).

import foto1 from '../assets/atividades/17866816407646941_polarr.jpeg';
import foto2 from '../assets/atividades/17887675896511409_polarr.jpeg';
import foto3 from '../assets/atividades/17908707969467814_polarr.jpeg';
import foto4 from '../assets/atividades/17964362157168351_polarr.jpeg';
import foto5 from '../assets/atividades/17978415947934673_polarr.jpeg';
import foto6 from '../assets/atividades/18011968175949015_polarr.jpeg';
import foto7 from '../assets/atividades/18034077461836317_polarr.jpeg';
// Fotos das atividades: versões otimizadas para a web (os originais continuam na mesma pasta).
import fotoCinedebate from '../assets/atividades/cinedebate-web.jpg';
import fotoObservacao from '../assets/atividades/observacao-web.jpg';
import fotoVisitas from '../assets/atividades/visitacao-escola-web.jpg';

// Fotos do carrossel do topo, na ordem em que aparecem.
export const fotosCarrossel = [
  { src: foto1, alt: 'Participantes reunidos em um gramado à noite, com a Lua visível no céu.' },
  { src: foto2, alt: 'Lua crescente vista de perto contra o céu escuro.' },
  { src: foto3, alt: 'Participante olhando pela ocular de um telescópio, ao ar livre.' },
  { src: foto4, alt: 'Participantes em volta de um telescópio em uma área externa, durante o dia.' },
  { src: foto5, alt: 'Grupo de participantes em pé em um gramado, ao lado de um telescópio.' },
  { src: foto6, alt: 'Participante olhando por um telescópio em um corredor externo coberto.' },
  { src: foto7, alt: 'Foto em grupo dos participantes reunidos em um corredor.' },
];

export const chamada = 'Vou te apresentar o que a gente faz na prática!';

// "foto": { src, alt, posicao }. "posicao" ajusta o corte da foto (object-position).
export const cinedebate = {
  titulo: 'CINEDEBATE',
  foto: { src: fotoCinedebate, alt: 'Claquete de cinema em destaque.', posicao: '35% 50%' },
  linhas: [
    { texto: 'Um dos melhores momentos do nosso projeto!' },
    { texto: 'O Cinedebate é a junção de dois saberes, o cinema e a conversação.' },
    { texto: 'Durante seu acontecimento a comunidade tem a oportunidade de' },
    { texto: 'aprender mais sobre Astronomia e logo em seguida compartilhar o' },
    { texto: 'que cada um tem de saber sobre a área.' },
    { texto: '' },
    { texto: 'E já te adianto, não precisa ser especialista não! Aqui todo mundo é', leve: true },
    { texto: 'sabido e a gente se junta para saber mais!', leve: true },
  ],
  destaque: [
    'Confere nosso instagram e',
    'aciona as notificações pois',
    'é lá que a gente solta as',
    'programações dos nossos',
    'Cinedebates!',
  ],
};

export const observacao = {
  titulo: 'OBSERVAÇÃO ASTRONÔMICA GUIADA',
  foto: { src: fotoObservacao, alt: 'Telescópio montado ao ar livre, com a Lua ao fundo.', posicao: '50% 55%' },
  linhas: [
    { texto: 'A prática é real, a gente olha pro céu, e te convida a olhar junto!' },
    { texto: '' },
    { texto: 'A observação guiada é o momento experiencial do nosso projeto, é' },
    { texto: 'quando a comunidade é convidada a observar, com instrução dos' },
    { texto: 'nossos bolsistas e professores astros pelo telescópio, e esse tem' },
    { texto: 'história!' },
    { texto: '' },
    { texto: 'Imagina só, conseguir observar até o caroço da Lua?', leve: true },
  ],
  botao: { rotulo: 'AGENDAMENTO', para: '/agendamento' },
};

export const visitas = {
  titulo: 'VISITAS NAS ESCOLAS',
  foto: { src: fotoVisitas, alt: 'Sala de aula com carteiras escolares.', posicao: '50% 50%' },
  linhas: [
    { texto: 'O aspecto socioeducativo é um dos nossos fundamentos, pensando' },
    { texto: 'nisso nós realizamos visitas nas escolas' },
    { texto: 'para incentivar o estudo da astronomia, a ocupação da Universidade' },
    { texto: 'como espaço de pesquisa e compartilhar as experiências do nosso' },
    { texto: 'projeto com uma linguagem descomplicada.' },
  ],
  botao: { rotulo: 'AGENDAMENTO', para: '/agendamento' },
};
