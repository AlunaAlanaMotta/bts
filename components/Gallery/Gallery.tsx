import type { CSSProperties } from 'react';
import styles from './Gallery.module.css';
import { GalleryItem, galleryItems } from './galleryData';

const ASPECT_RATIO: Record<GalleryItem['aspect'], string> = {
  square: '1 / 1',
  portrait: '3 / 4',
  wide: '4 / 3',
  tall: '2 / 3',
};

type PlaceholderVars = CSSProperties & { '--accent'?: string };

function GalleryCard({ item }: { item: GalleryItem }) {
  const placeholderStyle: PlaceholderVars = {
    '--accent': item.accent,
    aspectRatio: ASPECT_RATIO[item.aspect],
  };

  return (
    <div className={styles.item}>
      <div className={styles.placeholder} style={placeholderStyle} />

      {item.tag ? <span className={styles.tag}>{item.tag}</span> : null}

      <div className={styles.captionWrap}>
        <p className={styles.caption}>{item.caption}</p>
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>Galeria</p>
        <h2 className={styles.title}>Momentos do retorno</h2>
      </div>

      <div className={styles.grid}>
        {galleryItems.map((item) => (
          <GalleryCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
