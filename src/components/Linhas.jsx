// Mostra um texto nas mesmas linhas do protótipo do Figma: cada item do array vira
// uma linha, separada por <br />. Em telas pequenas, a página pode esconder os <br />
// com CSS para o texto fluir normalmente (as linhas são unidas por espaço).
export default function Linhas({ linhas }) {
  return linhas.map((linha, i) => (
    <span key={i}>
      {i > 0 && <br />}
      {linha}
      {i < linhas.length - 1 ? ' ' : ''}
    </span>
  ));
}
