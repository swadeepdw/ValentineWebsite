'use client';

import { useState } from 'react';
import styles from '@/styles/HeartBeatAnimation.module.css';

export default function HeartBeatAnimation() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section className={styles.wrap}>
      <button className="romanticButton" onClick={() => setRevealed(true)}>
        Click to see my heart
      </button>

      {revealed ? (
        <div className={styles.reveal}>
          <div className={styles.heart} aria-hidden>
            ❤
          </div>
          <p>💗 It belongs to you.</p>
        </div>
      ) : null}
    </section>
  );
}
