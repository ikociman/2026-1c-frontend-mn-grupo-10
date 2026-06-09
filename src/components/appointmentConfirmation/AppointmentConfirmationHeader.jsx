import styles from './AppointmentConfirmationHeader.module.css';

const AppointmentConfirmationHeader = () => {
  return (
    <div className={styles.header}>
      <h1 className={styles.title}>Resumen de pre-selección</h1>
      <p className={styles.subtitle}>
        Revisá los turnos que querés reservar antes de confirmar el pago.
      </p>
    </div>
  );
};

export default AppointmentConfirmationHeader;
