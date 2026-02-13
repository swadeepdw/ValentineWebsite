import styles from '@/styles/TimelineCard.module.css';

type TimelineCardProps = {
  title: string;
  date?: string;
  description: string;
  side: 'left' | 'right';
};

export default function TimelineCard({ title, date, description, side }: TimelineCardProps) {
  return (
    <article className={`${styles.cardWrap} ${side === 'left' ? styles.left : styles.right}`}>
      <div className={`${styles.card} glassCard`}>
        <h3>{title}</h3>
        {date ? <p className={styles.date}>{date}</p> : null}
        <p>{description}</p>
      </div>
    </article>
  );
}
