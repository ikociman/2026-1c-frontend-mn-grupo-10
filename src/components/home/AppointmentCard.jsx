import { CalendarIcon } from '../icons/Icons';
import { Card } from '../ui';
import styles from './AppointmentCard.module.css';

const APPOINTMENT = {
  month: 'OCT',
  day: '24',
  specialty: 'Cardiología',
  doctor: 'Dr. Roberto Gómez',
  location: 'Sede Central',
  time: '10:30 AM',
};

export default function AppointmentCard() {
  const { month, day, specialty, doctor, location, time } = APPOINTMENT;

  return (
    <Card className={styles.card}>
      <header className={styles.header}>
        <CalendarIcon className={styles.headerIcon} />
        <h2 className={styles.title}>Próximo Turno</h2>
      </header>

      <div className={styles.body}>
        <div className={styles.dateBadge} aria-label={`${day} de ${month}`}>
          <span className={styles.month}>{month}</span>
          <span className={styles.day}>{day}</span>
        </div>

        <div className={styles.details}>
          <p className={styles.main}>
            {specialty} - {doctor}
          </p>
          <p className={styles.meta}>
            {location} - {time}
          </p>
          <a href="#appointment-details" className={styles.link}>
            Ver Detalles
          </a>
        </div>
      </div>
    </Card>
  );
}
