import { Link } from "react-router-dom";
import { formatAppointmentDate } from "../../../utils/appointments";
import AppointmentStatusChip from "../appointmentStatus/AppointmentStatusChip";
import styles from "./AppointmentRow.module.css";

export default function AppointmentRow({ appointment, onSelectReschedule }) {
  const consultationPath = appointment.id ? `/consultation/${appointment.id}` : "/scheduler";
  const { status } = appointment;
  const showReschedule = status !== "Cancelado" && status !== "Realizado";
  const showSummary = status === "Realizado";

  return (
    <tr>
      <td className={styles.time}>{appointment.time}</td>
      <td>
        <p className={styles.patientName}>{appointment.patient}</p>
        <p className={styles.patientDni}>
          Fecha: {formatAppointmentDate(appointment.date)} · {appointment.dni}
        </p>
      </td>
      <td>{appointment.insurance}</td>
      <td>
        <AppointmentStatusChip status={appointment.status} />
      </td>
      <td>
        <div className={styles.actionsContainer}>
          {showReschedule && (
            <button
              type="button"
              className={styles.rowLinkAction}
              onClick={() => onSelectReschedule(appointment)}
            >
              Reagendar
            </button>
          )}
          {showSummary && (
            <Link to={consultationPath} className={styles.rowLinkAction}>
              Ver Resumen
            </Link>
          )}
        </div>
      </td>
    </tr>
  );
}
