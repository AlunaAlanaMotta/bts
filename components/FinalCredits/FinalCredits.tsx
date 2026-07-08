'use client';

import { CSSProperties, useEffect, useRef, useState } from 'react';
import styles from './FinalCredits.module.css';
import { storyItems } from '../ScrollStory/data';
import { useScrollProgress } from '../ScrollStory/useScrollProgress';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function mapRange(value: number, inMin: number, inMax: number, outMin: number, outMax: number): number {
  const t = clamp((value - inMin) / (inMax - inMin), 0, 1);
  return outMin + t * (outMax - outMin);
}

function lerp(from: number, to: number, t: number): number {
  return from + (to - from) * t;
}

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = (): void => setMatches(mql.matches);

    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, [query]);

  return matches;
}

interface Star {
  left: number;
  top: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
}

// posições fixas, definidas uma única vez — nada de Math.random() no JSX
const STARS: Star[] = [
  { left: 6, top: 12, size: 2, opacity: 0.35, duration: 6.5, delay: -1.2 },
  { left: 18, top: 78, size: 3, opacity: 0.5, duration: 8, delay: -3.4 },
  { left: 31, top: 34, size: 2, opacity: 0.3, duration: 7.2, delay: -0.5 },
  { left: 44, top: 60, size: 2, opacity: 0.45, duration: 9.5, delay: -5 },
  { left: 52, top: 18, size: 3, opacity: 0.55, duration: 6, delay: -2.1 },
  { left: 61, top: 82, size: 2, opacity: 0.25, duration: 10, delay: -4 },
  { left: 69, top: 45, size: 2, opacity: 0.4, duration: 7, delay: -1.8 },
  { left: 77, top: 22, size: 3, opacity: 0.5, duration: 8.6, delay: -6 },
  { left: 84, top: 66, size: 2, opacity: 0.3, duration: 9, delay: -2.9 },
  { left: 12, top: 52, size: 2, opacity: 0.4, duration: 6.8, delay: -3.7 },
  { left: 90, top: 38, size: 2, opacity: 0.35, duration: 11, delay: -0.9 },
  { left: 25, top: 90, size: 2, opacity: 0.5, duration: 7.5, delay: -4.6 },
  { left: 57, top: 8, size: 2, opacity: 0.45, duration: 8.2, delay: -1.5 },
  { left: 38, top: 6, size: 3, opacity: 0.3, duration: 9.8, delay: -5.5 },
  { left: 95, top: 12, size: 2, opacity: 0.4, duration: 6.3, delay: -2.6 },
  { left: 8, top: 68, size: 3, opacity: 0.5, duration: 10.5, delay: -3.1 },
];

const NAMES_PHASE_START = 0.4;
const NAMES_PHASE_END = 0.75;
const NAME_FADE_SPAN = 0.12;

type StarVars = CSSProperties & { '--base-opacity'?: number };

export default function FinalCredits() {
  const ref = useRef<HTMLElement | null>(null);
  const progress = useScrollProgress(ref);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  // fase 1 — BTS aparece
  const btsAppear = reducedMotion ? 0 : mapRange(progress, 0.08, 0.22, 0, 1);
  // fase 2 — BTS encolhe/sobe, tagline aparece
  const btsShrink = reducedMotion ? 0 : mapRange(progress, 0.25, 0.38, 0, 1);
  const taglineIn = reducedMotion ? 0 : mapRange(progress, 0.28, 0.4, 0, 1);
  // início da fase 3 — BTS + tagline desaparecem juntos
  const headerFadeOut = reducedMotion ? 0 : mapRange(progress, 0.4, 0.48, 1, 0);

  const btsOpacity = btsAppear * headerFadeOut;
  const taglineOpacity = taglineIn * headerFadeOut;
  const btsScaleBase = lerp(0.9, 1, btsAppear);
  const btsScale = lerp(btsScaleBase, 0.55, btsShrink);
  const btsTranslateY = lerp(0, -9, btsShrink);

  // fase 3 — nomes em stagger / fase 4 — nomes somem juntos (com blur)
  const nameStep =
    storyItems.length > 1 ? (NAMES_PHASE_END - NAMES_PHASE_START - NAME_FADE_SPAN) / (storyItems.length - 1) : 0;
  const namesFadeOut = reducedMotion ? 0 : mapRange(progress, 0.75, 0.9, 1, 0);

  const names = storyItems.map((item, index) => {
    const start = NAMES_PHASE_START + index * nameStep;
    const nameIn = reducedMotion ? 0 : mapRange(progress, start, start + NAME_FADE_SPAN, 0, 1);

    return {
      item,
      opacity: nameIn * namesFadeOut,
      translateY: lerp(16, 0, nameIn),
      blur: lerp(0, 6, 1 - namesFadeOut),
      revealed: nameIn >= 1,
    };
  });

  // fase 5 — Borahae + wordmark (wordmark levemente atrasado)
  const borahaeOpacity = reducedMotion ? 1 : mapRange(progress, 0.9, 0.97, 0, 1);
  const wordmarkOpacity = reducedMotion ? 1 : mapRange(progress, 0.94, 1, 0, 1);

  return (
    <section ref={ref} className={styles.section}>
      <div className={styles.sticky}>
        <div className={styles.starField} aria-hidden="true">
          {STARS.map((star, index) => {
            const starStyle: StarVars = {
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
              '--base-opacity': star.opacity,
            };

            return <span key={index} className={styles.star} style={starStyle} />;
          })}
        </div>

        <div className={styles.stage}>
          <div className={`${styles.centeredGroup} ${styles.headerGroup}`}>
            <p
              className={styles.bts}
              style={{ opacity: btsOpacity, transform: `scale(${btsScale}) translateY(${btsTranslateY}vh)` }}
            >
              BTS
            </p>
            <p className={styles.tagline} style={{ opacity: taglineOpacity }}>
              Music.&nbsp;&nbsp;Memories.&nbsp;&nbsp;Inspiration.
            </p>
          </div>

          <div className={`${styles.centeredGroup} ${styles.names}`}>
            {names.map(({ item, opacity, translateY, blur, revealed }) => (
              <p
                key={item.id}
                className={styles.name}
                style={{
                  opacity,
                  transform: `translateY(${translateY}px)`,
                  filter: `blur(${blur}px)`,
                  color: revealed ? item.accent : undefined,
                }}
              >
                {item.stage}
              </p>
            ))}
          </div>

          <div className={`${styles.centeredGroup} ${styles.finale}`}>
            <p className={styles.borahae} style={{ opacity: borahaeOpacity }}>
              💜 Borahae
            </p>

            <div className={styles.wordmark} style={{ opacity: wordmarkOpacity }}>
              <span className={styles.wordmarkLine} aria-hidden="true" />
              <span className={styles.wordmarkDot} aria-hidden="true" />
              <p className={styles.wordmarkText}>BTS</p>
              <span className={styles.wordmarkDot} aria-hidden="true" />
              <span className={styles.wordmarkLine} aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
