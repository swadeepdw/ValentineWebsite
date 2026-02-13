import styles from '@/styles/FloatingHearts.module.css';

type FloatingHeartsProps = {
  count?: number;
};

const icons = ['♥', '❤', '💗', '💖'];

export default function FloatingHearts({ count = 34 }: FloatingHeartsProps) {
  return (
    <div className={styles.layer} aria-hidden>
      {Array.from({ length: count }).map((_, index) => (
        <span
          key={`up-${index}`}
          className={styles.heart}
          style={{
            left: `${(index * 97) % 100}%`,
            animationDelay: `${(index % 12) * 0.55}s`,
            animationDuration: `${7 + (index % 7)}s`
          }}
        >
          {icons[index % icons.length]}
        </span>
      ))}

      {Array.from({ length: Math.floor(count * 0.55) }).map((_, index) => (
        <span
          key={`down-${index}`}
          className={styles.fallHeart}
          style={{
            left: `${(index * 53) % 100}%`,
            animationDelay: `${(index % 9) * 0.8}s`,
            animationDuration: `${8 + (index % 5)}s`
          }}
        >
          {icons[(index + 2) % icons.length]}
        </span>
      ))}
    </div>
  );
}
