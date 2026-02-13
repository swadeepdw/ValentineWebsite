'use client';

import { useEffect, useMemo, useState } from 'react';
import UploadCard from '@/components/UploadCard';
import ImageModal from '@/components/ImageModal';
import styles from '@/styles/RoadJourney.module.css';

type MemoryImage = {
  filename: string;
  url: string;
};

type GalleryImage = {
  key: string;
  url: string;
  name: string;
};

const ROAD_SLOTS = 12;
const UPLOAD_SLOTS = [2, 5, 8, 11];
const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const presetMemories = [
  '/memories/couple-1.svg',
  '/memories/couple-2.svg',
  '/memories/couple-3.svg',
  '/memories/couple-4.svg',
  '/memories/couple-5.svg',
  '/memories/couple-6.svg'
];

export default function RoadJourney() {
  const [images, setImages] = useState<MemoryImage[]>([]);
  const [modalImage, setModalImage] = useState<string | null>(null);
  const [error, setError] = useState('');

  const uploadMap = useMemo(() => {
    const mapped = new Map<number, MemoryImage>();
    UPLOAD_SLOTS.forEach((slot, idx) => {
      if (images[idx]) mapped.set(slot, images[idx]);
    });
    return mapped;
  }, [images]);

  const decoratedRoad = useMemo(
    () =>
      Array.from({ length: ROAD_SLOTS }, (_, index) => {
        const uploaded = uploadMap.get(index);
        const isUploadSlot = UPLOAD_SLOTS.includes(index);
        const presetImage = presetMemories[index % presetMemories.length];
        return {
          index,
          isUploadSlot,
          uploaded,
          presetImage
        };
      }),
    [uploadMap]
  );

  const galleryItems = useMemo<GalleryImage[]>(() => {
    const uploaded: GalleryImage[] = images.map((image) => ({
      key: image.filename,
      url: `${apiBase}${image.url}`,
      name: image.filename
    }));

    const presets: GalleryImage[] = presetMemories.map((url, index) => ({
      key: `preset-${index}`,
      url,
      name: `Our memory ${index + 1}`
    }));

    return [...uploaded, ...presets];
  }, [images]);

  const fetchImages = async () => {
    try {
      const response = await fetch(`${apiBase}/api/images`, { cache: 'no-store' });
      const data = await response.json();
      setImages(data.images || []);
    } catch {
      setError('Unable to load memories right now.');
    }
  };

  const uploadImage = async (file: File) => {
    setError('');
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`${apiBase}/api/upload`, {
      method: 'POST',
      body: formData
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Upload failed');
    }

    await fetchImages();
  };

  useEffect(() => {
    fetchImages();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.16 }
    );

    const targets = document.querySelectorAll('[data-road-item]');
    targets.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [decoratedRoad.length]);

  return (
    <div className={styles.roadWrap}>
      <div className={styles.roadShell}>
        <div className={styles.roadEdgeLeft} />
        <div className={styles.roadLine} />
        <div className={styles.roadDashes} />
        <div className={styles.roadEdgeRight} />
      </div>

      {decoratedRoad.map(({ index, isUploadSlot, uploaded, presetImage }) => {
        const side = index % 2 === 0 ? styles.left : styles.right;
        const imageSrc = uploaded ? `${apiBase}${uploaded.url}` : presetImage;

        return (
          <div className={`${styles.roadItem} ${side}`} key={index} data-road-item>
            <span className={styles.decor} aria-hidden>
              {index % 3 === 0 ? '🌳🌳' : index % 3 === 1 ? '🌿🌷' : '🌸🌿'}
            </span>
            <div className={styles.cardShell}>
              {isUploadSlot && !uploaded ? (
                <UploadCard
                  onUpload={async (file) => {
                    try {
                      await uploadImage(file);
                    } catch (err) {
                      const message = err instanceof Error ? err.message : 'Upload failed.';
                      setError(message);
                    }
                  }}
                />
              ) : (
                <button className={`${styles.memoryCard} glassCard`} onClick={() => setModalImage(imageSrc)}>
                  <img src={imageSrc} alt={`Memory ${index + 1}`} />
                </button>
              )}
            </div>
            <span className={styles.sparkle} aria-hidden>
              ✨💖
            </span>
          </div>
        );
      })}

      {error ? <p className={styles.error}>{error}</p> : null}

      <section className={styles.gallery}>
        <h3>Our Memory Gallery</h3>
        <div className={styles.galleryGrid}>
          {galleryItems.map((image) => (
            <button key={image.key} className={`${styles.galleryItem} glassCard`} onClick={() => setModalImage(image.url)}>
              <img src={image.url} alt={image.name} />
            </button>
          ))}
        </div>
      </section>

      <ImageModal imageUrl={modalImage} onClose={() => setModalImage(null)} />
    </div>
  );
}
