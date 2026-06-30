import { CalendarIcon } from "../icons/Icons";
import { Card } from "../ui";
import styles from "./NextAppointmentCardSkeleton.module.css";

export default function NextAppointmentCardSkeleton() {
  return (
    <Card className={styles.card} aria-hidden="true">
      <header className={styles.header}>
        <CalendarIcon className={styles.headerIcon} />
        <h2 className={styles.title}>Próximo Turno</h2>
      </header>

      <div className={styles.body}>
        <div className={`${styles.dateSkeleton} ${styles.pulse}`} />

        <div className={styles.details}>
          <div className={`${styles.titleSkeleton} ${styles.pulse}`} />
          <div className={`${styles.descSkeleton1} ${styles.pulse}`} />
          <div className={`${styles.descSkeleton2} ${styles.pulse}`} />
          <div className={styles.tags}>
            <div className={`${styles.tagSkeleton} ${styles.pulse}`} />
            <div className={`${styles.tagSkeleton} ${styles.pulse}`} />
          </div>
          <div className={`${styles.linkSkeleton} ${styles.pulse}`} />
        </div>
      </div>
    </Card>
  );
}
