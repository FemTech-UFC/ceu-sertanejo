import React from 'react';
import './Home.css';

export default function Home() {
  return (
    <div className="home-container">
      
      {/* Seção 1: Hero Principal */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tagline">Bem-vindo ao Céu Sertanejo</span>
          <h1 className="hero-title">Conectando tradição, ciência e inovação</h1>
          <p className="hero-description">
            Explore as atividades, a história e os registros fotográficos do nosso projeto desenvolvido na Universidade Federal do Ceará.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Explorar Atividades</button>
          </div>
        </div>
      </section>

      {/* Seção 2: Carrossel / Destaque Secundário (Layout Invertido) */}
      <section className="feature-section reverse">
        <div className="feature-content">
          <span className="carrossel-tagline">Nossa Trajetória</span>
          <h2 className="feature-title">Tradição e Ciência em Movimento</h2>
          <p className="feature-description">
            Valorizamos a rica cultura do sertão unida ao rigor científico e tecnológico, promovendo aprendizado e engajamento para toda a comunidade acadêmica.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Ver Histórico</button>
          </div>
        </div>
        <div className="feature-visual">
          <div className="mockup-box">Espaço para Carrossel / Imagem</div>
        </div>
      </section>

      {/* Seção 3: Grid de Recursos / Pilares (4 itens da referência) */}
      <section className="grid-section">
        <div className="cards-grid">
          <div className="card-item">
            <div className="card-icon">🌌</div>
            <h3 className="card-title">Tradição</h3>
            <p className="card-desc">Resgate e valorização das raízes culturais e saberes populares tradicionais do sertão cearense.</p>
          </div>
          <div className="card-item">
            <div className="card-icon">🔬</div>
            <h3 className="card-title">Ciência</h3>
            <p className="card-desc">Pesquisa científica de ponta desenvolvida no âmbito da Universidade Federal do Ceará.</p>
          </div>
          <div className="card-item">
            <div className="card-icon">💡</div>
            <h3 className="card-title">Inovação</h3>
            <p className="card-desc">Aplicação de novas metodologias e tecnologias para aproximar a ciência da comunidade.</p>
          </div>
          <div className="card-item">
            <div className="card-icon">🤝</div>
            <h3 className="card-title">Extensão</h3>
            <p className="card-desc">Conexão direta entre a academia e a sociedade através de atividades abertas e colaborativas.</p>
          </div>
        </div>
      </section>

      {/* Seção 4: Depoimentos / Relatos (3 itens da referência) */}
      <section className="testimonials-section">
        <div className="testimonials-grid">
          
          <div className="testimonial-card">
            <p className="testimonial-text">
              "Participar do projeto me permitiu enxergar a ciência através das lentes da nossa própria cultura. É uma experiência transformadora."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar"></div>
              <div className="author-info">
                <h4>Ana Beatriz</h4>
                <span>Estudante de Pesquisa - UFC</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <p className="testimonial-text">
              "O Céu Sertanejo faz um trabalho incrível ao traduzir conceitos complexos em algo acessível e fascinante para todas as idades."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar"></div>
              <div className="author-info">
                <h4>Prof. Carlos Silva</h4>
                <span>Coordenador do Projeto</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <p className="testimonial-text">
              "Ver a integração entre as tradições locais e a inovação tecnológica dentro da universidade traz um orgulho imenso para nós."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar"></div>
              <div className="author-info">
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