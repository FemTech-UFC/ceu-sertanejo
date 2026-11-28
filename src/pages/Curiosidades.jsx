import React, { useState } from 'react';
import './Curiosidades.css';

export default function Curiosidades() {
  const [categoriaAtiva, definirCategoriaAtiva] = useState('todas');

  const curiosidades = [
    {
      id: 1,
      categoria: 'astronomia',
      rotuloCategoria: 'Astronomia',
      titulo: 'Por que o céu do sertão é ideal para observação?',
      descricao: 'A baixa umidade relativa do ar em determinadas épocas do ano e o menor nível de poluição luminosa no interior tornam a visibilidade das estrelas surpreendente.',
      etiqueta: 'Observação'
    },
    {
      id: 2,
      categoria: 'cultura',
      rotuloCategoria: 'Saberes Populares',
      titulo: 'As Três Marias e o Cinturão de Órion',
      descricao: 'Na tradição popular nordestina, o conjunto de estrelas conhecidas na astronomia como o Cinturão de Órion ganha nomes e histórias passadas entre gerações de agricultores.',
      etiqueta: 'Tradição'
    },
    {
      id: 3,
      categoria: 'astronomia',
      rotuloCategoria: 'Astronomia',
      titulo: 'O Fenômeno das Fases da Lua na Agricultura',
      descricao: 'A relação entre o ciclo lunar e o plantio/colheita no sertão: mito ou ciência? Entenda as marés gravitacionais e a sabedoria do homem do campo.',
      etiqueta: 'Ciência & Campo'
    },
    {
      id: 4,
      categoria: 'historia',
      rotuloCategoria: 'História & Mitos',
      titulo: 'A "Estrela D\'Alva" não é uma estrela',
      descricao: 'O brilho intenso ao amanhecer ou entardecer conhecido popularmente no sertão como Estrela D\'Alva é, na verdade, o planeta Vênus refletindo a luz solar.',
      etiqueta: 'Planetas'
    }
  ];

  const curiosidadesFiltradas = categoriaAtiva === 'todas' 
    ? curiosidades 
    : curiosidades.filter(item => item.categoria === categoriaAtiva);

  return (
    <div className="pagina-curiosidades">
      {/* Cabeçalho Destaque */}
      <section className="destaque-curiosidades">
        <div className="curiosidades-conteiner">
          <span className="curiosidades-etiqueta">Curiosidades</span>
          <h1>O céu, a ciência e as histórias do nosso sertão.</h1>
          <p className="curiosidades-descricao-destaque">
            Explore fatos astronômicos, mitos populares, explicações científicas e o encanto do cosmos visto do semiárido.
          </p>
        </div>
      </section>

      <div className="curiosidades-conteiner curiosidades-conteudo">
        {/* Filtros de Categoria */}
        <div className="container-filtros">
          <button 
            className={`botao-filtro ${categoriaAtiva === 'todas' ? 'ativo' : ''}`}
            onClick={() => definirCategoriaAtiva('todas')}
          >
            Todas
          </button>
          <button 
            className={`botao-filtro ${categoriaAtiva === 'astronomia' ? 'ativo' : ''}`}
            onClick={() => definirCategoriaAtiva('astronomia')}
          >
            Astronomia
          </button>
          <button 
            className={`botao-filtro ${categoriaAtiva === 'cultura' ? 'ativo' : ''}`}
            onClick={() => definirCategoriaAtiva('cultura')}
          >
            Saberes Populares
          </button>
          <button 
            className={`botao-filtro ${categoriaAtiva === 'historia' ? 'ativo' : ''}`}
            onClick={() => definirCategoriaAtiva('historia')}
          >
            História & Mitos
          </button>
        </div>

        {/* Grade de Cards de Curiosidades */}
        <section className="grade-curiosidades">
          {curiosidadesFiltradas.map((item) => (
            <article key={item.id} className="cartao-curiosidade">
              <div className="cabecalho-cartao">
                <span className="etiqueta-cartao">{item.etiqueta}</span>
                <span className="categoria-cartao">{item.rotuloCategoria}</span>
              </div>
              <h3>{item.titulo}</h3>
              <p>{item.descricao}</p>
              <button className="botao-saiba-mais">
                Saiba mais <span>→</span>
              </button>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}