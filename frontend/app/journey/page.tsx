import Link from 'next/link';
import FloatingHearts from '@/components/FloatingHearts';
import RoadJourney from '@/components/RoadJourney';
import styles from '@/styles/JourneyPage.module.css';

export default function JourneyPage() {
  return (
    <main className={`${styles.page} pageShell`}>
      <FloatingHearts count={34} />

      <section className={styles.hero}>
        <h1>Our Love Road 🌸</h1>
        <p>Scroll through our memories and keep adding new ones forever.</p>
      </section>

      <RoadJourney />

      <section className={`${styles.endMessage} glassCard`}>
        <h2>If you ever feel sad... open this link again ❤️</h2>
        <Link href="/final" className="romanticButton">
          Continue to Final Message
        </Link>
      </section>
    </main>
  );
}
