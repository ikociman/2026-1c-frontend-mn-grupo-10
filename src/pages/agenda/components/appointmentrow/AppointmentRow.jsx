import { formatAppointmentDate, formatAppointmentTime } from "@/utils/appointments";
import AppointmentStatusChip from "../appointmentStatus/AppointmentStatusChip";
import styles from "./AppointmentRow.module.css";

export default function AppointmentRow({ appointment, onSelectReschedule }) {
  const state = appointment?.state;
  const showReschedule = state !== "CANCELED" && state !== "DONE";
  const appointmentDate = appointment?.dateHour?.split("T")[0];

  return (
    <tr>
      <td className={styles.time}>{formatAppointmentTime(appointment?.dateHour)}</td>
      <td>
        <p className={styles.patientName}>{appointment?.patient?.name}</p>
        <p className={styles.patientDni}>
          Fecha: {formatAppointmentDate(appointmentDate)} · DNI {appointment?.patient?.document ?? "-"}
        </p>
      </td>
      <td>{appointment?.headquarter?.name}</td>
      <td>
        <AppointmentStatusChip status={appointment?.state} />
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
        </div>
      </td>
    </tr>
  );
}
