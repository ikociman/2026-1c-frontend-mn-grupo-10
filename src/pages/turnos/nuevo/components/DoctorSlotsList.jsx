import { MapPin } from 'lucide-react';
import styles from './DoctorSlotsList.module.css';

export default function DoctorSlotsList({ doctors, onSelect }) {
  return (
    <div className={styles.list}>
      {doctors.map(({ doctor, slots }) => {
        const slotsByHeadquarter = slots.reduce((acc, slot) => {
          const hqId = slot.headquarter?.id || 'unknown';
          if (!acc[hqId]) {
            acc[hqId] = {
              headquarter: slot.headquarter,
              slots: []
            };
          }
          acc[hqId].slots.push(slot);
          return acc;
        }, {});

        const headquartersList = Object.values(slotsByHeadquarter);

        return (
          <div key={doctor.id} className={styles.doctorSection}>
            <div className={styles.doctorHeader}>
              <h3 className={styles.doctorName}>{doctor.name}</h3>
              <span className={styles.registration}>{doctor.registration}</span>
            </div>
            {headquartersList.map(({ headquarter, slots: hqSlots }) => (
              <div key={headquarter?.id || 'unknown'} className={styles.headquarterSection}>
                <div className={styles.headquarterLabel}>
                  <MapPin size={14} className={styles.headquarterIcon} aria-hidden="true" />
                  <span>{headquarter?.name || 'Sede desconocida'}</span>
                </div>
                <div className={styles.slotsGrid}>
                  {hqSlots
                    .sort((a, b) => new Date(a.dateHour) - new Date(b.dateHour))
                    .map((slot) => (
                      <button
                        key={`${slot.doctor.id}-${slot.headquarter?.id}-${slot.dateHour}`}
                        className={styles.slot}
                        onClick={() => onSelect(slot)}
                        aria-label={`Seleccionar horario ${new Date(slot.dateHour).toLocaleTimeString('es-AR', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })} con ${doctor.name} en ${headquarter?.name || 'sede desconocida'}`}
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
      })}
    </div>
  );
}
