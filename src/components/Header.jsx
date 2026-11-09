import { Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="logo">Céu Sertanejo</div>
      <nav className="nav-links">
        <Link to="/" className="nav-button">Home</Link>
        <Link to="/atividades" className="nav-button">Atividades</Link>
        <Link to="/galeria" className="nav-button">Galeria</Link>
        <Link to="/curiosidades" className="nav-button">Curiosidades</Link>
        <Link to="/agendamento" className="nav-button">Agendamento</Link>
        <Link to="/sobre" className="nav-button">Sobre</Link>
      </nav>
    </header>
  );
}

