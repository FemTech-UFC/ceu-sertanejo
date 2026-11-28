import './Home.css';

export default function Inicio() {
  return (
    <div className="container-inicio">
      
      {/* Seção 1: Destaque Principal */}
      <section className="secao-destaque">
        <div className="conteudo-destaque">
          <span className="slogan-destaque">Bem-vindo ao Céu Sertanejo</span>
          <h1 className="titulo-destaque">Conectando tradição, ciência e inovação</h1>
          <p className="home-descricao-destaque">
            Explore as atividades, a história e os registros fotográficos do nosso projeto desenvolvido na Universidade Federal do Ceará.
          </p>
          <div className="botoes-destaque">
            <button className="botao-principal">Explorar Atividades</button>
          </div>
        </div>
      </section>

      {/* Seção 2: Destaque Secundário (Layout Invertido) */}
      <section className="secao-recurso invertido">
        <div className="conteudo-recurso">
          <span className="slogan-carrossel">Nossa Trajetória</span>
          <h2 className="titulo-recurso">Tradição e Ciência em Movimento</h2>
          <p className="descricao-recurso">
            Valorizamos a rica cultura do sertão unida ao rigor científico e tecnológico, promovendo aprendizado e engajamento para toda a comunidade acadêmica.
          </p>
          <div className="botoes-destaque">
            <button className="botao-principal">Ver Histórico</button>
          </div>
        </div>
        <div className="visual-recurso">
          <div className="caixa-maquete">Espaço para Carrossel / Imagem</div>
        </div>
      </section>

      {/* Seção 3: Grade de Recursos / Pilares */}
      <section className="secao-grade">
        <div className="grade-cartoes">
          <div className="item-cartao">
            <div className="icone-cartao">🌌</div>
            <h3 className="titulo-cartao">Tradição</h3>
            <p className="descricao-cartao">Resgate e valorização das raízes culturais e saberes populares tradicionais do sertão cearense.</p>
          </div>
          <div className="item-cartao">
            <div className="icone-cartao">🔬</div>
            <h3 className="titulo-cartao">Ciência</h3>
            <p className="descricao-cartao">Pesquisa científica de ponta desenvolvida no âmbito da Universidade Federal do Ceará.</p>
          </div>
          <div className="item-cartao">
            <div className="icone-cartao">💡</div>
            <h3 className="titulo-cartao">Inovação</h3>
            <p className="descricao-cartao">Aplicação de novas metodologias e tecnologias para aproximar a ciência da comunidade.</p>
          </div>
          <div className="item-cartao">
            <div className="icone-cartao">🤝</div>
            <h3 className="titulo-cartao">Extensão</h3>
            <p className="descricao-cartao">Conexão direta entre a academia e a sociedade através de atividades abertas e colaborativas.</p>
          </div>
        </div>
      </section>

      {/* Seção 4: Depoimentos / Relatos */}
      <section className="secao-depoimentos">
        <div className="grade-depoimentos">
          
          <div className="cartao-depoimento">
            <p className="texto-depoimento">
              "Participar do projeto me permitiu enxergar a ciência através das lentes da nossa própria cultura. É uma experiência transformadora."
            </p>
            <div className="autor-depoimento">
              <div className="avatar-autor"></div>
              <div className="info-autor">
                <h4>Ana Beatriz</h4>
                <span>Estudante de Pesquisa - UFC</span>
              </div>
            </div>
          </div>

          <div className="cartao-depoimento">
            <p className="texto-depoimento">
              "O Céu Sertanejo faz um trabalho incrível ao traduzir conceitos complexos em algo acessível e fascinante para todas as idades."
            </p>
            <div className="autor-depoimento">
              <div className="avatar-autor"></div>
              <div className="info-autor">
                <h4>Prof. Carlos Silva</h4>
                <span>Coordenador do Projeto</span>
              </div>
            </div>
          </div>

          <div className="cartao-depoimento">
            <p className="texto-depoimento">
              "Ver a integração entre as tradições locais e a inovação tecnológica dentro da universidade traz um orgulho imenso para nós."
            </p>
            <div className="autor-depoimento">
              <div className="avatar-autor"></div>
              <div className="info-autor">
                <h4>Mariana Souza</h4>
                <span>Colaboradora de Extensão</span>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}