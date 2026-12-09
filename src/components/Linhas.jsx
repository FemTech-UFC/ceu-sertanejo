export default function Linhas({ linhas }) {
  return linhas.map((linha, i) => (
    <span key={i}>
      {i > 0 && <br />}
      {linha}
      {i < linhas.length - 1 ? ' ' : ''}
    </span>
  ));
}
