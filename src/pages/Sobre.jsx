
import './Sobre.css';

export default function Sobre() {
  const equipe = [
    {
      nome: 'Nome do(a) professor(a) responsável',
      cargo: 'Coordenação (provisório)',
    },
    {
      nome: 'Nome do(a) integrante',
      cargo: 'Monitoria de observação (provisório)',
    },
    {
      nome: 'Nome do(a) integrante',
      cargo: 'Pesquisa de saberes populares (provisório)',
    },
  ];

  const marcos = [
    {
      ano: 'Ano',
      descricao: 'Fundação do projeto (provisório).',
    },
    {
      ano: 'Ano',
      descricao: 'Primeira noite de observação aberta à comunidade (provisório).',
    },
    {
      ano: 'Ano',
      descricao: 'Início da coleta de saberes populares (provisório).',
    },
    {
      ano: 'Ano',
      descricao: 'Lançamento do site do projeto.',
    },
  ];

  return (
    <div className="pagina-sobre">
      {/* Cabeçalho Destaque */}
      <section className="destaque-sobre">
        <div className="sobre-conteiner">
          <span className="sobre-etiqueta">Sobre</span>
          <h1>Um projeto que olha para cima sem esquecer o chão.</h1>
          <p className="sobre-descricao-destaque">
            Conheça como tudo começou, quem faz o Céu Sertanejo acontecer e os momentos que marcaram nossa trajetória.
          </p>
        </div>
      </section>

      <div className="sobre-conteiner">
        {/* História */}
        <section className="secao-sobre secao-historia">
          <h2>História</h2>
          <div className="conteudo-secao">
            <p>
              Texto provisório: conte aqui como o projeto surgiu — quem teve a ideia, em que escola ou comunidade, e qual necessidade motivou sua criação.
            </p>
            <p>
              Texto provisório: descreva o propósito do Céu Sertanejo — divulgar a astronomia, valorizar a cultura sertaneja e aproximar ciência e saberes populares.
            </p>
          </div>
        </section>

        {/* Principais Figuras / Equipe */}
        <section className="secao-sobre secao-equipe">
          <h2>Principais figuras</h2>
          <div className="grade-equipe">
            {equipe.map((membro, indice) => (
              <div key={indice} className="cartao-membro">
                <div className="avatar-provisorio" />
                <h3>{membro.nome}</h3>
                <p>{membro.cargo}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Linha do Tempo / Marcos */}
        <section className="secao-sobre secao-marcos">
          <h2>Marcos do projeto</h2>
          <ol className="linha-do-tempo">
            {marcos.map((marco, indice) => (
              <li key={indice} className="item-linha-do-tempo">
                <span className="ponto-linha-do-tempo" />
                <div className="conteudo-linha-do-tempo">
                  <span className="ano-linha-do-tempo">{marco.ano}</span>
                  <p>{marco.descricao}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}