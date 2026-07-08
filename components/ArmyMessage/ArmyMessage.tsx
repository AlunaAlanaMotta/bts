import styles from './ArmyMessage.module.css';

interface OfficialLink {
  label: string;
  href: string;
}

const officialLinks: OfficialLink[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/bts.bighitofficial/' },
  // conferir se o ID do artista ainda é válido antes de publicar
  { label: 'Spotify', href: 'https://open.spotify.com/artist/3Nrfpe0tUJi4K4DXYWgMUX' },
  { label: 'YouTube', href: 'https://www.youtube.com/BANGTANTV' },
  { label: 'Weverse', href: 'https://weverse.io/bts' },
];

export default function ArmyMessage() {
  return (
    <footer className={styles.footer}>
      <h2 className={styles.headline}>Thank you, ARMY.</h2>

      <p className={styles.disclaimer}>
        &quot;This website was created with admiration for BTS and their music.&quot;
      </p>

      <div className={styles.wordmark}>
        <span className={styles.wordmarkLine} aria-hidden="true" />
        <span className={styles.wordmarkDot} aria-hidden="true" />
        <p className={styles.wordmarkText}>BTS</p>
        <span className={styles.wordmarkDot} aria-hidden="true" />
        <span className={styles.wordmarkLine} aria-hidden="true" />
      </div>

      <ul className={styles.links}>
        {officialLinks.map((link) => (
          <li key={link.label}>
            <a className={styles.link} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
