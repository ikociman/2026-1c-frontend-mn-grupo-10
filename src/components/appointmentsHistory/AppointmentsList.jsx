import { CalendarX } from 'lucide-react';
import AppointmentItem from './AppointmentItem.jsx';
import AppointmentItemSkeleton from './AppointmentItemSkeleton.jsx';
import styles from './AppointmentsList.module.css';

const fakeSkeletons = [1, 2, 3];

const formatDateInfo = (isoDateString) => {
  const date = new Date(isoDateString);
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  return {
    day: date.getDate().toString().padStart(2, '0'),
    month: months[date.getMonth()],
    year: date.getFullYear().toString(),
    time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
  };
};

const mapStatus = (state) => {
  switch (state) {
    case 'RESERVED':
    case 'CONFIRMED':
      return 'upcoming';
    case 'AWAITING':
      return 'awaiting';
    case 'DONE': return 'completed';
    case 'CANCELED': return 'cancelled';
    default: return 'upcoming';
  }
};

const AppointmentsList = ({ isLoading, appointments, activeTab, onReviewClick }) => {
  if (isLoading) {
    return (
      <div className={styles.listContainer} role="region" aria-label="Cargando citas" aria-busy={true}>
        {fakeSkeletons.map((num, index) => (
          <AppointmentItemSkeleton key={num} isLast={index === fakeSkeletons.length - 1} />
        ))}
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <div className={styles.listContainer}>
        <div className={styles.emptyState}>
          <CalendarX size={48} className={styles.emptyIcon} aria-hidden={true} />
          <p>No tienes citas {activeTab === 'upcoming' ? 'programadas' : 'en tu historial'}.</p>
        </div>
      </div>
    );
  }

  return (
    <ul className={styles.listContainer} role="list">
      {appointments.map((apt, index) => {
        const dateInfo = formatDateInfo(apt.dateHour);
        return (
          <li key={apt.id}>
            <AppointmentItem
              doctor={apt.doctor.name}
              specialty={apt.procedure.description}
              type={apt.headquarter.name.toLowerCase().includes('virtual') ? 'Telemedicina' : 'Presencial'}
              day={dateInfo.day}
              month={dateInfo.month}
              year={dateInfo.year}
              time={dateInfo.time}
              location={`${apt.headquarter.name} - ${apt.headquarter.address}`}
              status={mapStatus(apt.state)}
              isLast={index === appointments.length - 1}
              onReviewClick={() => onReviewClick(apt)}
            />
          </li>
        );
      })}
    </ul>
  );
};

export default AppointmentsList;
