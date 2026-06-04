import styles from './TimeSlotsGrid.module.css';

export default function TimeSlotsGrid({ slots, onSelect }) {
  if (slots.length === 0) {
    return (
      <p className={styles.empty}>No hay horarios disponibles para esta fecha.</p>
    );
  }

  return (
    <div className={styles.grid}>
      {slots.map((slot) => (
        <button
          key={slot.id}
          className={styles.slot}
          onClick={() => onSelect(slot)}
        >
          {slot.hora}
        </button>
      ))}
    </div>
  );
}
