import styles from './BookingModeSwitch.module.css';

export default function BookingModeSwitch({ mode, onModeChange }) {
  return (
    <div className={styles.switchContainer}>
      <button
        className={`${styles.switchButton} ${mode === 'procedure' ? styles.active : ''}`}
        onClick={() => onModeChange('procedure')}
      >
        Reservar por procedimiento
      </button>
      <button
        className={`${styles.switchButton} ${mode === 'doctor' ? styles.active : ''}`}
        onClick={() => onModeChange('doctor')}
      >
        Reservar por doctor
      </button>
    </div>
  );
}
