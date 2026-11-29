import { useEffect, useRef, useState } from 'react';
import seta from '../../assets/atividades/seta-carrossel.png';
import './CarrosselFotos.css';

const DISTANCIA_MINIMA_GESTO = 40; // px arrastados para contar como gesto

// Carrossel de fotos com navegação infinita.
// A trilha tem uma cópia da última foto no início e da primeira no fim: assim a seta
// direita sempre desliza para a esquerda (e a esquerda, para a direita), inclusive ao
// passar da última foto para a primeira. Ao chegar numa cópia, a trilha salta sem
// animação para a foto verdadeira correspondente.
export default function CarrosselFotos({ fotos, rotulo }) {
  const total = fotos.length;
  const [posicao, setPosicao] = useState(1); // 1..total são as fotos verdadeiras
  const [animar, setAnimar] = useState(true);
  const emMovimento = useRef(false);
  const inicioGesto = useRef(null);

  const slides = [fotos[total - 1], ...fotos, fotos[0]];
  const atual = ((posicao - 1 + total) % total) + 1; // número da foto exibida (1..total)

  const mover = (passo) => {
    if (emMovimento.current) return;
    emMovimento.current = true;
    setAnimar(true);
    setPosicao((p) => p + passo);
  };

  const aoTerminarTransicao = (evento) => {
    if (evento.target !== evento.currentTarget) return;
    if (posicao === 0 || posicao === total + 1) {
      setAnimar(false);
      setPosicao(posicao === 0 ? total : 1);
    }
    emMovimento.current = false;
  };

  // Depois do salto sem animação, reativa a transição no quadro seguinte.
  useEffect(() => {
    if (animar) return undefined;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimar(true)));
    return () => cancelAnimationFrame(id);
  }, [animar]);

  // Com animações reduzidas pelo sistema, a transição dura ~0 ms e pode não disparar o evento.
  useEffect(() => {
    if (!emMovimento.current) return undefined;
    const id = setTimeout(() => {
      if (!emMovimento.current) return;
      if (posicao === 0 || posicao === total + 1) {
        setAnimar(false);
        setPosicao(posicao === 0 ? total : 1);
      }
      emMovimento.current = false;
    }, 800);
    return () => clearTimeout(id);
  }, [posicao, total]);

  const aoPressionar = (e) => {
    inicioGesto.current = { x: e.clientX, y: e.clientY };
  };

  const aoSoltar = (e) => {
    if (!inicioGesto.current) return;
    const dx = e.clientX - inicioGesto.current.x;
    const dy = e.clientY - inicioGesto.current.y;
    inicioGesto.current = null;
    if (Math.abs(dx) > DISTANCIA_MINIMA_GESTO && Math.abs(dx) > Math.abs(dy)) {
      mover(dx < 0 ? 1 : -1); // arrastar para a esquerda avança
    }
  };

  const aoTeclar = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); mover(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); mover(-1); }
  };

  return (
    <section
      className="carrossel"
      aria-roledescription="carrossel"
      aria-label={rotulo}
      onKeyDown={aoTeclar}
    >
      <div
        className="carrossel__janela"
        onPointerDown={aoPressionar}
        onPointerUp={aoSoltar}
        onPointerCancel={() => { inicioGesto.current = null; }}
      >
        <div
          className={`carrossel__trilha${animar ? '' : ' carrossel__trilha--sem-animacao'}`}
          style={{ transform: `translateX(${-posicao * 100}%)` }}
          onTransitionEnd={aoTerminarTransicao}
        >
          {slides.map((foto, i) => {
            const copia = i === 0 || i === total + 1;
            return (
              <div
                key={i}
                className="carrossel__slide"
                role={copia ? undefined : 'group'}
                aria-roledescription={copia ? undefined : 'slide'}
                aria-label={copia ? undefined : `Foto ${i} de ${total}`}
                aria-hidden={copia || i !== posicao ? 'true' : undefined}
              >
                <img src={foto.src} alt={copia ? '' : foto.alt} draggable="false" />
              </div>
            );
          })}
        </div>
      </div>

      <button type="button" className="carrossel__seta carrossel__seta--anterior" onClick={() => mover(-1)} aria-label="Foto anterior">
        <img src={seta} alt="" />
      </button>
      <button type="button" className="carrossel__seta carrossel__seta--proxima" onClick={() => mover(1)} aria-label="Próxima foto">
        <img src={seta} alt="" />
      </button>

      <p className="carrossel__status" aria-live="polite">
        Foto {atual} de {total}
      </p>
    </section>
  );
}
