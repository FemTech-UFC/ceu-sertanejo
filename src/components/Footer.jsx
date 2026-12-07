import { Link, useMatch } from 'react-router-dom';
import logo from '../assets/compartilhados/vetores/logo-ceu-sertanejo.svg';
import iconeInstagram from '../assets/compartilhados/vetores/instagram.svg';
import galinha from '../assets/compartilhados/vetores/galinha-luneta-rodape.svg';
import { linksNavegacao, contato, instagram } from '../data/rodape';
import './Footer.css';

// Rodapé compartilhado por todas as páginas (renderizado em src/App.jsx).
// Referência: docs/referencias/rodape-figma.svg (quadro de 1440 × 456 px).

// O React Router mantém a rolagem ao trocar de página; como o rodapé fica no fim,
// os links dele levam a nova página ao topo.
const voltarAoTopo = () => window.scrollTo(0, 0);
export default function Footer() {
  const emAtividades = Boolean(useMatch('/atividades'));
  const emailAtividades = 'ceusertanejo.ufcquixada@gmail.com';

  return (
    <footer className={emAtividades ? 'rodape rodape--atividades' : 'rodape'}>
      <div className="rodape__conteudo">
        {/* Coluna 1: marca e instituição */}
        <div className="rodape__coluna rodape__marca">
          <Link to="/" className="rodape__logo-link" aria-label="Céu Sertanejo: página inicial" onClick={voltarAoTopo}>
            <img className="rodape__logo" src={logo} alt="Céu Sertanejo" width="170" height="57" />
          </Link>
          <p className="rodape__frase">
            Conectando tradição, ciência e educação através da astronomia.
          </p>
          <p className="rodape__instituicao">
            <strong>Universidade Federal do Ceará (UFC)</strong>
            <span>Campus Quixadá</span>
          </p>
        </div>

        {/* Coluna 2: navegação */}
        <nav className="rodape__coluna rodape__navegacao" aria-label="Navegação do rodapé">
          <h2 className="rodape__titulo">Navegação</h2>
          <ul className="rodape__lista-links">
            {linksNavegacao.map(({ rotulo, para }) => (
              <li key={para}>
                <Link to={para} className="rodape__link" onClick={voltarAoTopo}>{rotulo}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Coluna 3: contato */}
        <div id="contatos" className="rodape__coluna rodape__contato">
          <h2 className="rodape__titulo">Entre em Contato</h2>
          <ul className="rodape__lista-contato">
            <li className="rodape__contato-item rodape__contato-item--email">
              <svg className="rodape__icone rodape__icone--email" viewBox="799 142 19 19" aria-hidden="true" focusable="false">
                <path
                  d="M815.889 145.167H801.111C800.831 145.167 800.563 145.278 800.365 145.476C800.167 145.674 800.056 145.942 800.056 146.222V156.778C800.056 157.058 800.167 157.326 800.365 157.524C800.563 157.722 800.831 157.833 801.111 157.833H815.889C816.169 157.833 816.437 157.722 816.635 157.524C816.833 157.326 816.945 157.058 816.945 156.778V146.222C816.945 145.942 816.833 145.674 816.635 145.476C816.437 145.278 816.169 145.167 815.889 145.167ZM815.076 156.778H801.987L805.682 152.957L804.922 152.223L801.111 156.166V147.025L807.671 153.553C807.869 153.75 808.137 153.86 808.416 153.86C808.695 153.86 808.962 153.75 809.16 153.553L815.889 146.861V156.097L812.005 152.213L811.26 152.957L815.076 156.778ZM801.803 146.222H815.034L808.416 152.804L801.803 146.222Z"
                  fill="currentColor"
                />
              </svg>
              <span className="visualmente-oculto">E-mail: </span>
              {emAtividades ? (
                <a href={`mailto:${emailAtividades}`}>{emailAtividades}</a>
              ) : (
                <span>{contato.email}</span>
              )}
            </li>
            <li className="rodape__contato-item rodape__contato-item--endereco">
              <svg className="rodape__icone rodape__icone--endereco" viewBox="799 186.5 19 18" fill="none" aria-hidden="true" focusable="false">
                <path
                  opacity="0.2"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  fill="currentColor"
                  d="M802.721 193.149C802.721 196.339 806.505 203.567 808.5 203.567C810.495 203.567 814.279 196.339 814.279 193.149C814.279 191.616 813.67 190.146 812.587 189.062C811.503 187.978 810.033 187.369 808.5 187.369C806.967 187.369 805.497 187.978 804.414 189.062C803.33 190.146 802.721 191.616 802.721 193.149ZM808.5 195.468C808.144 195.468 807.79 195.398 807.461 195.261C807.132 195.125 806.832 194.925 806.58 194.673C806.328 194.421 806.128 194.121 805.991 193.792C805.855 193.462 805.785 193.109 805.785 192.753C805.785 192.396 805.855 192.043 805.991 191.714C806.128 191.384 806.328 191.085 806.58 190.833C806.832 190.58 807.132 190.38 807.461 190.244C807.79 190.108 808.144 190.037 808.5 190.037C809.22 190.037 809.911 190.323 810.42 190.833C810.929 191.342 811.216 192.033 811.216 192.753C811.216 193.473 810.929 194.164 810.42 194.673C809.911 195.182 809.22 195.468 808.5 195.468Z"
                />
                <path
                  d="M810.511 202.126C809.672 203.155 809.252 203.67 808.5 203.67C807.748 203.67 807.328 203.147 806.489 202.118C804.747 199.981 802.507 196.592 802.507 193.354C802.507 191.765 803.138 190.241 804.262 189.117C805.386 187.993 806.911 187.362 808.5 187.362C810.089 187.362 811.614 187.993 812.738 189.117C813.862 190.241 814.493 191.765 814.493 193.354C814.493 196.616 812.252 199.989 810.511 202.126Z"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M808.5 195.951C806.93 195.951 805.658 194.679 805.658 193.109C805.658 191.54 806.93 190.267 808.5 190.267C810.07 190.267 811.342 191.54 811.342 193.109C811.342 194.679 810.07 195.951 808.5 195.951Z"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="visualmente-oculto">Endereço: </span>
              <span>
                {contato.endereco[0]}
                <br />
                {contato.endereco[1]}
              </span>
            </li>
          </ul>
        </div>

        {/* Coluna 4: Instagram */}
        <div className="rodape__coluna rodape__social">
          <h2 className="rodape__titulo">
            Siga o <span className="rodape__destaque">Céu Sertanejo</span>
          </h2>
          <p className="rodape__chamada">
            Acompanhe as novidades
            <br />
            e as próximas atividades no nosso Instagram!
          </p>
          <a
            className="rodape__instagram"
            href={instagram.endereco}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="rodape__instagram-icone" aria-hidden="true">
              <img src={iconeInstagram} alt="" width="30" height="30" />
            </span>
            <span>
              {instagram.usuario}
              <span className="visualmente-oculto"> no Instagram (abre em nova aba)</span>
            </span>
          </a>
        </div>

        {/* Linha divisória, mascote e faixa inferior */}
        <div className="rodape__base">
          <img className="rodape__galinha" src={galinha} alt="" width="143" height="92" />
          <p className="rodape__assinatura">Céu Sertanejo - Desvendando o cosmos e a cultura de Quixadá</p>
          <p className="rodape__extensao">
            Projeto de extensão da
            <br />
            Universidade Federal do Ceará.
          </p>
        </div>
      </div>
    </footer>
  );
}
