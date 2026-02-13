import Link from 'next/link';
import FloatingHearts from '@/components/FloatingHearts';
import TimelineCard from '@/components/TimelineCard';
import styles from '@/styles/TimelinePage.module.css';

const timelineEvents = [
  {
    title: '📍 First Meeting',
    date: 'The day everything began',
    description: 'One glance, one smile, and suddenly my world had a new favorite place.'
  },
  {
    title: '📍 First Call',
    date: 'When your voice became home',
    description: 'That call ended, but I kept replaying every second in my head all night.'
  },
  {
    title: '📍 First Fight 😂',
    date: 'Proof we are real',
    description: 'Even our silly arguments became reasons to love each other better.'
  },
  {
    title: '📍 First Trip',
    date: 'Two tickets, one heartbeat',
    description: 'Every road felt shorter because your hand was in mine.'
  },
  {
    title: '📍 Best Memory',
    date: 'Still replaying it',
    description: 'That moment where time paused and it felt like only us existed.'
  },
  {
    title: '📍 Next Chapter Loading…',
    description: 'The best parts are still waiting for us, and I cannot wait to live them with you.'
  }
];

export default function TimelinePage() {
  return (
    <main className={`${styles.page} pageShell`}>
      <FloatingHearts count={38} />
      <h1>Our Timeline Journey</h1>

      <section className={styles.timeline}>
        <span className={styles.line} aria-hidden />
        {timelineEvents.map((event, index) => (
          <TimelineCard
            key={event.title}
            title={event.title}
            date={event.date}
            description={event.description}
            side={index % 2 === 0 ? 'left' : 'right'}
          />
        ))}
      </section>

      <Link href="/valentine" className="romanticButton">
        Continue ❤️
      </Link>
    </main>
  );
}
