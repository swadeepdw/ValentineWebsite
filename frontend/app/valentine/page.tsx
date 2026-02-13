'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import FloatingHearts from '@/components/FloatingHearts';
import DoorAnimation from '@/components/DoorAnimation';
import styles from '@/styles/ValentinePage.module.css';

export default function ValentinePage() {
  const router = useRouter();
  const [doorOpen, setDoorOpen] = useState(false);
  const [noPosition, setNoPosition] = useState({ top: '60%', left: '58%' });

  const randomPosition = useMemo(
    () => () => ({
      top: `${40 + Math.random() * 40}%`,
      left: `${8 + Math.random() * 70}%`
    }),
    []
  );

  const handleNoHover = () => setNoPosition(randomPosition());

  const handleYes = () => {
    setDoorOpen(true);
    setTimeout(() => router.push('/journey'), 2400);
  };

  return (
    <main className={`${styles.page} pageShell`}>
      <FloatingHearts count={44} />
      <section className={`${styles.card} glassCard`}>
        <h1>Will you be my Valentine? 💌</h1>
        <button className="romanticButton" onClick={handleYes}>
          YES ❤️
        </button>
      </section>

      <button className={styles.noButton} style={noPosition} onMouseEnter={handleNoHover} onClick={handleNoHover}>
        NO 😢
      </button>

      <DoorAnimation open={doorOpen} />
    </main>
  );
}
