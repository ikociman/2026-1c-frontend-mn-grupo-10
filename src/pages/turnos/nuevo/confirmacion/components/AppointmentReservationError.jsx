import styles from "./AppointmentReservationError.module.css";

export default function AppointmentReservationError({ error }) {
  if (!error) return null;

  return (
    <div className={styles.errorBox} role="alert">
      <p className={styles.errorTitle}>{error.title}</p>
      <p className={styles.errorMessage}>{error.message}</p>
      {error.details?.length > 0 && (
        <ul className={styles.errorDetails}>
          {error.details.map((detail, index) => (
            <li key={`${detail.label}-${index}`}>
              <strong>{detail.label}:</strong> {detail.message}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
