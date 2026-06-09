import styles from "./AppointmentTypeTag.module.css";

export default function AppointmentTypeTag({ type }) {
  return (
    <span className={styles.typeTag}>
      <span className={styles.typeIcon} aria-hidden="true" />
      {type}
    </span>
  );
}
