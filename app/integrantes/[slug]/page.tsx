import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Portrait from '@/components/Portrait/Portrait';
import { storyItems } from '@/components/ScrollStory/data';
import styles from './page.module.css';

type AccentVars = CSSProperties & { '--accent'?: string };

interface MemberPageParams {
  slug: string;
}

interface MemberPageProps {
  params: Promise<MemberPageParams>;
}

export function generateStaticParams(): MemberPageParams[] {
  return storyItems.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }: MemberPageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = storyItems.find((item) => item.slug === slug);

  if (!member) return {};

  return {
    title: `${member.stage} — BTS`,
    description: member.bio,
  };
}

export default async function MemberPage({ params }: MemberPageProps) {
  const { slug } = await params;
  const index = storyItems.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const member = storyItems[index];
  const previous = storyItems[(index - 1 + storyItems.length) % storyItems.length];
  const next = storyItems[(index + 1) % storyItems.length];
  const rootStyle: AccentVars = { '--accent': member.accent };

  return (
    <div className={styles.page} style={rootStyle}>
      <section className={styles.hero}>
        <Portrait accent={member.accent} stage={member.stage} hangul={member.hangul} image={member.image} size="lg" priority />
        <p className={styles.eyebrow}>{member.role}</p>
        <h1 className={styles.stageName}>{member.stage}</h1>
      </section>

      <section className={styles.bioSection}>
        <div className={styles.quickFacts}>
          <dl>
            <div>
              <dt>Nome real</dt>
              <dd>{member.real}</dd>
            </div>
            <div>
              <dt>Nascimento</dt>
              <dd>{member.birthDate}</dd>
            </div>
            <div>
              <dt>Cidade natal</dt>
              <dd>{member.hometown}</dd>
            </div>
          </dl>
        </div>

        <div className={styles.bioText}>
          {member.fullBio.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className={styles.highlights}>
        <h2 className={styles.sectionTitle}>Destaques solo</h2>
        <div className={styles.highlightsGrid}>
          {member.soloHighlights.map((highlight) => (
            <div key={`${highlight.year}-${highlight.title}`} className={styles.highlightCard}>
              <span className={styles.highlightYear}>{highlight.year}</span>
              <p className={styles.highlightTitle}>{highlight.title}</p>
              <p className={styles.highlightNote}>{highlight.note}</p>
            </div>
          ))}
        </div>
      </section>

      <nav className={styles.pagerNav} aria-label="Navegação entre integrantes">
        <Link href={`/integrantes/${previous.slug}`} className={styles.pagerLink}>
          ← {previous.stage}
        </Link>
        <Link href="/" className={styles.homeLink}>
          Voltar para a página inicial
        </Link>
        <Link href={`/integrantes/${next.slug}`} className={styles.pagerLink}>
          {next.stage} →
        </Link>
      </nav>
    </div>
  );
}
