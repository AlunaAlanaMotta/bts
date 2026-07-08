'use client';

import Image from 'next/image';
import Link from 'next/link';
import { CSSProperties, useEffect, useMemo, useRef, useState } from 'react';
import ArmyMessage from '../ArmyMessage/ArmyMessage';
import Awards from '../Awards/Awards';
import Cursor from '../Cursor/Cursor';
import Curiosities from '../Curiosities/Curiosities';
import Discography from '../Discography/Discography';
import FinalCredits from '../FinalCredits/FinalCredits';
import Gallery from '../Gallery/Gallery';
import Portrait from '../Portrait/Portrait';
import Timeline from '../Timeline/Timeline';
import styles from './ScrollStory.module.css';
import { StoryItem, groupPhoto, storyItems } from './data';
import { useScrollProgress } from './useScrollProgress';

type AccentVars = CSSProperties & { '--accent'?: string };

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

// hash determinístico (sem Math.random, pra não gerar mismatch de hidratação)
function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 43758.5453;
  return x - Math.floor(x);
}

// arredonda antes de virar string no style — números com dezenas de casas decimais
// fazem o navegador reserializar o atributo com menos precisão que o HTML do SSR,
// e o React acusa hydration mismatch (falso positivo) em cada partícula
function round(value: number, decimals = 3): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

const PARTICLE_COUNT = 14;

interface Particle {
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
}

function useParticles(seedBase: number): Particle[] {
  return useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, i) => {
        const seed = seedBase * 97 + i * 13.37;
        return {
          left: round(seededRandom(seed) * 100),
          top: round(seededRandom(seed + 1) * 100),
          size: round(2 + seededRandom(seed + 2) * 3),
          duration: round(10 + seededRandom(seed + 3) * 10),
          delay: round(-seededRandom(seed + 4) * 20),
        };
      }),
    [seedBase],
  );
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

// fases da abertura cinematográfica: 0 nada, 1 título, 2 subtítulo, 3 foto do grupo
type IntroPhase = 0 | 1 | 2 | 3;

const INTRO_TITLE_DELAY_MS = 150;
const INTRO_SUBTITLE_DELAY_MS = 1150;
const INTRO_PHOTO_DELAY_MS = 2050;

interface IntroSceneProps {
  reducedMotion: boolean;
}

function IntroScene({ reducedMotion }: IntroSceneProps) {
  const [phase, setPhase] = useState<IntroPhase>(0);

  useEffect(() => {
    if (reducedMotion) return;

    const timers = [
      window.setTimeout(() => setPhase(1), INTRO_TITLE_DELAY_MS),
      window.setTimeout(() => setPhase(2), INTRO_SUBTITLE_DELAY_MS),
      window.setTimeout(() => setPhase(3), INTRO_PHOTO_DELAY_MS),
    ];

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [reducedMotion]);

  // com reduced-motion, pula direto para o estado final (sem sequência animada)
  const effectivePhase = reducedMotion ? 3 : phase;
  const titleIn = effectivePhase >= 1;
  const subtitleIn = effectivePhase >= 2;
  const photoIn = effectivePhase >= 3;

  return (
    <section className={styles.introSection}>
      <div className={styles.introSticky}>
        <div
          className={styles.introImageWrap}
          style={{
            opacity: photoIn ? 1 : 0,
            transform: photoIn ? 'scale(1)' : 'scale(1.08)',
          }}
        >
          <Image
            src={groupPhoto}
            alt="Os sete integrantes do BTS"
            fill
            sizes="100vw"
            className={styles.introImage}
            priority
          />
          <div className={styles.introScrim} />
        </div>

        <div className={styles.introContent}>
          <h2
            className={styles.introTitle}
            style={{
              opacity: titleIn ? 1 : 0,
              transform: titleIn ? 'scale(1) translateY(0)' : 'scale(0.85) translateY(18px)',
            }}
          >
            BTS
          </h2>

          <p
            className={styles.introSubtitle}
            style={{
              opacity: subtitleIn ? 1 : 0,
              transform: subtitleIn ? 'translateY(0)' : 'translateY(16px)',
            }}
          >
            Conheça a história dos sete artistas que mudaram a música.
          </p>
        </div>
      </div>
    </section>
  );
}

interface SceneProps {
  item: StoryItem;
  index: number;
  total: number;
  isMobile: boolean;
  reducedMotion: boolean;
}

function Scene({ item, index, total, isMobile, reducedMotion }: SceneProps) {
  const ref = useRef<HTMLElement | null>(null);
  const progress = useScrollProgress(ref);

  const growth = reducedMotion ? 1 : mapRange(progress, 0, 0.4, 0, 1);
  const slide = reducedMotion ? 1 : mapRange(progress, 0.35, 0.75, 0, 1);

  const growthScale = lerp(0.55, 1.12, growth);
  const portraitScale = lerp(growthScale, 0.82, slide);

  // o retrato desliza para o lado oposto ao painel de texto
  const slideDirection = item.side === 'left' ? 1 : -1;
  const portraitOffsetVw = isMobile ? 0 : lerp(0, slideDirection * 24, slide);

  // a centralização (-50%, -50%) e o "flutuar" agora vivem no .portraitFloat (CSS);
  // aqui só entram o deslize lateral e a escala ligados ao scroll
  const portraitTransform = isMobile
    ? `scale(${portraitScale})`
    : `translate(${portraitOffsetVw}vw, 0) scale(${portraitScale})`;

  const textOpacity = slide;
  const textTranslateXPercent = isMobile ? 0 : lerp(-6, 0, slide);
  const textTranslateYPx = isMobile ? lerp(16, 0, slide) : 0;

  const textTransform = isMobile
    ? `translateY(${textTranslateYPx}px)`
    : `translateY(-50%) translateX(${textTranslateXPercent}%)`;

  const glowOpacity = growth;

  const beamFadeIn = mapRange(progress, 0.28, 0.42, 0, 1);
  const beamFadeOut = mapRange(progress, 0.66, 0.8, 1, 0);
  const beamOpacity = reducedMotion ? 0 : Math.min(beamFadeIn, beamFadeOut);

  const markerOpacity = reducedMotion
    ? 1
    : Math.min(mapRange(progress, 0, 0.06, 0, 1), mapRange(progress, 0.94, 1, 1, 0));

  const accentStyle: AccentVars = { '--accent': item.accent };
  const indexLabel = String(index + 1).padStart(2, '0');
  const totalLabel = String(total).padStart(2, '0');
  const textSideClass = item.side === 'left' ? styles.textPanelLeft : styles.textPanelRight;
  const particles = useParticles(index);

  return (
    <section ref={ref} className={styles.scene} style={accentStyle}>
      <div className={styles.stickyWrap}>
        <div className={styles.glow} style={{ opacity: glowOpacity }} />
        <div className={`${styles.beam} ${styles.beamLeft}`} style={{ opacity: beamOpacity }} />
        <div className={`${styles.beam} ${styles.beamRight}`} style={{ opacity: beamOpacity }} />

        <div className={styles.particleField} aria-hidden="true">
          {particles.map((particle, i) => (
            <span
              key={i}
              className={styles.particle}
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animationDuration: `${particle.duration}s`,
                animationDelay: `${particle.delay}s`,
              }}
            />
          ))}
        </div>

        <span className={styles.marker} style={{ opacity: markerOpacity }}>
          Membro {indexLabel} / {totalLabel}
        </span>

        <div className={styles.stageInner}>
          <div className={styles.portraitFloat}>
            <Portrait
              accent={item.accent}
              stage={item.stage}
              hangul={item.hangul}
              image={item.image}
              priority={index === 0}
              interactive
              style={{ transform: portraitTransform }}
            />
          </div>

          <div
            className={`${styles.textPanel} ${textSideClass}`}
            style={{ opacity: textOpacity, transform: textTransform }}
          >
            <p className={styles.eyebrow}>{item.role}</p>
            <p className={styles.realName}>{item.real}</p>
            <p className={styles.bio}>{item.bio}</p>
            <ul className={styles.metaRow}>
              <li className={styles.metaItem}>{item.meta[0]}</li>
              <li className={styles.metaItem}>{item.meta[1]}</li>
            </ul>
            <Link href={`/integrantes/${item.slug}`} className={styles.profileLink}>
              Ver perfil completo →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ScrollStory() {
  const isMobile = useMediaQuery('(max-width: 700px)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <div className={styles.root}>
      <Cursor />

      <IntroScene reducedMotion={reducedMotion} />

      {storyItems.map((item, index) => (
        <Scene
          key={item.id}
          item={item}
          index={index}
          total={storyItems.length}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />
      ))}

      <Timeline />

      <Discography />

      <Awards />

      <Gallery />

      <Curiosities />

      <FinalCredits />

      <ArmyMessage />
    </div>
  );
}
