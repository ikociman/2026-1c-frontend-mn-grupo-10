import { Card } from '@/components/ui';
import styles from './SpecialtyCardSkeleton.module.css';

export default function SpecialtyCardSkeleton() {
  return (
    <Card className={styles.card} aria-hidden="true">
      <div className={`${styles.imageSkeleton} ${styles.pulse}`} />
      <div className={styles.content}>
        <div className={`${styles.nameSkeleton} ${styles.pulse}`} />
        <div className={`${styles.descSkeleton1} ${styles.pulse}`} />
        <div className={`${styles.descSkeleton2} ${styles.pulse}`} />
      </div>
    </Card>
  );
}
