import Image from 'next/image';
import type { CSSProperties } from 'react';
import styles from './Portrait.module.css';

type AccentVars = CSSProperties & { '--accent'?: string };

export interface PortraitProps {
  stage: string;
  hangul: string;
  accent: string;
  image?: string;
  size?: 'md' | 'lg';
  priority?: boolean;
  /** adiciona o marcador que o cursor personalizado usa pra crescer sobre o card */
  interactive?: boolean;
  className?: string;
  style?: CSSProperties;
}

export default function Portrait({
  stage,
  hangul,
  accent,
  image,
  size = 'md',
  priority = false,
  interactive = false,
  className,
  style,
}: PortraitProps) {
  const rootStyle: AccentVars = { '--accent': accent, ...style };
  const rootClassName = [styles.portrait, size === 'lg' ? styles.lg : '', className].filter(Boolean).join(' ');
  const sizes = size === 'lg' ? '(max-width: 700px) 84vmin, 52vmin' : '(max-width: 700px) 74vmin, 44vmin';

  return (
    <div className={rootClassName} style={rootStyle} {...(interactive ? { 'data-cursor-hover': '' } : {})}>
      {image ? (
        <>
          <div className={styles.portraitImageBox}>
            <Image
              src={image}
              alt={`Retrato de ${stage}`}
              fill
              sizes={sizes}
              className={styles.portraitImage}
              priority={priority}
            />
          </div>
          <div className={styles.portraitScrim} />
          <div className={styles.portraitCaption}>
            <span className={styles.portraitName}>{stage}</span>
            <span className={styles.portraitHangul}>{hangul}</span>
          </div>
        </>
      ) : (
        <>
          <span className={styles.portraitName}>{stage}</span>
          <span className={styles.portraitHangul}>{hangul}</span>
        </>
      )}
    </div>
  );
}
