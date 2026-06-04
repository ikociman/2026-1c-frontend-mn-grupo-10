import { X } from 'lucide-react';
import TimeSlotsGrid from './TimeSlotsGrid';
import TimeSlotsSkeleton from './TimeSlotsSkeleton';
import styles from './TimeSlotsModal.module.css';

export default function TimeSlotsModal({ isOpen, onClose, fecha, slots, isLoading, onSelectSlot }) {
  if (!isOpen) return null;

  const fechaFormateada = fecha?.toLocaleDateString('es-AR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>Horarios disponibles</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Cerrar">
            <X size={20} />
          </button>
        </div>
        <p className={styles.fecha}>{fechaFormateada}</p>
        
        <div className={styles.content}>
          {isLoading ? (
            <TimeSlotsSkeleton />
          ) : (
            <TimeSlotsGrid slots={slots} onSelect={onSelectSlot} />
          )}
        </div>
      </div>
    </div>
  );
}
