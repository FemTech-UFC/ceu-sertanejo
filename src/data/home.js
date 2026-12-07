// Conteúdo da página inicial (Home).
//
// Referência visual: docs/referencias/home-figma.svg e docs/referencias/redesign/Home.svg
// (quadro de 1440px).
// Os textos estão divididos nas mesmas linhas do protótipo.

import iconeTelescopio from '../assets/home/icone-telescopio.png';
import iconeNotebook from '../assets/home/icone-notebook.png';
import iconeProfessor from '../assets/home/icone-professor.png';
import iconeMegafone from '../assets/home/icone-megafone.svg';
import iconeConversa from '../assets/home/icone-conversa.svg';
import iconeEstrelas from '../assets/home/icone-estrelas.svg';

export const capa = {
  titulo: ['Conectando tradição,', 'ciência e educação'],
  texto: [
    'Explore a história, as atividades e os registros do nosso',
    'projeto desenvolvido na Universidade Federal do',
    'Ceará, Campus Quixadá.',
  ],
  boasVindas: 'Bem-vindo ao site Céu Sertanejo! Estávamos te esperando!',
};

export const quemSomos = {
  titulo: 'QUEM SOMOS NÓS?',
  texto: [
    'Somos um Projeto de Extensão promovido pela Universidade',
    'Federal do Ceará (UFC), no Campus Quixadá, que busca aproximar',
    'as pessoas da astronomia e despertar a curiosidade pelo universo.',
    'Massa, né?',
  ],
};

// "circulo": cor do círculo do ícone ('amarelo' ou 'azul-escuro').
export const pilares = {
  titulo: 'NOSSO OBJETIVO EM TRÊS PILARES PRINCIPAIS',
  cartoes: [
    {
      titulo: ['Observação', 'Astronômica:'],
      texto: ['Levar a prática de', 'observação de astros do', 'Sistema Solar para a', 'comunidade de Quixadá, a', 'partir de encontros e', 'acesso a equipamentos', 'próprios.'],
      icone: iconeTelescopio,
      circulo: 'amarelo',
    },
    {
      titulo: ['Divulgação', 'Astronômica:'],
      texto: ['Expandir o acesso da', 'comunidade, por meios', 'digitais e físicos, ao', 'conhecimento de', 'astronomia com uma', 'linguagem acessível e', 'interessante.'],
      icone: iconeNotebook,
      circulo: 'azul-escuro',
    },
    {
      titulo: ['Ensino da', 'Astronomia:'],
      texto: ['Levar curiosidades,', 'informações e incentivo às', 'escolas juntando', 'experiência técnica e o', 'saber popular, logo, um', 'incentivo a pesquisa', 'científica para a juventude.'],
      icone: iconeProfessor,
      circulo: 'amarelo',
    },
  ],
};

export const identidade = {
  titulo: 'IDENTIDADE & VALORES',
  colunas: [
    ['O Céu Sertanejo valoriza a', 'rica cultura local unida ao', 'rigor científico e', 'tecnológico, promovendo', 'aprendizado e', 'engajamento para toda a', 'comunidade, dentro e fora', 'da universidade.'],
    ['Busca pelo resgate e', 'pela valorização dos', 'saberes populares', 'tradicionais como', 'importantes fontes', 'para o', 'desenvolvimento de', 'bases científicas.'],
    ['Aplicação de novas', 'metodologias', 'colaborativas e', 'tecnologias para', 'aproximar a ciência', 'da comunidade é a', 'nossa meta.'],
  ],
};

export const mascote = {
  etiqueta: 'NOSSA MASCOTE',
  // a confirmar: o redesign escreve "Choconauta" no título e "Chocanauta" no texto.
  titulo: ['Conheça a Choconauta,', 'quem vai te acompanhar'],
  tituloDestaque: 'nessa jornada!',
texto: [
  'A Chocanauta é a mascote do projeto Céu Sertanejo - Desvendando',
  'o Cosmos de Quixadá. Ela é ajudante do professor Luis e será sua',
  'guia na jornada de descobrir o projeto! Ela vai te mostrar nossas',
  'principais ações, objetivos e pode até agendar um horário pra você',
  'vir conhecer o espaço do projeto, se quiser! Aproveite essa aventura!',
],
  fala: ['Oi! Preparado para descobrir os', 'mistérios do universo comigo?'],
  cartoes: [
    {
      titulo: 'A ajudante do céu',
      icone: iconeMegafone,
      texto: ['Sou o Braço direito do coordenador do', 'projeto, sou movida pela paixão pela', 'comunicação, pela astronomia e pelo', 'desejo de espalhar por todo Quixadá o', 'amor pelo céu sertanejo.'],
    },
    {
      titulo: 'Vem prosear!',
      icone: iconeConversa,
      texto: ['Adoro escutar o que você sente e sabe', 'sobre o céu tanto quanto contar suas', 'próprias histórias.'],
    },
    {
      titulo: 'Alegria que vem do saber',
      icone: iconeEstrelas,
      texto: ['Fico radiante quando alguém partilha', 'um saber popular ou uma vivência', 'sobre as estrelas porque o céu também', 'mora na memória de quem olha pra ele.'],
    },
  ],
};

export const mapa = {
  titulo: 'MAPA',
  texto: ['Encontre a UFC Campus Quixadá,', 'onde o projeto Céu Sertanejo', 'desenvolve suas atividades.'],
};

export const chamadaFinal = {
  pergunta: 'Mas, e aí? Você já observou o céu hoje?',
  convite: 'Continue de olho no céu com a gente lá no nosso Instagram!',
  perfil: '@ceusertanejo.ufcquixada',
};
