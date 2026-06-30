import { Link } from "react-router-dom";
import AppointmentConfirmationItem from "./AppointmentConfirmationItem";
import styles from "./AppointmentConfirmationList.module.css";

function getAppointmentKey(appointment) {
  return `${appointment.doctor.id}-${appointment.dateHour}-${appointment.procedure.id}`;
}

const AppointmentConfirmationList = ({ appointments, onRemove, disabled }) => {
  if (appointments.length === 0) {
    return (
      <div className={styles.empty}>
        <h3 className={styles.emptyTitle}>No tenés turnos en el carrito</h3>
        <p>Buscá turnos disponibles y agregalos para comenzar.</p>
        <Link to="/turnos/nuevo" className={styles.emptyLink}>
          Agendar turno
        </Link>
      </div>
    );
  }

  return (
    <ul className={styles.list} role="list">
      {appointments.map((appointment) => (
        <li key={getAppointmentKey(appointment)}>
          <AppointmentConfirmationItem
            appointment={appointment}
            onRemove={onRemove}
            disabled={disabled}
          />
        </li>
      ))}
    </ul>
  );
};

export default AppointmentConfirmationList;
