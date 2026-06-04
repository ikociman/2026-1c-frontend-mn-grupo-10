import { X, Check } from 'lucide-react';
import TimeSlotsGrid from './TimeSlotsGrid';
import TimeSlotsSkeleton from './TimeSlotsSkeleton';
import styles from './TimeSlotsModal.module.css';

export default function TimeSlotsModal({ 
  isOpen, 
  onClose, 
  fecha, 
  slots, 
  isLoading, 
  onSelectSlot,
  sede,
  procedimiento,
  slot,
  onReset,
  onContinue
}) {
  if (!isOpen) return null;

  const fechaFormateada = fecha?.toLocaleDateString('es-AR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const showSummary = slot !== null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            {showSummary ? 'Resumen de reserva' : 'Horarios disponibles'}
          </h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Cerrar">
            <X size={20} />
          </button>
        </div>

        {showSummary ? (
          <>
            <div className={styles.summary}>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Sede</span>
                <span className={styles.summaryValue}>{sede}</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Procedimiento</span>
                <span className={styles.summaryValue}>{procedimiento}</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Fecha</span>
                <span className={styles.summaryValue}>{fechaFormateada}</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Hora</span>
                <span className={styles.summaryValue}>{slot.hora}</span>
              </div>
            </div>
            <div className={styles.actions}>
              <button className={styles.btnSecondary} onClick={onReset}>
                Realizar otra reserva
              </button>
              <button className={styles.btnPrimary} onClick={onContinue}>
                <Check size={18} />
                Continuar
              </button>
            </div>
          </>
        ) : (
          <>
            <p className={styles.fecha}>{fechaFormateada}</p>
            <div className={styles.content}>
              {isLoading ? (
                <TimeSlotsSkeleton />
              ) : (
                <TimeSlotsGrid slots={slots} onSelect={onSelectSlot} />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
