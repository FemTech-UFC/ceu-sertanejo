import estrela from '../../assets/galeria/vetores/Estrela.svg';
import './EstrelaPendurada.css';

// Estrela decorativa pendurada por um fio, como no protótipo da Galeria.
// Fica presa à borda inferior do elemento pai (que precisa de position: relative).
// Medidas em pixels do quadro de 1440px do Figma; escaladas por --u (definido na página).
//   x: posição horizontal do fio em relação à borda esquerda do pai
//   comprimento: comprimento do fio
//   tamanho: largura visível da estrela
//   espessura: espessura do fio
export default function EstrelaPendurada({ x, comprimento, tamanho, espessura = 1.3 }) {
  return (
    <span
      className="estrela-pendurada"
      aria-hidden="true"
      style={{
        '--x': x,
        '--comprimento': comprimento,
        '--tamanho': tamanho,
        '--espessura': espessura,
      }}
    >
      <span className="estrela-pendurada__fio" />
      <img className="estrela-pendurada__estrela" src={estrela} alt="" />
    </span>
  );
}
