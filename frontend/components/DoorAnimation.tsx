import styles from '@/styles/DoorAnimation.module.css';

type DoorAnimationProps = {
  open: boolean;
};

export default function DoorAnimation({ open }: DoorAnimationProps) {
  return (
    <div className={`${styles.overlay} ${open ? styles.open : ''}`}>
      <div className={styles.doorFrame}>
        <div className={styles.leftDoor} />
        <div className={styles.rightDoor} />
      </div>
    </div>
  );
}
