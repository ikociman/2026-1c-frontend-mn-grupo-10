import { useId } from 'react';
import { X, Check } from 'lucide-react';
import useFocusTrap from '@/hooks/useFocusTrap';
import DoctorSlotsList from './DoctorSlotsList';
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
  doctor,
  slot,
  onReset,
  onContinue
}) {
  const modalRef = useFocusTrap(isOpen, onClose);
  const titleId = useId();

  if (!isOpen) return null;

  const fechaFormateada = fecha?.toLocaleDateString('es-AR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const fechaCapitalizada = fechaFormateada 
    ? fechaFormateada.charAt(0).toUpperCase() + fechaFormateada.slice(1)
    : '';

  const showSummary = slot !== null;

  // Agrupar slots por doctor
  const slotsByDoctor = slots.reduce((acc, slot) => {
    const doctorId = slot.doctor.id;
    if (!acc[doctorId]) {
      acc[doctorId] = {
        doctor: slot.doctor,
        slots: []
      };
    }
    acc[doctorId].slots.push(slot);
    return acc;
  }, {});

  const doctorsList = Object.values(slotsByDoctor);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        ref={modalRef}
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <div className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {showSummary ? 'Resumen del turno' : 'Horarios disponibles'}
          </h2>
          <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Cerrar">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {showSummary ? (
          <>
            <div className={styles.summary}>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Sede</span>
                <span className={styles.summaryValue}>{slot.headquarter?.name || sede}</span>
              </div>
              {procedimiento && (
                <div className={styles.summaryItem}>
                  <span className={styles.summaryLabel}>Procedimiento</span>
                  <span className={styles.summaryValue}>{procedimiento}</span>
                </div>
              )}
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Doctor</span>
                <span className={styles.summaryValue}>{doctor?.name || slot.doctor.name}</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Fecha</span>
                <span className={styles.summaryValue}>{fechaCapitalizada}</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Hora</span>
                <span className={styles.summaryValue}>
                  {new Date(slot.dateHour).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
            <div className={styles.actions}>
              <button type="button" className={styles.btnSecondary} onClick={onReset}>
                Agendar otro turno
              </button>
              <button type="button" className={styles.btnPrimary} onClick={onContinue}>
                <Check size={18} aria-hidden="true" />
                Confirmar
              </button>
            </div>
          </>
        ) : (
          <>
            <p className={styles.fecha}>{fechaCapitalizada}</p>
            <div className={styles.content} aria-live="polite" aria-busy={isLoading}>
              {isLoading ? (
                <TimeSlotsSkeleton />
              ) : doctorsList.length > 0 ? (
                <DoctorSlotsList doctors={doctorsList} onSelect={onSelectSlot} />
              ) : (
                <p className={styles.empty}>No hay horarios disponibles para esta fecha.</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
