'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import FloatingHearts from '@/components/FloatingHearts';
import styles from '@/styles/LandingPage.module.css';

export default function LandingPage() {
  const router = useRouter();
  const [fadeOut, setFadeOut] = useState(false);

  const startJourney = () => {
    setFadeOut(true);
    setTimeout(() => router.push('/timeline'), 520);
  };

  return (
    <main className={`${styles.page} pageShell ${fadeOut ? styles.fadeOut : ''}`}>
      <FloatingHearts count={42} />
      <section className={`${styles.card} glassCard`}>
        <h1>Hey &lt;BUBU&gt; ❤️</h1>
        <p>I made something special for you...</p>
        <button className="romanticButton" onClick={startJourney}>
          Start Our Journey
        </button>
      </section>
    </main>
  );
}
