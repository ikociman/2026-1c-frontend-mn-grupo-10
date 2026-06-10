import styles from './DoctorSlotsList.module.css';

export default function DoctorSlotsList({ doctors, onSelect }) {
  return (
    <div className={styles.list}>
      {doctors.map(({ doctor, slots }) => (
        <div key={doctor.id} className={styles.doctorSection}>
          <div className={styles.doctorHeader}>
            <h3 className={styles.doctorName}>{doctor.name}</h3>
            <span className={styles.registration}>{doctor.registration}</span>
          </div>
          <div className={styles.slotsGrid}>
            {slots
              .sort((a, b) => new Date(a.dateHour) - new Date(b.dateHour))
              .map((slot) => (
                <button
                    key={`${slot.doctor.id}-${slot.dateHour}`}
                    className={styles.slot}
                    onClick={() => onSelect(slot)}
                >
                  {new Date(slot.dateHour).toLocaleTimeString('es-AR', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </button>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
