import CartaoCuriosidade from '../components/curiosidades/CartaoCuriosidade';
import { topo, secaoUniverso, secaoSaberes, fechamento } from '../data/curiosidades';
import mascote from '../assets/curiosidades/vetores/galinha-e-planeta.svg';
import telescopio from '../assets/curiosidades/vetores/telescopio.svg';
import envelope from '../assets/curiosidades/icone-envelope.svg';
import './Curiosidades.css';

function SecaoCartoes({ id, chamada, titulo, cartoes }) {
  return (
    <section id={id} className="curiosidades-secao">
      <h2 className="curiosidades-secao__titulo">
        <span className="curiosidades-secao__chamada">{chamada}</span>
        <span className="curiosidades-secao__destaque">{titulo}</span>
      </h2>
      <div className="curiosidades-secao__cartoes">
        {cartoes.map(({ id: chave, ...cartao }) => (
          <CartaoCuriosidade key={chave} {...cartao} />
        ))}
      </div>
    </section>
  );
}

export default function Curiosidades() {
  return (
    <div className="pagina-curiosidades">
      <div className="curiosidades-palco">
        {/* Topo */}
        <section className="curiosidades-topo">
          <div className="curiosidades-topo__texto">
            <h1 className="curiosidades-topo__titulo">
              <span className="curiosidades-topo__saudacao">{topo.saudacao}</span>
              <span className="curiosidades-topo__pergunta">
                {topo.pergunta[0]} <br />
                {topo.pergunta[1]}
              </span>
            </h1>
            <p className="curiosidades-topo__descricao">
              {topo.texto.map((linha, i) => (
                <span key={i}>{i > 0 && <br />}{linha}{i < topo.texto.length - 1 ? ' ' : ''}</span>
              ))}
            </p>
            <a className="curiosidades-botao curiosidades-topo__botao" href="#universo">
              {topo.botao}
            </a>
          </div>
          <img className="curiosidades-topo__mascote" src={mascote} alt="" width="585" height="651" />
        </section>

        <SecaoCartoes id="universo" {...secaoUniverso} />
        <SecaoCartoes id="saberes" {...secaoSaberes} />

        {/* Fechamento */}
        <section className="curiosidades-fechamento">
          <img className="curiosidades-fechamento__telescopio" src={telescopio} alt="" loading="lazy" />
          <div className="curiosidades-fechamento__conteudo">
            <h2 className="curiosidades-fechamento__titulo">
              <span>{fechamento.titulo[0]}</span>
              <span className="curiosidades-fechamento__titulo-destaque">{fechamento.titulo[1]}</span>
            </h2>
            <p className="curiosidades-fechamento__texto">
              {fechamento.texto[0]} <br />
              {fechamento.texto[1]} <br />
              <strong>{fechamento.textoDestaque}</strong>
            </p>
            <a className="curiosidades-botao curiosidades-fechamento__botao" href={`mailto:${fechamento.email}`}>
              {fechamento.botao}
            </a>
            <a className="curiosidades-fechamento__email" href={`mailto:${fechamento.email}`}>
              <img src={envelope} alt="" width="92" height="69" />
              <span>{fechamento.emailExibido}</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
