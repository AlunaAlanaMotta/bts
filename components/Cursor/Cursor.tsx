'use client';

import { useEffect, useRef } from 'react';
import styles from './Cursor.module.css';

export default function Cursor() {
  const positionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const el = positionRef.current;
    if (!el) return;

    let ticking = false;
    let lastX = 0;
    let lastY = 0;

    const apply = (): void => {
      ticking = false;
      el.style.transform = `translate3d(${lastX}px, ${lastY}px, 0)`;
    };

    const onMouseMove = (event: MouseEvent): void => {
      lastX = event.clientX;
      lastY = event.clientY;

      if (ticking) return;
      ticking = true;
      requestAnimationFrame(apply);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <div ref={positionRef} className={styles.cursorPosition} aria-hidden="true">
      <div className={styles.cursorDot} />
    </div>
  );
}
