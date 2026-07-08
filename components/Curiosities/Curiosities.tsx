'use client';

import { CSSProperties, SVGProps, useState } from 'react';
import styles from './Curiosities.module.css';
import { CuriosityCard, curiosityCards } from './curiositiesData';

type IconProps = SVGProps<SVGSVGElement>;

function IconGlobe(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.7 12h16.6M12 3.5c2.6 2.9 2.6 14.1 0 17M12 3.5c-2.6 2.9-2.6 14.1 0 17" />
    </svg>
  );
}

function IconChart(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 19V13M9.5 19V9M15 19V6M20 19V11" />
      <path d="M3 19h18" />
    </svg>
  );
}

function IconMedal(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="14.5" r="5.5" />
      <path d="M9 4l2 6M15 4l-2 6" />
    </svg>
  );
}

function IconHeart(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 20s-7-4.4-9.7-9C.6 8 1.8 4.5 5 3.6 7.4 2.9 10 4 12 6.5 14 4 16.6 2.9 19 3.6c3.2.9 4.4 4.4 2.7 7.4C19 15.6 12 20 12 20Z" />
    </svg>
  );
}

function IconShield(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6l7-3Z" />
    </svg>
  );
}

function IconDisc(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="2.4" />
    </svg>
  );
}

function IconMic(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="9" y="3" width="6" height="10" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6" />
    </svg>
  );
}

const ICONS = [IconGlobe, IconChart, IconMedal, IconHeart, IconShield, IconDisc, IconMic];

type AccentVars = CSSProperties & { '--accent'?: string };

interface CardProps {
  card: CuriosityCard;
  index: number;
}

function Card({ card, index }: CardProps) {
  const [flipped, setFlipped] = useState(false);
  const Icon = ICONS[index % ICONS.length];
  const accentStyle: AccentVars = { '--accent': card.accent };

  const toggle = (): void => setFlipped((value) => !value);

  return (
    <div className={`${styles.perspective} ${flipped ? styles.flipped : ''}`} style={accentStyle}>
      <button
        type="button"
        className={styles.cardButton}
        onClick={toggle}
        aria-pressed={flipped}
        aria-label={`Ver curiosidade: ${card.keyword}`}
      >
        <div className={styles.flipInner}>
          <div className={styles.front}>
            <Icon className={styles.icon} />
            <span className={styles.number}>{card.number}</span>
            <span className={styles.keyword}>{card.keyword}</span>
          </div>

          <div className={styles.back}>
            <p className={styles.fact}>{card.fact}</p>
          </div>
        </div>
      </button>
    </div>
  );
}

export default function Curiosities() {
  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>Curiosidades</p>
        <h2 className={styles.title}>Sete fatos, uma história</h2>
      </div>

      <div className={styles.grid}>
        {curiosityCards.map((card, index) => (
          <Card key={card.id} card={card} index={index} />
        ))}
      </div>
    </section>
  );
}
