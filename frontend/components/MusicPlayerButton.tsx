'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import styles from '@/styles/MusicPlayerButton.module.css';

const START_OFFSET_SECONDS = 15;

export default function MusicPlayerButton() {
  const pathname = usePathname();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [manuallyPaused, setManuallyPaused] = useState(false);

  const ensureStartOffset = () => {
    if (!audioRef.current) return;
    if (audioRef.current.currentTime < START_OFFSET_SECONDS) {
      audioRef.current.currentTime = START_OFFSET_SECONDS;
    }
  };

  const tryPlay = async () => {
    if (!audioRef.current) return;

    ensureStartOffset();

    try {
      await audioRef.current.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  useEffect(() => {
    if (pathname === '/' && !playing && !manuallyPaused) {
      void tryPlay();
    }
  }, [pathname, playing, manuallyPaused]);

  useEffect(() => {
    const resumeOnFirstInteraction = () => {
      if (!playing && !manuallyPaused) {
        void tryPlay();
      }
    };

    window.addEventListener('click', resumeOnFirstInteraction, { once: true });
    window.addEventListener('touchstart', resumeOnFirstInteraction, { once: true });
    window.addEventListener('keydown', resumeOnFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('click', resumeOnFirstInteraction);
      window.removeEventListener('touchstart', resumeOnFirstInteraction);
      window.removeEventListener('keydown', resumeOnFirstInteraction);
    };
  }, [playing, manuallyPaused]);

  const toggle = async () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
      setManuallyPaused(true);
      return;
    }

    setManuallyPaused(false);
    await tryPlay();
  };

  const handleEnded = async () => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = START_OFFSET_SECONDS;

    try {
      await audioRef.current.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/song.mp3"
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
        onEnded={handleEnded}
      />
      <button className={styles.player} onClick={toggle}>
        <span>🎵 {playing ? 'Pause Our Song' : 'Play Our Song'}</span>
        <span className={`${styles.equalizer} ${playing ? styles.on : ''}`}>
          <i />
          <i />
          <i />
        </span>
      </button>
    </>
  );
}
