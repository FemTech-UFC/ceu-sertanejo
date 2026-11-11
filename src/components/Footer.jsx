
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Rodape() {
  return (
    <footer className="rodape-container">
      <div className="rodape-conteudo">
        
        {/* Coluna 1: Sobre o Projeto */}
        <div className="rodape-coluna rodape-sobre">
          <h3>Céu Sertanejo</h3>
          <p>Astronomia, cultura e saberes do sertão sob o mesmo céu.</p>
        </div>

        {/* Coluna 2: Contato */}
        <div className="rodape-coluna rodape-contato">
          <h4>Contato</h4>
          <ul>
            <li>
              <span className="icone-contato">✉</span> contato@ceusertanejo.com.br (provisório)
            </li>
            <li>
              <span className="icone-contato">📞</span> (00) 00000-0000 (provisório)
            </li>
            <li>
              <span className="icone-contato">📍</span> Endereço do projeto (provisório)
            </li>
            <li>
              <span className="icone-contato">📸</span> @ceusertanejo (provisório)
            </li>
          </ul>
        </div>

        {/* Coluna 3: Navegação (Dividida em duas colunas internas para alinhamento) */}
        <div className="rodape-coluna rodape-navegacao">
          <h4>Navegação</h4>
          <div className="links-navegacao-grid">
            <ul>
              <li><Link to="/">Início</Link></li>
              <li><Link to="/atividades">Atividades</Link></li>
              <li><Link to="/curiosidades">Curiosidades</Link></li>
              <li><Link to="/agendamento">Agendar visita</Link></li>
            </ul>
            <ul>
              <li><Link to="/sobre">Sobre</Link></li>
              <li><Link to="/galeria">Galeria</Link></li>
              <li><Link to="/saberes">Saberes</Link></li>
              <li><Link to="/professor">Área do professor</Link></li>
            </ul>
          </div>
        </div>

      </div>

      {/* Linha Inferior / Direitos Autorais */}
      <div className="rodape-inferior">
        <p>&copy; 2026 Projeto Céu Sertanejo</p>
      </div>
    </footer>
  );
}