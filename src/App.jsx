import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Importação das páginas existentes na sua estrutura
import Home from './pages/Home';
import Atividades from './pages/Atividades';
import Galeria from './pages/Galeria';
import Curiosidades from './pages/Curiosidades';
import Agendamento from './pages/Agendamento';
import Sobre from './pages/Sobre';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/atividades" element={<Atividades />} />
          <Route path="/galeria" element={<Galeria />} />
          <Route path="/curiosidades" element={<Curiosidades />} />
          <Route path="/agendamento" element={<Agendamento />} />
          <Route path="/sobre" element={<Sobre />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}