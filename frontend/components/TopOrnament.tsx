import styles from '@/styles/TopOrnament.module.css';

export default function TopOrnament() {
  return (
    <div className={styles.topLayer} aria-hidden>
      <div className={styles.ribbon} />
      <div className={styles.row}>
        <span>🌸</span>
        <span>✨</span>
        <span>💗</span>
        <span>🕊️</span>
        <span>🌷</span>
        <span>✨</span>
        <span>💖</span>
      </div>
      <div className={styles.glowLeft} />
      <div className={styles.glowRight} />
    </div>
  );
}
