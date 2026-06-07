import styles from './AppointmentsHistoryHeader.module.css';

const AppointmentsHistoryHeader = () => {
  return (
    <div className={styles.pageHeader}>
      <div>
        <h2>Historial de Citas</h2>
        <p>Revisa tus citas médicas programadas y el historial de tus visitas anteriores.</p>
      </div>
    </div>
  );
};

export default AppointmentsHistoryHeader;
