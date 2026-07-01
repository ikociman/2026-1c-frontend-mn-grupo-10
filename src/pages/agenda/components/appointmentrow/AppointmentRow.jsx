import { formatAppointmentDate, formatAppointmentTime } from "@/utils/appointments";
import AppointmentStatusChip from "../appointmentStatus/AppointmentStatusChip";
import styles from "./AppointmentRow.module.css";

export default function AppointmentRow({ appointment, onSelectReschedule }) {
  const state = appointment?.state;
  const showReschedule = state !== "CANCELED" && state !== "DONE";
  const appointmentDate = appointment?.dateHour?.split("T")[0];

  return (
    <tr className={styles.row}>
      <td className={styles.time} data-label="Hora">{formatAppointmentTime(appointment?.dateHour)}</td>
      <td className={styles.patientCell} data-label="Paciente">
        <p className={styles.patientName}>{appointment?.patient?.name}</p>
        <p className={styles.patientDni}>
          Fecha: {formatAppointmentDate(appointmentDate)} · DNI {appointment?.patient?.document ?? "-"}
        </p>
      </td>
      <td data-label="Sede">{appointment?.headquarter?.name}</td>
      <td data-label="Estado">
        <AppointmentStatusChip status={appointment?.state} />
      </td>
      <td className={styles.actionCell} data-label="Acciones">
        <div className={styles.actionsContainer}>
          {showReschedule && (
            <button
              type="button"
              className={styles.rowLinkAction}
              onClick={() => onSelectReschedule(appointment)}
              aria-label={`Reagendar turno de ${appointment?.patient?.name ?? 'paciente'} a las ${formatAppointmentTime(appointment?.dateHour)}`}
            >
              Reagendar
            </button>
          )}
          {!showReschedule && <span className={styles.noAction}>Sin acciones</span>}
        </div>
      </td>
    </tr>
  );
}
