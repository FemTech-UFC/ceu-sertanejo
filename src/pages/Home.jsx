import Linhas from '../components/Linhas';
import { capa, quemSomos, pilares, identidade, mascote, mapa, chamadaFinal } from '../data/home';
import iconeBrilho from '../assets/home/icone-brilho.svg';
import mascoteAstronauta from '../assets/home/mascote-astronauta.svg';
import pontaBalao from '../assets/home/balao-ponta.svg';
import logoUfc from '../assets/home/logo-ufc.png';
import logoCeu from '../assets/home/logo-ceu-sertanejo-creme.svg';
import logoUfcVirtual from '../assets/home/logo-ufc-virtual.png';
import './Home.css';

export default function Home() {
  return (
    <div className="pagina-home">
      <div className="home-palco">
        {/* Capa */}
        <section className="home-capa">
          {/* Arte de fundo da capa */}
          <div className="home-capa__arte" aria-hidden="true" />
          <h1 className="home-capa__titulo"><Linhas linhas={capa.titulo} /></h1>
          <p className="home-capa__texto"><Linhas linhas={capa.texto} /></p>
          <p className="home-capa__boas-vindas">{capa.boasVindas}</p>
        </section>

        <div className="home-conteudo">
        {/* Quem somos nós */}
        <section className="home-quem-somos">
          <h2 className="home-faixa__titulo">{quemSomos.titulo}</h2>
          <p className="home-quem-somos__texto"><Linhas linhas={quemSomos.texto} /></p>
        </section>

        {/* Três pilares */}
        <section className="home-pilares">
          <h2 className="home-pilares__faixa home-faixa__titulo">{pilares.titulo}</h2>
          <div className="home-pilares__cartoes">
            {pilares.cartoes.map((cartao) => (
              <article key={cartao.titulo.join(' ')} className="home-pilar">
                <h3 className="home-pilar__titulo"><Linhas linhas={cartao.titulo} /></h3>
                <p className="home-pilar__texto"><Linhas linhas={cartao.texto} /></p>
                <span className={`home-pilar__icone home-pilar__icone--${cartao.circulo}`} aria-hidden="true">
                  <img src={cartao.icone} alt="" width="90" height="90" />
                </span>
              </article>
            ))}
          </div>
        </section>

        {/* Identidade e valores */}
        <section className="home-identidade">
          <h2 className="home-identidade__faixa home-faixa__titulo">{identidade.titulo}</h2>
          <div className="home-identidade__colunas">
            {identidade.colunas.map((coluna, i) => (
              <p key={i} className="home-identidade__coluna"><Linhas linhas={coluna} /></p>
            ))}
          </div>
        </section>

        {/* Mascote */}
        <section className="home-mascote">
          <p className="home-mascote__etiqueta">
            <img src={iconeBrilho} alt="" width="17" height="17" />
            {mascote.etiqueta}
          </p>
          <h2 className="home-mascote__titulo">
            <Linhas linhas={mascote.titulo} />
            <span className="home-mascote__titulo-destaque">{mascote.tituloDestaque}</span>
          </h2>
          <p className="home-mascote__texto"><Linhas linhas={mascote.texto} /></p>
          <div className="home-mascote__ilustracao">
            <p className="home-mascote__fala">
              <Linhas linhas={mascote.fala} />
              <img className="home-mascote__fala-ponta" src={pontaBalao} alt="" />
            </p>
            <img className="home-mascote__imagem" src={mascoteAstronauta} alt="Mascote do Céu Sertanejo vestida de astronauta" />
          </div>
          <div className="home-mascote__cartoes">
            {mascote.cartoes.map((cartao) => (
              <article key={cartao.titulo} className="home-mascote-cartao">
                <span className="home-mascote-cartao__icone" aria-hidden="true">
                  <img src={cartao.icone} alt="" />
                </span>
                <h3 className="home-mascote-cartao__titulo">{cartao.titulo}</h3>
                <p className="home-mascote-cartao__texto"><Linhas linhas={cartao.texto} /></p>
              </article>
            ))}
          </div>
        </section>

        {/* Mapa */}
        <section className="home-mapa">
          <h2 className="home-mapa__faixa">{mapa.titulo}</h2>
          <p className="home-mapa__texto"><Linhas linhas={mapa.texto} /></p>
          <iframe
            className="home-mapa__imagem"
            title="Localização da UFC Campus Quixadá no Google Maps"
            src="https://maps.google.com/maps?q=-4.9792321,-39.0565708&z=16&output=embed"
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <a className="home-mapa__link" href="https://maps.app.goo.gl/ZvznrwZNSzHsW7D37" target="_blank" rel="noopener noreferrer">
            Abrir no Google Maps
          </a>
        </section>

        {/* Chamada final, nuvens e instituições */}
        <section className="home-final">
          <p className="home-final__chamada">
            {chamadaFinal.pergunta}
            <br />
            {chamadaFinal.convite}
            <br />
            <span className="home-final__perfil">{chamadaFinal.perfil}</span>
          </p>
          <svg className="home-final__nuvens" viewBox="0 4783 1440 316" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <ellipse cx="1275.82" cy="5021.55" rx="268.041" ry="236.653" fill="var(--color-blue)" />
            <ellipse cx="884.199" cy="5106.79" rx="268.041" ry="236.653" fill="var(--color-blue)" />
            <ellipse cx="863.312" cy="5122.22" rx="268.041" ry="236.653" fill="var(--color-surface)" />
            <ellipse cx="1241.01" cy="5060.52" rx="268.041" ry="236.653" fill="var(--color-surface)" />
            <ellipse cx="550.888" cy="5045.9" rx="268.041" ry="236.653" fill="var(--color-blue)" />
            <ellipse cx="570.034" cy="5073.51" rx="268.041" ry="236.653" fill="var(--color-surface)" />
            <ellipse cx="212.041" cy="5044.05" rx="268.041" ry="236.653" fill="var(--color-blue)" />
            <ellipse cx="239.334" cy="5083.25" rx="268.041" ry="236.653" fill="var(--color-surface)" />
          </svg>
          <ul className="home-final__logos" aria-label="Realização">
            <li className="home-final__logo home-final__logo--ufc"><img src={logoUfc} alt="Universidade Federal do Ceará – Campus Quixadá" /></li>
            <li className="home-final__logo home-final__logo--ceu"><img src={logoCeu} alt="Céu Sertanejo" /></li>
            <li className="home-final__logo home-final__logo--virtual"><img src={logoUfcVirtual} alt="Instituto UFC Virtual" /></li>
          </ul>
        </section>
        </div>
      </div>
    </div>
  );
}
