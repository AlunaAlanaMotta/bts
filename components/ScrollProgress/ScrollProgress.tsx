'use client';

import { useEffect, useRef } from 'react';
import styles from './ScrollProgress.module.css';

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let ticking = false;

    const apply = (): void => {
      ticking = false;

      const el = barRef.current;
      if (!el) return;

      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = total > 0 ? Math.min(Math.max(window.scrollY / total, 0), 1) : 0;
      const percent = Math.round(progress * 100);

      el.style.width = `${percent}%`;
      el.setAttribute('aria-valuenow', String(percent));
    };

    const requestApply = (): void => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(apply);
    };

    apply();

    window.addEventListener('scroll', requestApply, { passive: true });
    window.addEventListener('resize', requestApply);

    return () => {
      window.removeEventListener('scroll', requestApply);
      window.removeEventListener('resize', requestApply);
    };
  }, []);

  return (
    <div
      ref={barRef}
      className={styles.bar}
      role="progressbar"
      aria-label="Progresso de leitura da página"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    />
  );
}
