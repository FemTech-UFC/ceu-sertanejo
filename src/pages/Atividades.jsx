import { Link } from 'react-router-dom';
import CarrosselFotos from '../components/atividades/CarrosselFotos';
import constelacao from '../assets/atividades/constelacao.svg';
import { fotosCarrossel, chamada, cinedebate, observacao, visitas } from '../data/atividades';
import './Atividades.css';

const FORMA_TOPO =
  'M58 551C58 539.954 66.9543 531 78 531H1375C1386.05 531 1395 539.954 1395 551V1086.19C1395 1160 1390 1228 1340 1235C1160 1248 1080 1228 930 1238C730 1252 630 1228 460 1238C340 1244 230 1240 190 1220C130 1190 140 1135 124 1105C112 1080 78 1075 58 1060Z';

function Texto({ linhas }) {
  const paragrafos = [[]];
  linhas.forEach((linha) => {
    if (linha.texto === '') paragrafos.push([]);
    else paragrafos[paragrafos.length - 1].push(linha);
  });

  return (
    <div className="atividades-bloco__texto">
      {paragrafos.map((grupo, i) => (
        <p key={i} className={grupo.every((linha) => linha.leve) ? 'atividades-texto--leve' : undefined}>
          {grupo.map((linha) => linha.texto).join(' ')}
        </p>
      ))}
    </div>
  );
}

const voltarAoTopo = () => window.scrollTo(0, 0);

function BlocoAtividade({ id, atividade, invertido = false }) {
  const { titulo, linhas, foto, destaque, botao } = atividade;

  return (
    <section
      className={`atividades-bloco${invertido ? ' atividades-bloco--invertido' : ''}`}
      aria-labelledby={id}
    >
      <div className="atividades-bloco__conteudo">
        <h2 id={id}>{titulo}</h2>
        <Texto linhas={linhas} />
        {botao && (
          <Link to={botao.para} className="atividades-bloco__botao" onClick={voltarAoTopo}>
            {botao.rotulo}
          </Link>
        )}
      </div>
      <div className={`atividades-bloco__visual atividades-bloco__visual--${id}`}>
        <img className="atividades-bloco__foto" src={foto.src} alt={foto.alt} loading="lazy" style={{ objectPosition: foto.posicao }} />
        {destaque && <p className="atividades-bloco__destaque">{destaque.join(' ')}</p>}
      </div>
    </section>
  );
}

export default function Atividades() {
  return (
    <div className="pagina-atividades">
      <div className="atividades-palco">
        <section className="atividades-intro" aria-labelledby="atividades-titulo">
          <div>
            <h1 id="atividades-titulo">{chamada}</h1>
            <a className="atividades-intro__link" href="#atividades-registros">
              Confira as atividades que realizamos
              <svg width="20" height="22" viewBox="0 0 20 22" fill="none" aria-hidden="true">
                <path d="M10 2v17m-7-7 7 7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
          <img className="atividades-intro__constelacao" src={constelacao} alt="" />
        </section>
      </div>

      <div className="atividades-topo">
        <div id="atividades-registros" className="atividades-topo__ancora" tabIndex={-1} />
        <svg className="atividades-topo__forma" viewBox="58 531 1337 770" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d={FORMA_TOPO} fill="currentColor" />
        </svg>
        <CarrosselFotos fotos={fotosCarrossel} rotulo="Registros das atividades do projeto" />
      </div>

      <div className="atividades-palco atividades-secoes">
        <BlocoAtividade id="titulo-cinedebate" atividade={cinedebate} />
        <BlocoAtividade id="titulo-observacao" atividade={observacao} invertido />
        <BlocoAtividade id="titulo-visitas" atividade={visitas} />
      </div>
    </div>
  );
}
