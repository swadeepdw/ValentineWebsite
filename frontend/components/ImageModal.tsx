'use client';

import styles from '@/styles/ImageModal.module.css';

type ImageModalProps = {
  imageUrl: string | null;
  onClose: () => void;
};

export default function ImageModal({ imageUrl, onClose }: ImageModalProps) {
  if (!imageUrl) return null;

  return (
    <div className={styles.backdrop} onClick={onClose} role="presentation">
      <div className={styles.modal} onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true">
        <button className={styles.close} onClick={onClose}>
          ✕
        </button>
        <img src={imageUrl} alt="Memory preview" className={styles.image} />
      </div>
    </div>
  );
}
