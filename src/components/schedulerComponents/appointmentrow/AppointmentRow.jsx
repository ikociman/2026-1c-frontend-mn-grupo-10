import { Link } from "react-router-dom";
import Button from "../../ui/Button.jsx";
import buttonStyles from "../../ui/Button.module.css";
import { formatAppointmentDate } from "../../../utils/appointments";
import AppointmentStatusChip from "../appointmentStatus/AppointmentStatusChip";
import AppointmentTypeTag from "../appointmentType/AppointmentTypeTag";
import styles from "./AppointmentRow.module.css";

export default function AppointmentRow({ appointment, onSelectReschedule, onAtender }) {
  const isReschedulable =
    appointment.status !== "Cancelado" && appointment.status !== "Realizado";
  const consultationPath = appointment.id ? `/consultation/${appointment.id}` : "/scheduler";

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
        <AppointmentTypeTag type={appointment.type} />
      </td>
      <td>
        <AppointmentStatusChip status={appointment.status} />
      </td>
      <td>
        <div className={styles.actionsContainer}>
          <div className={styles.primaryActionWrap}>
            {appointment.actionVariant === "primary" && (
              <Button
                className={styles.rowPrimaryAction}
                onClick={() =>
                  appointment.actionLabel === "Atender" ? onAtender(appointment) : null
                }
              >
                {appointment.actionLabel}
              </Button>
            )}
            {appointment.actionVariant === "secondary" && (
              <Link
                to={consultationPath}
                className={`${buttonStyles.button} ${buttonStyles.secondary} ${styles.rowSecondaryAction}`}
              >
                {appointment.actionLabel}
              </Link>
            )}
            {appointment.actionVariant === "link" && (
              <Link to={consultationPath} className={styles.rowLinkAction}>
                {appointment.actionLabel}
              </Link>
            )}
          </div>

          {isReschedulable && (
            <button
              type="button"
              className={styles.rowMenuAction}
              aria-label="Reagendar turno"
              title="Reagendar turno"
              onClick={() => onSelectReschedule(appointment)}
            >
              <span aria-hidden="true">•••</span>
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}
