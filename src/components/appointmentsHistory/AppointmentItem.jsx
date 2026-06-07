import { MapPin } from 'lucide-react';
import styles from './AppointmentItem.module.css';

export default function AppointmentItem({ 
  doctor, specialty, 
  day, month, year, time, location, 
  status, type, 
  isLast,
  onReviewClick
}) {
  
  const getStatusClass = (statusType) => {
    switch(statusType) {
      case 'upcoming': return styles.statusUpcoming;
      case 'completed': return styles.statusCompleted;
      case 'cancelled': return styles.statusCancelled;
      case 'awaiting': return styles.statusAwaiting;
      default: return styles.statusUpcoming;
    }
  };

  const statusLabels = {
    upcoming: 'Confirmada',
    completed: 'Asistió',
    cancelled: 'Cancelada',
    awaiting: 'Pendiente confirmacion'
  };

  return (
    <div className={`${styles.item} ${isLast ? styles.lastItem : ''}`}>
      <div className={styles.dateBox}>
        <span className={styles.dateFull}>{day} {month}, {year}</span>
        <span className={styles.dateTime}>{time}</span>
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.doctorName}>{doctor}</h3>
        <p className={styles.specialty}>{specialty} • {type}</p>
        <p className={styles.timeLocation}>
          <MapPin size={14} aria-hidden={true} /> {location}
        </p>
      </div>

      <div className={styles.statusWrapper}>
        <span className={`${styles.statusBadge} ${getStatusClass(status)}`}>
          {statusLabels[status] || status}
        </span>
        {status === 'awaiting' && (
          <button className={styles.reviewBtn} onClick={onReviewClick}>
            Revisar reprogramacion de turno
          </button>
        )}
      </div>
    </div>
  );
}