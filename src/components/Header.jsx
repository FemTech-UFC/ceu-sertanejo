import { useState, useEffect } from 'react';
import { Link, useLocation, useMatch, useNavigate } from 'react-router-dom';
import './Header.css';
import logo from "../assets/images/logo.svg";

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const emAtividades = Boolean(useMatch('/atividades'));

  const fecharMenu = () => {
    setMenuAberto(false);
  };

  useEffect(() => {
    if (location.pathname === '/' && location.hash === '#contatos') {
      document.getElementById('contatos')?.scrollIntoView({
        behavior: 'smooth'
      });
      fecharMenu();
    }
  }, [location]);

  const irParaContatos = (e) => {
    e.preventDefault();
    fecharMenu();

    if (location.pathname === '/') {
      document.getElementById('contatos')?.scrollIntoView({
        behavior: 'smooth'
      });
    } else {
      navigate('/#contatos');
    }
  };

  return (
    <header className={emAtividades ? 'header header--atividades' : 'header'}>
      <Link to="/" className="logo" onClick={fecharMenu}>
        <img src={logo} alt="Céu Sertanejo" />
      </Link>

      <button
        className={`menu-toggle ${menuAberto ? 'active' : ''}`}
        onClick={() => setMenuAberto(!menuAberto)}
        aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={menuAberto}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={`nav-links ${menuAberto ? 'open' : ''}`}>
        <Link to="/" className="nav-button" onClick={fecharMenu}>Home</Link>
        <Link
          to="/atividades"
          className="nav-button"
          aria-current={emAtividades ? 'page' : undefined}
          onClick={fecharMenu}
        >
          Atividades
        </Link>
        <Link to="/galeria" className="nav-button" onClick={fecharMenu}>Galeria</Link>
        <Link to="/curiosidades" className="nav-button" onClick={fecharMenu}>Curiosidades</Link>
        <Link to="/agendamento" className="nav-button" onClick={fecharMenu}>Agendamento</Link>
        <Link to="/sobre" className="nav-button" onClick={fecharMenu}>Sobre</Link>

        <a href="/#contatos" className="nav-button" onClick={irParaContatos}>
          Contatos
        </a>
      </nav>
    </header>
  );
}
