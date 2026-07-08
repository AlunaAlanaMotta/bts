'use client';

import { CSSProperties, useEffect, useRef, useState } from 'react';
import styles from './Awards.module.css';
import type { AwardStat } from './awardsData';

const COUNT_DURATION_MS = 1400;
const STAGGER_MS = 120;

function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = (): void => setReduced(mql.matches);

    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);

  return reduced;
}

interface AwardCardProps {
  award: AwardStat;
  index: number;
}

export default function AwardCard({ award, index }: AwardCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [count, setCount] = useState(0);
  const reducedMotion = useReducedMotion();

  const awardValue = award.value;
  const isCount = award.kind === 'count' && awardValue !== undefined;

  useEffect(() => {
    // com reduced-motion, o valor final já vem pronto via `displayCount`/`effectiveRevealed`
    // abaixo — nada pra observar/animar aqui
    if (reducedMotion) return;

    const el = ref.current;
    if (!el) return;

    let frameId: number | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        setRevealed(true);
        observer.disconnect();

        if (!isCount || awardValue === undefined) return;

        const target = awardValue;
        const start = performance.now();

        const tick = (now: number): void => {
          const elapsed = now - start;
          const t = Math.min(elapsed / COUNT_DURATION_MS, 1);
          setCount(Math.round(target * easeOutExpo(t)));

          if (t < 1) {
            frameId = requestAnimationFrame(tick);
          }
        };

        frameId = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [reducedMotion, isCount, awardValue]);

  const effectiveRevealed = reducedMotion || revealed;
  const displayCount = reducedMotion ? (awardValue ?? 0) : count;

  const style: CSSProperties = effectiveRevealed
    ? { transitionDelay: `${index * STAGGER_MS}ms`, animationDelay: `${index * STAGGER_MS}ms` }
    : {};

  return (
    <div ref={ref} className={`${styles.card} ${effectiveRevealed ? styles.revealed : ''}`} style={style}>
      {isCount ? (
        <>
          <span className={styles.number}>
            {displayCount}
            {award.suffix ?? ''}
          </span>
          <p className={styles.label}>{award.label}</p>
        </>
      ) : (
        <span className={styles.number}>{award.label}</span>
      )}

      {award.sublabel ? <p className={styles.sublabel}>{award.sublabel}</p> : null}
    </div>
  );
}
