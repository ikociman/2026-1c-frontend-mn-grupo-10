import styles from './AppointmentItemSkeleton.module.css';

export default function AppointmentItemSkeleton({ isLast }) {
  return (
    <div className={`${styles.item} ${isLast ? styles.lastItem : ''}`}>
      <div className={`${styles.dateSkeleton} ${styles.pulse}`}></div>
      
      <div className={styles.content}>
        <div className={`${styles.titleSkeleton} ${styles.pulse}`}></div>
        <div className={`${styles.descSkeleton1} ${styles.pulse}`}></div>
        <div className={`${styles.descSkeleton2} ${styles.pulse}`}></div>
      </div>

      <div className={styles.badgeSkeletonWrapper}>
        <div className={`${styles.badgeSkeleton} ${styles.pulse}`}></div>
      </div>
    </div>
  );
}