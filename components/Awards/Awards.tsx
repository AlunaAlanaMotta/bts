import AwardCard from './AwardCard';
import styles from './Awards.module.css';
import { awards } from './awardsData';

export default function Awards() {
  return (
    <section className={styles.section}>
      <p className={styles.eyebrow}>Premiações</p>
      <h2 className={styles.headline}>Reconhecimento que atravessou fronteiras.</h2>

      <div className={styles.list}>
        {awards.map((award, index) => (
          <AwardCard key={award.id} award={award} index={index} />
        ))}
      </div>
    </section>
  );
}
