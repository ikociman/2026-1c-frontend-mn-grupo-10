import styles from './BookingModeSwitch.module.css';

export default function BookingModeSwitch({ mode, onModeChange }) {
  return (
    <div className={styles.switchContainer} role="group" aria-label="Modo de agendamiento">
      <button
        type="button"
        aria-pressed={mode === 'procedure'}
        className={`${styles.switchButton} ${mode === 'procedure' ? styles.active : ''}`}
        onClick={() => onModeChange('procedure')}
      >
        Agendar por procedimiento
      </button>
      <button
        type="button"
        aria-pressed={mode === 'doctor'}
        className={`${styles.switchButton} ${mode === 'doctor' ? styles.active : ''}`}
        onClick={() => onModeChange('doctor')}
      >
        Agendar por doctor
      </button>
    </div>
  );
}
