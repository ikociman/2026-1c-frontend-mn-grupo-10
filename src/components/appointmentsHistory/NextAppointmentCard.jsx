import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarIcon } from "../icons/Icons";
import { Card } from "../ui";
import { useAuth } from "../../contexts/useAuth";
import { getAppointments } from "../../services/appointmentsService";
import {
  formatPatientAppointmentDate,
  formatPatientAppointmentTime,
  getNextPatientAppointment,
  getPatientAppointmentLocation,
  getPatientAppointmentStatusLabel,
  getPatientDateBadgeParts,
} from "../../utils/patientAppointments";
import NextAppointmentCardSkeleton from "./NextAppointmentCardSkeleton";
import styles from "./NextAppointmentCard.module.css";

function PatientStatusChip({ label }) {
  return <span className={styles.statusChip}>{label}</span>;
}

export default function NextAppointmentCard() {
  const { user } = useAuth();
  const userId = user?.user_id;
  const [isLoading, setIsLoading] = useState(true);
  const [appointment, setAppointment] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const fetchNextAppointment = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const appointments = await getAppointments({ patientId: userId });
        if (!cancelled) {
          setAppointment(getNextPatientAppointment(appointments));
        }
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchNextAppointment();
    return () => { cancelled = true; };
  }, [userId]);

  if (isLoading) {
    return (
      <div aria-busy="true" aria-live="polite" aria-label="Cargando próximo turno">
        <NextAppointmentCardSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <Card className={styles.card}>
        <header className={styles.header}>
          <CalendarIcon className={styles.headerIcon} />
          <h2 className={styles.title}>Próximo Turno</h2>
        </header>
        <p className={styles.emptyState} role="alert">
          No se pudo cargar el próximo turno.
        </p>
      </Card>
    );
  }

  if (!appointment) {
    return (
      <Card className={styles.card}>
        <header className={styles.header}>
          <CalendarIcon className={styles.headerIcon} />
          <h2 className={styles.title}>Próximo Turno</h2>
        </header>
        <p className={styles.emptyState}>No tenés turnos próximos programados.</p>
        <Link to="/appointments" className={styles.link}>
          Ver mis citas
        </Link>
      </Card>
    );
  }

  const { month, day } = getPatientDateBadgeParts(appointment.dateHour);

  return (
    <Card className={styles.card}>
      <header className={styles.header}>
        <CalendarIcon className={styles.headerIcon} />
        <h2 className={styles.title}>Próximo Turno</h2>
      </header>

      <div className={styles.body}>
        <div
          className={styles.dateBadge}
          aria-label={`${day} de ${month}, ${formatPatientAppointmentDate(appointment.dateHour)}`}
        >
          <span className={styles.month}>{month}</span>
          <span className={styles.day}>{day}</span>
        </div>

        <div className={styles.details}>
          <p className={styles.patientName}>{appointment.doctor.name}</p>
          <p className={styles.meta}>{appointment.procedure.description}</p>
          <p className={styles.meta}>
            {formatPatientAppointmentTime(appointment.dateHour)} ·{" "}
            {getPatientAppointmentLocation(appointment)}
          </p>

          <div className={styles.tags}>
            <PatientStatusChip label={getPatientAppointmentStatusLabel(appointment.state)} />
          </div>

          <Link to="/appointments" className={styles.link}>
            Ver mis citas
          </Link>
        </div>
      </div>
    </Card>
  );
}
