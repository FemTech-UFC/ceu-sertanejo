import { useState } from 'react';
import './Atividades.css';

export default function Atividades() {
  const [indiceCarrossel, definirIndiceCarrossel] = useState(0);

  const registrosCarrossel = [
    "Registro 1: Oficinas de astronomia nas escolas públicas.",
    "Registro 2: Noite de observação astronômica com a comunidade.",
    "Registro 3: Coleta e rodas de conversa sobre saberes populares."
  ];

  const proximoSlide = () => {
    definirIndiceCarrossel((indiceAnterior) => 
      indiceAnterior === registrosCarrossel.length - 1 ? 0 : indiceAnterior + 1
    );
  };

  const slideAnterior = () => {
    definirIndiceCarrossel((indiceAnterior) => 
      indiceAnterior === 0 ? registrosCarrossel.length - 1 : indiceAnterior - 1
    );
  };

  return (
    <div className="pagina-atividades">
      
      {/* Topo / Carrossel: Registros do Projeto */}
      <section className="secao-carrossel-topo">
        <div className="atividades-conteiner">
          <div className="carrossel-container">
            <button className="botao-carrossel" onClick={slideAnterior}>&lt;</button>
            <div className="carrossel-slide-conteudo">
              <span className="rotulo-carrossel">Carrossel: Registros do Projeto</span>
              <p>{registrosCarrossel[indiceCarrossel]}</p>
            </div>
            <button className="botao-carrossel" onClick={proximoSlide}>&gt;</button>
          </div>
        </div>
      </section>

      <div className="atividades-conteiner atividades-conteudo">
        
        {/* Bloco 1: Visitação nas Escolas */}
        <section className="bloco-atividade">
          <div className="bloco-midia-placeholder"></div>
          <div className="bloco-texto">
            <h2>Visitação nas Escolas</h2>
            <p>
              Leve o observatório e a ciência para a sala de aula. Realizamos oficinas interativas, palestras e observações do céu adaptadas para estudantes da rede pública.
            </p>
            <button className="botao-acao">Agendar</button>
          </div>
        </section>

        {/* Bloco 2: Cine Debate (Layout Invertido / com Mascote) */}
        <section className="bloco-atividade invertido">
          <div className="bloco-texto-com-mascote">
            <div className="atividades-mascote">
              <div className="avatar-mascote"></div>
              <span>Mascote</span>
            </div>
            <div className="bloco-info">
              <h2>Cine Debate</h2>
              <p>
                Exibições de produções audiovisuais e documentários seguidas de rodas de conversa integrando a astronomia, o cinema e a cultura do sertão.
              </p>
              <button className="botao-acao">Inscrição</button>
            </div>
          </div>
          <div className="bloco-midia-placeholder grande"></div>
        </section>

        {/* Bloco 3: Observação Guiada */}
        <section className="bloco-atividade">
          <div className="bloco-midia-placeholder"></div>
          <div className="bloco-texto">
            <h2>Observação Guiada</h2>
            <p>
              Noites abertas de observação com telescópios para contemplar a Lua, os planetas e as constelações sob o céu do semiárido, conectando ciência e saberes populares.
            </p>
            <div className="acoes-com-calendario">
              <button className="botao-acao">Inscrição</button>
              <span className="nota-calendario">* Sessão Calendário</span>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}