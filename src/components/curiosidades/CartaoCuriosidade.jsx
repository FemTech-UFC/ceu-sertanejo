import './CartaoCuriosidade.css';

// Quebra o texto nas mesmas linhas do protótipo (o <br /> some na versão celular, ver CSS).
function Linhas({ linhas }) {
  return linhas.map((linha, i) => (
    <span key={i}>
      {i > 0 && <br />}
      {linha}{i < linhas.length - 1 ? ' ' : ''}
    </span>
  ));
}

// Cartão da página Curiosidades: ilustração acima do cartão, título, divisória e parágrafos.
// As coordenadas (tituloY, y dos parágrafos, ilustração) são do Figma e valem no desktop.
export default function CartaoCuriosidade({ cor, recuo, ilustracao, titulo, tituloY, paragrafos }) {
  return (
    <article
      className="cartao-curiosidade"
      style={{
        '--cor-cartao': cor,
        '--recuo': recuo,
        '--titulo-y': tituloY,
        '--ilustracao-x': ilustracao.x,
        '--ilustracao-y': ilustracao.y,
        '--ilustracao-largura': ilustracao.largura,
      }}
    >
      <img
        className={`cartao-curiosidade__ilustracao${ilustracao.espelhar ? ' cartao-curiosidade__ilustracao--espelhada' : ''}`}
        src={ilustracao.src}
        alt=""
        loading="lazy"
      />
      <h3 className="cartao-curiosidade__titulo">
        <Linhas linhas={titulo} />
      </h3>
      <hr className="cartao-curiosidade__divisoria" />
      {paragrafos.map((paragrafo, i) => (
        <p
          key={i}
          className={`cartao-curiosidade__paragrafo cartao-curiosidade__paragrafo--${paragrafo.tipo}`}
          style={{ '--y': paragrafo.y, '--recuo-extra': paragrafo.recuoExtra ?? 0 }}
        >
          <Linhas linhas={paragrafo.linhas} />
        </p>
      ))}
    </article>
  );
}
