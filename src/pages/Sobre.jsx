
import "./Sobre.css";

import mascoteLendo from "../assets/images/mascoteLendo.svg";
import quixadaSobre from "../assets/images/quixadaSobre.jpg";
import mascoteAluno from "../assets/images/mascoteAluno.svg";

function Sobre() {
  return (
    <main className="sobre-page">

      {/* Apresentação */}
      <section className="sobre-hero">
        <div className="sobre-hero-content">
          <h1>
            Você já conhece a história do  
            <span> Céu Sertanejo?</span>
          </h1>

          <p>
            O Céu Sertanejo é um projeto de extensão da Universidade Federal do Ceará (UFC), 
            no Campus de Quixadá, que busca aproximar a astronomia da comunidade por meio de experiências educativas e interativas. 
          </p>

          <a href="#trajetoria" className="sobre-button">
            Conheça a nossa trajetória
            <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="sobre-hero-image">
          <img
            src={mascoteLendo}
            alt="Mascote do Céu Sertanejo lendo um livro"
          />
        </div>
      </section>

      {/* Trajetória */}
      <section className="sobre-timeline" id="trajetoria">
        <h2>
          Nossa <span>trajetória</span>
        </h2>
        <p className="sobre-section-subtitle">
          Da primeira pergunta ao primeiro encontro
        </p>

        <div className="timeline">
          {timeline.map((item) => (
            <article className="timeline-card" key={item.number}>
              <span className="timeline-number">{item.number}</span>
              <span className="timeline-date">{item.date}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Relação com Quixadá */}
      <section className="sobre-quixada">
        <h2>Relação com Quixadá</h2>

        <div className="quixada-content">
          <div className="quixada-image">
            <img
              src={quixadaSobre}
              alt="Paisagem de Quixadá"
            />
          </div>

          <div className="quixada-cards">
            <article className="quixada-card">
              <h3>Um céu especial</h3>
              <p>
                A relação de Quixadá com a astronomia envolve ciência
                e astroturismo. Suas condições geográficas, o céu do
                Sertão Central e os imponentes monólitos favorecem o
                interesse pela observação dos cosmos.
              </p>
            </article>

            <article className="quixada-card">
              <h3>Ciência e cultura de mãos dadas</h3>
              <p>
                O Céu Sertanejo busca aproximar a astronomia da
                população de Quixadá e do Sertão Central, conectando
                o conhecimento científico às histórias, tradições e
                experiências da comunidade.
              </p>
            </article>

            <article className="quixada-card">
              <h3>Nosso propósito</h3>
              <p>
                Democratizar o acesso à astronomia por meio de
                experiências educativas, interativas e acessíveis,
                promovendo o diálogo entre ciência e cultura local.
              </p>
            </article>

            <article className="quixada-card">
              <h3>Nosso propósito</h3>
              <p>
                A paisagem sertaneja e suas formações monolíticas
                tornam Quixadá um cenário especial para aproximar
                a população da observação do céu.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Equipe */}
      <section className="sobre-equipe">
        <div className="equipe-heading">
          <span className="equipe-label">Nossa equipe</span>
          <h2>Quem faz acontecer?</h2>
          <p>
            Docentes e comunidade discente que conectam a ciência
            do cosmos ao Sertão de Quixadá.
          </p>
        </div>

        <article className="coordenador-card">
          <div className="team-avatar team-avatar-large">
           <img
              src="https://www.quixada.ufc.br/wp-content/uploads/2015/05/Luis-Rodolfo-Rebou%C3%A7as-Coutinho1-225x300.png"
              alt="LR"
           />
          </div>

          <div className="team-info">
            <span className="team-role">COORDENADOR</span>
            <h3>Luis Rodolfo Coutinho</h3>
            <span className="team-subtitle">
              Professor responsável · Doutor em Engenharia Elétrica
            </span>
            <p>
              Docente do Campus da UFC em Quixadá, idealizador do
              projeto e responsável pela disponibilização da
              infraestrutura óptica e pela coordenação geral das ações.
            </p>
          </div>
        </article>

        <div className="colaboradores-grid">
          {team.map((member) => (
            <article className="colaborador-card" key={member.name}>
             <div className="team-avatar">
                <img src={member.image} alt={member.name} />
            </div>

              <div className="team-info">
                <span className="team-role">{member.role}</span>
                <h3>{member.name}</h3>
                <span className="team-subtitle">{member.formation}</span>
              </div>           
              <p>{member.description}</p>
            </article>
          ))}
        </div>

        {/* Corpo discente */}
        <article className="corpo-discente-card">
          <div className="discente-icon">
           <img
             src={mascoteAluno}
             alt="Mascote do Corpo Discente"
                 /> </div>
          <div>
            <h3>Corpo discente</h3>
            <p>
              Estudantes de graduação da UFC Quixadá, que aplicam na
              prática extensionista conceitos de física, computação,
              instrumentação e mídias sociais, desenvolvendo
              competências cidadãs e humanísticas.
            </p>
          </div>
        </article>
      </section>

    </main>
  );
}

const timeline = [
  {
    number: "01",
    date: "A SEMENTE",
    title: "Um telescópio, muitas perguntas",
    description:
      "O interesse pela astronomia ganhou força com o telescópio que pertencia ao pai do professor idealizador do projeto."
  },
  {
    number: "02",
    date: "O LUGAR",
    title: "Um novo olhar para Quixadá",
    description:
      "A menor poluição luminosa, em comparação com Fortaleza, revelou possibilidades para observar o céu."
  },
  {
    number: "03",
    date: "A IDEIA",
    title: "Curiosidade que vira projeto",
    description:
      "Dessa possibilidade nasceu a ideia de desenvolver um projeto de extensão universitária."
  },
  {
    number: "04",
    date: "2024",
    title: "Aprender antes de iniciar",
    description:
      "Nós tivemos um piloto ainda só com um projeto de iniciação acadêmica em 2024, onde a gente foi aprender sobre o telescópio, como montar e posicionar."
  },
  {
    number: "05",
    date: "DEZEMBRO DE 2025",
    title: "A Lua como ponto de encontro",
    description:
      "Um evento experimental reuniu alunos e professores do campus em um cine-debate e na observação da Lua."
  }
];

const team = [
  {
    name: "Diana Patrícia Medina Pereira",
    image: "https://www.quixada.ufc.br/wp-content/uploads/2015/11/Diana-Medina-e1730202955582-240x288.jpeg",
    role: "COLABORADORA",
    formation: "Doutora em Artes Visuais",
    description:
      "Docente do Campus de Quixadá que atua no suporte pedagógico, acompanhamento interdisciplinar e avaliação das atividades."
  },
  {
    name: "Paulo Armando Cavalcante Aguilar",
    image: "https://www.quixada.ufc.br/wp-content/uploads/2016/12/foto-254x300-1-240x283.jpg",
    role: "COLABORADOR",
    formation: "Doutor em Saúde Digital",
    description:
      "Docente do Campus de Quixadá que atua no suporte pedagógico, acompanhamento interdisciplinar e avaliação das atividades."
  }
];



export default Sobre;
