import styles from './AppointmentsHistoryHeader.module.css';

const AppointmentsHistoryHeader = () => {
  return (
    <div className={styles.pageHeader}>
      <div>
        <h1>Historial de Turnos</h1>
        <p>Revisa tus turnos médicos programados y el historial de tus visitas anteriores.</p>
      </div>
    </div>
  );
};

export default AppointmentsHistoryHeader;
