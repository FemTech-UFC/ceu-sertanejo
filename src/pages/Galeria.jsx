import CartaoFoto from '../components/galeria/CartaoFoto';
import EstrelaPendurada from '../components/galeria/EstrelaPendurada';
import { fotosGaleria, estrelasDoBotao } from '../data/galeria';
import galinhaNaLua from '../assets/galeria/vetores/galinhaNaLua.svg';
import './Galeria.css';

export default function Galeria() {
  return (
    <div className="pagina-galeria">
      <div className="galeria-palco">
        {/* Topo: título, texto, chamada e ilustração */}
        <section className="galeria-topo">
          <h1 className="galeria-topo__titulo">
            Um tantão de momentos pra recordar!
          </h1>
          <p className="galeria-topo__texto">
            Preparei um cantinho especial para guardar os registros das nossas aventuras pelo universo.
          </p>
          <div className="galeria-topo__chamada-area">
            <a className="galeria-topo__chamada" href="#registros">
              <span>Bora reviver esses momentos comigo?</span>
              <svg
                className="galeria-topo__seta"
                viewBox="589.3 632.3 18.9 21"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M598.788 651.314V634.263M606.248 643.854L598.788 651.314L591.328 643.854"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            {estrelasDoBotao.map((estrela) => (
              <EstrelaPendurada key={estrela.x} {...estrela} />
            ))}
          </div>
          <img
            className="galeria-topo__ilustracao"
            src={galinhaNaLua}
            alt=""
            width="515"
            height="530"
          />
        </section>

        {/* Registros fotográficos */}
        <section id="registros" className="galeria-registros" aria-label="Registros fotográficos">
          {fotosGaleria.map(({ id, ...foto }) => (
            <CartaoFoto key={id} {...foto} />
          ))}
        </section>

        {/* Fechamento */}
        <section className="galeria-fechamento">
          <h2 className="galeria-fechamento__titulo">Gostou?</h2>
          <p className="galeria-fechamento__subtitulo">Temos muitos registros legais por aqui!</p>
          <p className="galeria-fechamento__texto">
            Cada fotografia conta um pouquinho da nossa história, dos momentos compartilhados e das descobertas feitas sob o céu sertanejo.
          </p>
        </section>
      </div>
    </div>
  );
}
