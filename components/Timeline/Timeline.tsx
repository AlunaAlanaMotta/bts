'use client';

import { CSSProperties, Ref, RefObject, useEffect, useRef, useState } from 'react';
import styles from './Timeline.module.css';
import { TimelineMarker, timelineMarkers } from './timelineData';
import { useScrollProgress } from '../ScrollStory/useScrollProgress';

const CARD_GAP = 40;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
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

function useInViewOnce<T extends HTMLElement>(ref: RefObject<T | null>, skip: boolean): boolean {
  const [inView, setInView] = useState(skip);

  useEffect(() => {
    if (skip) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, skip]);

  return inView;
}

type AccentVars = CSSProperties & { '--accent'?: string };

interface TimelineCardProps {
  marker: TimelineMarker;
  focus: number; // 0 (fora de foco) a 1 (centralizado na viewport)
  cardRef?: Ref<HTMLElement>;
}

function TimelineCard({ marker, focus, cardRef }: TimelineCardProps) {
  const scale = lerp(0.85, 1, focus);
  const opacity = lerp(0.4, 1, focus);
  const accentStyle: AccentVars = { '--accent': marker.accent };

  return (
    <article
      ref={cardRef}
      className={styles.card}
      style={{ ...accentStyle, transform: `scale(${scale})`, opacity }}
      data-cursor-hover
    >
      <span className={styles.cardYear}>{marker.year}</span>
      <h3 className={styles.cardTitle}>{marker.title}</h3>
      <p className={styles.cardDescription}>{marker.description}</p>
    </article>
  );
}

interface MobileCardProps {
  marker: TimelineMarker;
  reducedMotion: boolean;
}

function MobileTimelineCard({ marker, reducedMotion }: MobileCardProps) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInViewOnce(ref, reducedMotion);
  const accentStyle: AccentVars = { '--accent': marker.accent };

  return (
    <article
      ref={ref}
      className={styles.mobileCard}
      style={{
        ...accentStyle,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(28px)',
      }}
    >
      <span className={styles.cardYear}>{marker.year}</span>
      <h3 className={styles.cardTitle}>{marker.title}</h3>
      <p className={styles.cardDescription}>{marker.description}</p>
    </article>
  );
}

function TimelineMobile({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section className={styles.mobileSection}>
      <ol className={styles.mobileList}>
        {timelineMarkers.map((marker) => (
          <li key={marker.id}>
            <MobileTimelineCard marker={marker} reducedMotion={reducedMotion} />
          </li>
        ))}
      </ol>
    </section>
  );
}

function TimelineDesktop({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstCardRef = useRef<HTMLElement | null>(null);

  const progress = useScrollProgress(sectionRef);

  const [viewportWidth, setViewportWidth] = useState(0);
  const [cardWidth, setCardWidth] = useState(0);
  const [trackWidth, setTrackWidth] = useState(0);

  useEffect(() => {
    const updateViewport = (): void => setViewportWidth(window.innerWidth);
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  useEffect(() => {
    const cardEl = firstCardRef.current;
    if (!cardEl) return;

    const measure = (): void => setCardWidth(cardEl.getBoundingClientRect().width);
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(cardEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl) return;

    const measure = (): void => setTrackWidth(trackEl.getBoundingClientRect().width);
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(trackEl);
    return () => observer.disconnect();
  }, []);

  // espaço nas bordas da trilha para que o primeiro/último card também alcancem o centro
  const sidePadding = Math.max(viewportWidth / 2 - cardWidth / 2, 0);
  const maxTranslate = Math.max(trackWidth - viewportWidth, 0);
  const trackTranslateX = -progress * maxTranslate;

  const cardStep = cardWidth + CARD_GAP;
  const focusRange = cardWidth > 0 ? cardWidth * 0.9 : 1;

  const focuses = timelineMarkers.map((_, index) => {
    if (reducedMotion) return 1;

    const cardCenterInTrack = sidePadding + index * cardStep + cardWidth / 2;
    const cardCenterInViewport = cardCenterInTrack + trackTranslateX;
    const distance = Math.abs(cardCenterInViewport - viewportWidth / 2);
    return 1 - clamp(distance / focusRange, 0, 1);
  });

  const activeIndex = focuses.reduce(
    (bestIndex, value, index) => (value > focuses[bestIndex] ? index : bestIndex),
    0,
  );

  const visitedAccents = timelineMarkers.slice(0, activeIndex + 1).map((marker) => marker.accent);
  const railGradient = `linear-gradient(90deg, ${visitedAccents.join(', ')})`;

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.sticky}>
        <div className={styles.stage}>
          <div className={styles.rail}>
            <div
              className={styles.railFill}
              style={{ transform: `scaleX(${progress})`, background: railGradient }}
            />
            {timelineMarkers.map((marker, index) => (
              <span
                key={marker.id}
                className={styles.railDot}
                style={{
                  left: `${(index / (timelineMarkers.length - 1)) * 100}%`,
                  background: index <= activeIndex ? marker.accent : 'var(--muted)',
                  opacity: index <= activeIndex ? 1 : 0.4,
                }}
              />
            ))}
          </div>

          <div
            ref={trackRef}
            className={styles.track}
            style={{
              transform: `translateX(${trackTranslateX}px)`,
              paddingLeft: sidePadding,
              paddingRight: sidePadding,
            }}
          >
            {timelineMarkers.map((marker, index) => (
              <TimelineCard
                key={marker.id}
                marker={marker}
                focus={focuses[index]}
                cardRef={index === 0 ? firstCardRef : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Timeline() {
  const isMobile = useMediaQuery('(max-width: 700px)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  if (isMobile) {
    return <TimelineMobile reducedMotion={reducedMotion} />;
  }

  return <TimelineDesktop reducedMotion={reducedMotion} />;
}
