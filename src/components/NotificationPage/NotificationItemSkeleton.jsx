import styles from './NotificationItemSkeleton.module.css';

export default function NotificationItemSkeleton({ isLast }) {
  return (
    <div className={`${styles.item} ${isLast ? styles.lastItem : ''}`} aria-hidden="true">
      <div className={styles.iconWrapper}>
        <div className={`${styles.iconSkeleton} ${styles.pulse}`}></div>
      </div>
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={`${styles.titleSkeleton} ${styles.pulse}`}></div>
          <div className={`${styles.timeSkeleton} ${styles.pulse}`}></div>
        </div>
        <div className={`${styles.descSkeleton1} ${styles.pulse}`}></div>
        <div className={`${styles.descSkeleton2} ${styles.pulse}`}></div>
      </div>
    </div>
  );
}