
import { useState, useEffect } from "react";
import "./Agendamento.css";

import saturno from "../assets/agendamento/vetores/saturno.svg";
import estrela from "../assets/agendamento/vetores/estrela-quatro-pontas.svg";
import pontinhoDeLuz from "../assets/agendamento/vetores/pontinho-de-luz.svg";

// Estrelas e pontinhos de luz decorativos em volta de Saturno.
// Posições e larguras em % da área do planeta, para acompanhar o tamanho dele.
const decoracaoCeu = [
  { src: estrela, x: -6, y: 10, largura: 6 },
  { src: estrela, x: -4, y: 66, largura: 4.5 },
  { src: estrela, x: 10, y: 0, largura: 3.5 },
  { src: estrela, x: 88, y: 80, largura: 5 },
  { src: estrela, x: 98, y: 14, largura: 3.5 },
  { src: estrela, x: 46, y: 90, largura: 3.2 },
  { src: pontinhoDeLuz, x: 2, y: 30, largura: 4.5 },
  { src: pontinhoDeLuz, x: -8, y: 46, largura: 3.6 },
  { src: pontinhoDeLuz, x: 22, y: 80, largura: 4.2 },
  { src: pontinhoDeLuz, x: 64, y: -4, largura: 4 },
  { src: pontinhoDeLuz, x: 94, y: 60, largura: 4.5 },
  { src: pontinhoDeLuz, x: 6, y: 92, largura: 3.6 },
  { src: pontinhoDeLuz, x: 76, y: 98, largura: 4 },
  { src: pontinhoDeLuz, x: 102, y: 40, largura: 3.4 },
];
import mascote from "../assets/images/mascoteAgendamento.svg";

import { ClipboardList, MessageCircle, Sparkles, ArrowRight,CheckCircle2,} from "lucide-react";

export default function Agendamento() {
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState(false);

  // Esconde a mensagem após 5 segundos
  useEffect(() => {
    if (!enviado) return;

    const timer = setTimeout(() => {
      setEnviado(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [enviado]);

  // Envio do formulário
const handleSubmit = async (e) => {
  e.preventDefault();

  const formulario = e.currentTarget;

  setEnviando(true);
  setErro(false);

  try {
    const resposta = await fetch(
      "https://formspree.io/f/mgakbgzz",
      {
        method: "POST",
        body: new FormData(formulario),
        headers: {
          Accept: "application/json",
        },
      }
    );

    if (resposta.ok) {
      setEnviado(true);
      formulario.reset();
    } else {
  console.log("Erro no envio:", resposta.status);
  setErro(true);
}
  } catch (error) {
  console.log("Erro de conexão:", error);
  setErro(true);
} finally {
    setEnviando(false);
  }
};

  return (
    <div className="agendamento-page">

      {/* Card de sucesso */}
      {enviado && (
        <div className="success-card" role="alert">
          <CheckCircle2 size={32} />

          <div>
            <h3>Enviado com sucesso!</h3>
            <p>
              Sua solicitação foi enviada. Em breve,
              entraremos em contato!
            </p>
          </div>
        </div>
      )}

      {erro && (
  <div className="error-card" role="alert">
    <div>
      <h3>Não foi possível enviar!</h3>
      <p>
        Ocorreu um problema ao enviar sua solicitação.
        Tente novamente em alguns instantes.
      </p>
    </div>
  </div> )}

      {/* Apresentação */}
      <section className="agendamento-hero">

        <div className="hero-text">
          <span className="hero-tag">
            ✦ Vem ver a gente!
          </span>

          <h1>
            Agende sua visita ao
            <span> Céu Sertanejo</span>
          </h1>

          <p>
            Venha explorar o universo, conhecer os astros e descobrir os encantos do céu do Sertão Central
            por meio de cine-debates e experiências de observação astronômica.
          </p>
        </div>

        <div className="hero-planet">
          <img className="hero-planet__planeta" src={saturno} alt="Ilustração do planeta Saturno" />
          <span className="hero-planet__decoracao" aria-hidden="true">
            {decoracaoCeu.map((item, i) => (
              <img
                key={i}
                src={item.src}
                alt=""
                style={{ left: `${item.x}%`, top: `${item.y}%`, width: `${item.largura}%` }}
              />
            ))}
          </span>
        </div>

      </section>

      {/* Como funciona */}
      <section className="como-funciona">

        <h2>Como funciona?</h2>

        <div className="steps-container">

          <article className="step-card">
            <div className="step-icon">
              <ClipboardList size={22} />
            </div>

            <small>01</small>
            <h3>Preencha o formulário</h3>

            <p>
              Fale um pouco sobre sua escola e os
              participantes da visita!
            </p>
          </article>

          <article className="step-card featured">
            <div className="step-icon">
              <MessageCircle size={22} />
            </div>

            <small>02</small>
            <h3>Aguarde nosso contato</h3>

            <p>
              Iremos entrar em contato com você para
              confirmar o agendamento.
            </p>
          </article>

          <article className="step-card">
            <div className="step-icon">
              <Sparkles size={22} />
            </div>

            <small>03</small>
            <h3>Aproveite a experiência</h3>

            <p>
              Prepare o grupo para aprender,
              perguntar e olhar para o céu.
            </p>
          </article>

        </div>
      </section>

      {/* Formulário de agendamento */}
      <section className="form-section">

        <div className="form-intro">

          <h2>
            Solicite o
            <span> agendamento</span>
          </h2>

          <p>
            Conte um pouquinho sobre sua turma e sobre
            a experiência que vocês desejam ter com o projeto!
          </p>

          <p className="form-notice">
            O asterisco (*) sinaliza campos obrigatórios.
          </p>

          <div className="mascote-container">
            <img
              src={mascote}
              alt="Mascote do Céu Sertanejo observando o céu com um telescópio"
            />
          </div>

        </div>

        <form
          className="agendamento-form"
          onSubmit={handleSubmit}
        >
          <input
            type="hidden"
            name="subject"
            value="Nova solicitação de agendamento | Céu Sertanejo"
          />

          <label>
            Nome da escola ou instituição *
            <input
              type="text"
              name="instituicao"
              placeholder="Ex.: Escola municipal..."
              required
            />
          </label>

          <label>
            Nome do responsável *
            <input
              type="text"
              name="responsavel"
              placeholder="Quem irá acompanhar a turma?"
              required
            />
          </label>

          <label>
            E-mail *
            <input
              type="email"
              name="email"
              placeholder="Ex.: seunome@gmail.com"
              required
            />
          </label>

          <label>
            Telefone *
            <input
              type="tel"
              name="telefone"
              placeholder="Ex.: (00) 0 0000 0000"
              required
            />
          </label>

          <div className="form-row">

            <label>
              Turma
              <input
                type="text"
                name="turma"
                placeholder="Ex.: Turma de sexto ano"
              />
            </label>

            <label>
              Quantidade de alunos *
              <input
                type="number"
                name="quantidade"
                min="1"
                placeholder="Ex.: 30"
                required
              />
            </label>

          </div>

          <div className="form-row">

            <label>
              Data *
              <input
                type="date"
                name="data"
                required
              />
            </label>

            <label>
              Horário ideal *
              <select
                name="horario"
                required
                defaultValue=""
              >
                <option value="" disabled>
                  Selecione um período
                </option>

                <option value="manha">Manhã</option>
                <option value="tarde">Tarde</option>
              </select>
            </label>

          </div>

          <label>
            Observações (opcional)
            <textarea
              name="observacoes"
              placeholder="Conte sobre interesses da turma, necessidades de acessibilidade ou outras informações importantes."
              rows="3"
            />
          </label>

          <button type="submit" disabled={enviando}>
              {enviando ? "Enviando..." : "Enviar solicitação"}
              {!enviando && <ArrowRight size={17} />}
          </button>

        </form>

      </section>

    </div>
  );
}
