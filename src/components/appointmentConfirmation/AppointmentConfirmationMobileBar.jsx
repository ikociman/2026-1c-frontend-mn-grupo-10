import styles from './AppointmentConfirmationMobileBar.module.css';

const AppointmentConfirmationMobileBar = ({ total, onConfirm, isEmpty }) => {
  return (
    <div className={styles.mobileBar} aria-hidden={true}>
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
