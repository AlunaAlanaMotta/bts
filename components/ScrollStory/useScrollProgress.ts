'use client';

import { RefObject, useEffect, useState } from 'react';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Calcula o progresso (0 a 1) de uma seção alta conforme ela atravessa o viewport,
 * usado para dirigir animações "scroll-linked" via transform/opacity.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const measure = (): void => {
      ticking = false;

      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const next = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;

      setProgress(next);
    };

    const requestMeasure = (): void => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(measure);
    };

    // Mede imediatamente ao montar, garantindo que o estado inicial já reflita
    // a posição real de scroll (evita "salto" quando a cena já está parcialmente visível).
    measure();

    window.addEventListener('scroll', requestMeasure, { passive: true });
    window.addEventListener('resize', requestMeasure);

    return () => {
      window.removeEventListener('scroll', requestMeasure);
      window.removeEventListener('resize', requestMeasure);
    };
  }, [ref]);

  return progress;
}
