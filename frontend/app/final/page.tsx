import FloatingHearts from '@/components/FloatingHearts';
import HeartBeatAnimation from '@/components/HeartBeatAnimation';
import styles from '@/styles/FinalPage.module.css';

const promises = [
  'I promise to choose you, in calm days and chaotic days.',
  'I promise to protect your smile like my favorite treasure.',
  'I promise to stand beside you in every next chapter we write.',
  'I promise to keep loving you louder than any silence.'
];

export default function FinalPage() {
  return (
    <main className={`${styles.page} pageShell`}>
      <FloatingHearts count={46} />
      <section className={`${styles.card} glassCard`}>
        <h1>If you ever feel sad... open this link again ❤️</h1>

        <section className={styles.promiseCard}>
          <h3>My Promise To You 💍</h3>
          <ul>
            {promises.map((promise) => (
              <li key={promise}>{promise}</li>
            ))}
          </ul>
        </section>

        <HeartBeatAnimation />
        <h2>Happy Valentine&apos;s Day, my love 🌹</h2>
      </section>
    </main>
  );
}
