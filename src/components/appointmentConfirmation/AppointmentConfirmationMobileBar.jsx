import { LoaderCircle } from 'lucide-react';
import styles from './AppointmentConfirmationMobileBar.module.css';

const AppointmentConfirmationMobileBar = ({ total, onConfirm, isEmpty, isConfirming }) => {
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
        disabled={isEmpty || isConfirming}
      >
        {isConfirming ? (
          <>
            <LoaderCircle size={18} className={styles.spinner} />
            Confirmando…
          </>
        ) : (
          'Confirmar turnos'
        )}
      </button>
    </div>
  );
};

export default AppointmentConfirmationMobileBar;
