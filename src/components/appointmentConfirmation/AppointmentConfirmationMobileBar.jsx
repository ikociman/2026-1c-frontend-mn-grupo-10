import styles from './AppointmentConfirmationMobileBar.module.css';

const AppointmentConfirmationMobileBar = ({ total, onConfirm, isEmpty }) => {
  return (
    <div className={styles.mobileBar}>
      <div className={styles.mobileTotal}>
        <span>Total</span>
        <span>{total}</span>
      </div>
      <button
        type="button"
        className={styles.confirmBtn}
        onClick={onConfirm}
        disabled={isEmpty}
      >
        Confirmar turnos
      </button>
    </div>
  );
};

export default AppointmentConfirmationMobileBar;
