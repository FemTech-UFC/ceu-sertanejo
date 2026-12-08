import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Ao trocar de rota, volta ao topo. Se a URL tiver #ancora (ex.: #contatos), rola até ela.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // espera o React terminar de desenhar a página nova
      const frame = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}