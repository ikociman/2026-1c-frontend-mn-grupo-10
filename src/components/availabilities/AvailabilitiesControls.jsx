import styles from "./AvailabilitiesControls.module.css";

function getMinutes(time) {
  const [hours, minutes] = time.slice(0, 5).split(":").map(Number);
  return hours * 60 + minutes;
}

function getTotalHours(availabilities) {
  const totalMinutes = availabilities.reduce((acc, availability) => {
    return acc + getMinutes(availability.endTime) - getMinutes(availability.startTime);
  }, 0);

  return Math.round(totalMinutes / 60);
}

export default function AvailabilitiesControls({ availabilities }) {
  const totalHours = getTotalHours(availabilities);

  return (
    <section className={styles.controls} aria-label="Controles de disponibilidades">
      <div className={styles.statCard}>
        <h3>Horas habilitadas (semana)</h3>
        <div className={styles.statValue}>
          <span>{totalHours}</span>
          <small>hrs</small>
        </div>
      </div>

    </section>
  );
}
