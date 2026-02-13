'use client';

import { ChangeEvent, useRef, useState } from 'react';
import styles from '@/styles/UploadCard.module.css';

type UploadCardProps = {
  onUpload: (file: File) => Promise<void>;
};

export default function UploadCard({ onUpload }: UploadCardProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      await onUpload(file);
    } finally {
      setLoading(false);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  };

  return (
    <div className={`${styles.uploadCard} glassCard`}>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpg,image/jpeg,image/webp"
        className={styles.input}
        onChange={handleChange}
      />
      <button className={styles.plusButton} onClick={() => inputRef.current?.click()} disabled={loading}>
        {loading ? 'Uploading...' : '+'}
      </button>
      <p>{loading ? 'Saving memory...' : 'Add Memory'}</p>
    </div>
  );
}
