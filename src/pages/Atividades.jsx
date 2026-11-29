import { Link } from 'react-router-dom';
import CarrosselFotos from '../components/atividades/CarrosselFotos';
import { fotosCarrossel, chamada, cinedebate, observacao, visitas } from '../data/atividades';
import './Atividades.css';

// Forma creme atrás do carrossel, copiada do protótipo do Figma.
const FORMA_TOPO =
  'M594.509 957.391C343.686 1044.09 247.794 566.35 37.0559 720.583C22.588 731.172 0 722.037 0 704.108V218C0 206.954 8.95431 198 20 198H1420C1431.05 198 1440 206.954 1440 218V753.185C1434.43 1076.1 1135.56 770.377 594.509 957.391Z';

// Agrupa as linhas em parágrafos (uma linha vazia separa parágrafos),
// mantendo as quebras de linha do protótipo.
function Texto({ linhas, className }) {
  const paragrafos = [[]];
  linhas.forEach((linha) => {
    if (linha.texto === '') paragrafos.push([]);
    else paragrafos[paragrafos.length - 1].push(linha);
  });
  return (
    <div className={className}>
      {paragrafos.map((grupo, i) => (
        <p key={i} className={grupo.every((l) => l.leve) ? 'atividades-texto--leve' : undefined}>
          {grupo.map((linha, j) => (
            <span key={j}>
              {j > 0 && <br />}
              {linha.texto}{j < grupo.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}

function Foto({ foto, className }) {
  return (
    <div className={`atividades-foto ${className}`}>
      {foto && <img src={foto.src} alt={foto.alt} loading="lazy" />}
    </div>
  );
}

const voltarAoTopo = () => window.scrollTo(0, 0);

export default function Atividades() {
  return (
    <div className="pagina-atividades">
      <div className="atividades-palco">
        {/* Topo: carrossel de fotos sobre a forma creme */}
        <div className="atividades-topo">
          <svg className="atividades-topo__forma" viewBox="0 198 1440 770" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d={FORMA_TOPO} fill="currentColor" />
          </svg>
          <div className="atividades-topo__carrossel">
            <CarrosselFotos fotos={fotosCarrossel} rotulo="Registros das atividades do projeto" />
          </div>
          <hr className="atividades-divisoria atividades-divisoria--topo" />
        </div>

        <h1 className="atividades-chamada">{chamada}</h1>

        {/* Cinedebate */}
        <section className="atividades-bloco atividades-bloco--cinedebate" aria-labelledby="titulo-cinedebate">
          <Foto foto={cinedebate.foto} className="atividades-bloco__foto" />
          <p className="atividades-bloco__circulo">
            {cinedebate.destaque.map((linha, i) => (
              <span key={i}>{i > 0 && <br />}{linha}{i < cinedebate.destaque.length - 1 ? ' ' : ''}</span>
            ))}
          </p>
          <h2 id="titulo-cinedebate" className="atividades-bloco__titulo">{cinedebate.titulo}</h2>
          <Texto linhas={cinedebate.linhas} className="atividades-bloco__texto" />
        </section>

        <hr className="atividades-divisoria atividades-divisoria--1" />

        {/* Observação astronômica guiada */}
        <section className="atividades-bloco atividades-bloco--observacao" aria-labelledby="titulo-observacao">
          <h2 id="titulo-observacao" className="atividades-bloco__titulo">{observacao.titulo}</h2>
          <Texto linhas={observacao.linhas} className="atividades-bloco__texto" />
          <Link to={observacao.botao.para} className="atividades-bloco__botao" onClick={voltarAoTopo}>
            {observacao.botao.rotulo}
          </Link>
          <Foto foto={observacao.foto} className="atividades-bloco__foto" />
        </section>

        <hr className="atividades-divisoria atividades-divisoria--2" />

        {/* Visitas nas escolas */}
        <section className="atividades-bloco atividades-bloco--visitas" aria-labelledby="titulo-visitas">
          <Foto foto={visitas.foto} className="atividades-bloco__foto" />
          <h2 id="titulo-visitas" className="atividades-bloco__titulo">{visitas.titulo}</h2>
          <Texto linhas={visitas.linhas} className="atividades-bloco__texto" />
          <Link to={visitas.botao.para} className="atividades-bloco__botao" onClick={voltarAoTopo}>
            {visitas.botao.rotulo}
          </Link>
        </section>
      </div>
    </div>
  );
}
