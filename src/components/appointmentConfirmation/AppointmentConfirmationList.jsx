import AppointmentConfirmationItem from './AppointmentConfirmationItem';
import styles from './AppointmentConfirmationList.module.css';

function getAppointmentKey(appointment) {
  return `${appointment.doctor.id}-${appointment.dateHour}-${appointment.procedure.id}`;
}

const AppointmentConfirmationList = ({ appointments, onRemove }) => {
  if (appointments.length === 0) {
    return (
      <div className={styles.empty}>
        <h3 className={styles.emptyTitle}>No tenés turnos en el carrito</h3>
        <p>Buscá turnos disponibles y agregalos para comenzar.</p>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      {appointments.map((appointment) => (
        <AppointmentConfirmationItem
          key={getAppointmentKey(appointment)}
          appointment={appointment}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
};

export default AppointmentConfirmationList;
