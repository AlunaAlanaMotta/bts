'use client';

import { CSSProperties, KeyboardEvent, useState } from 'react';
import styles from './Discography.module.css';
import { VinylAlbum, discographyAlbums } from './discographyData';

type AccentVars = CSSProperties & { '--accent'?: string };

interface AlbumCardProps {
  album: VinylAlbum;
}

function AlbumCard({ album }: AlbumCardProps) {
  const [revealed, setRevealed] = useState(false);

  const toggle = (): void => setRevealed((value) => !value);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle();
    }
  };

  const accentStyle: AccentVars = { '--accent': album.accent };
  const stageClassName = revealed ? `${styles.stage} ${styles.revealed}` : styles.stage;

  return (
    <div className={styles.item}>
      <div
        className={stageClassName}
        style={accentStyle}
        role="button"
        tabIndex={0}
        aria-pressed={revealed}
        aria-label={`${album.title}, ${album.year}. Faixa em destaque: ${album.highlightTrack}`}
        onClick={toggle}
        onKeyDown={handleKeyDown}
      >
        <div className={styles.vinylSlide}>
          <div className={styles.vinyl}>
            <div className={styles.vinylLabel}>
              <span className={styles.vinylLabelText}>{album.shortLabel}</span>
            </div>
          </div>
        </div>

        <div className={styles.sleeve}>
          <p className={styles.sleeveTitle}>{album.title}</p>
          <p className={styles.sleeveYear}>{album.year}</p>
        </div>
      </div>

      <div className={styles.caption}>
        <p className={styles.captionTitle}>{album.title}</p>
        <p className={styles.captionYear}>{album.year}</p>
        <p className={styles.trackReveal}>Destaque: {album.highlightTrack}</p>
      </div>
    </div>
  );
}

export default function Discography() {
  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>Discografia</p>
        <h2 className={styles.title}>Uma trilha em vinil</h2>
      </div>

      <div className={styles.grid}>
        {discographyAlbums.map((album) => (
          <AlbumCard key={album.id} album={album} />
        ))}
      </div>
    </section>
  );
}
