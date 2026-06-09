import { Link } from "react-router-dom";
import { CalendarIcon } from "../../icons/Icons";
import { Card } from "../../ui";
import { APPOINTMENTS } from "../../../constants/appointments";
import {
  formatAppointmentDate,
  getDateBadgeParts,
  getNextAppointment,
} from "../../../utils/appointments";
import AppointmentStatusChip from "../appointmentStatus/AppointmentStatusChip";
import AppointmentTypeTag from "../appointmentType/AppointmentTypeTag";
import styles from "./NextAppointmentCard.module.css";

export default function NextAppointmentCard() {
  const appointment = getNextAppointment(APPOINTMENTS);

  if (!appointment) {
    return (
      <Card className={styles.card}>
        <header className={styles.header}>
          <CalendarIcon className={styles.headerIcon} />
          <h2 className={styles.title}>Próximo Turno</h2>
        </header>
        <p className={styles.emptyState}>No tenés turnos próximos programados.</p>
        <Link to="/scheduler" className={styles.link}>
          Ver agenda completa
        </Link>
      </Card>
    );
  }

  const { month, day } = getDateBadgeParts(appointment.date);

  return (
    <Card className={styles.card}>
      <header className={styles.header}>
        <CalendarIcon className={styles.headerIcon} />
        <h2 className={styles.title}>Próximo Turno</h2>
      </header>

      <div className={styles.body}>
        <div
          className={styles.dateBadge}
          aria-label={`${day} de ${month}, ${formatAppointmentDate(appointment.date)}`}
        >
          <span className={styles.month}>{month}</span>
          <span className={styles.day}>{day}</span>
        </div>

        <div className={styles.details}>
          <p className={styles.patientName}>{appointment.patient}</p>
          <p className={styles.meta}>
            {appointment.sede} · {appointment.time} · {appointment.insurance}
          </p>
          <p className={styles.meta}>{appointment.dni}</p>

          <div className={styles.tags}>
            <AppointmentTypeTag type={appointment.type} />
            <AppointmentStatusChip status={appointment.status} />
          </div>

          <Link to="/scheduler" className={styles.link}>
            Ver en agenda
          </Link>
        </div>
      </div>
    </Card>
  );
}
