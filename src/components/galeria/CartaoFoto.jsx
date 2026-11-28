import EstrelaPendurada from './EstrelaPendurada';
import './CartaoFoto.css';

// Cartão de foto da Galeria: imagem com moldura colorida, título e descrição curta.
// "posicao" traz as coordenadas do Figma (usadas só na versão desktop) e define a
// proporção da moldura; "enquadramento" ajusta o corte da foto (object-position).
export default function CartaoFoto({
  foto,
  titulo,
  descricao,
  textoAlternativo,
  moldura,
  posicao,
  enquadramento = '50% 50%',
  estrela,
}) {
  return (
    <figure
      className="cartao-foto"
      style={{
        '--x': posicao.x,
        '--y': posicao.y,
        '--w': posicao.w,
        '--h': posicao.h,
        '--legenda': posicao.legenda ?? 16,
        '--espaco-descricao': posicao.descricao ?? 10,
        '--cor-moldura': moldura,
        '--enquadramento': enquadramento,
      }}
    >
      <div className="cartao-foto__moldura">
        <img
          className="cartao-foto__imagem"
          src={foto}
          alt={textoAlternativo}
          loading="lazy"
          decoding="async"
        />
        {estrela && <EstrelaPendurada {...estrela} />}
      </div>
      <figcaption className="cartao-foto__legenda">
        <h2 className="cartao-foto__titulo">{titulo}</h2>
        <p className="cartao-foto__descricao">{descricao}</p>
      </figcaption>
    </figure>
  );
}
