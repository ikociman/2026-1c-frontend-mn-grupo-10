import { Stethoscope, User, MapPin, Calendar, Info, Accessibility, HelpCircle, LoaderCircle } from 'lucide-react';
import styles from './AppointmentConfirmationSummary.module.css';

const AppointmentConfirmationSummary = ({
  specialtyCount,
  uniqueDoctors,
  uniqueLocations,
  dateRange,
  subtotal,
  coverage,
  total,
  onConfirm,
  isEmpty,
  isConfirming
}) => {
  return (
    <aside className={styles.summary} aria-label="Resumen de la compra">
      <div className={styles.summaryHeader}>
        <div className={styles.summaryIcon} aria-hidden={true}>
          <User size={20} />
        </div>
        <div className={styles.summaryTitles}>
          <h2>Resumen de selección</h2>
          <p>Turnos pre-seleccionados</p>
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.statRow}>
          <Stethoscope size={18} aria-hidden={true} />
          <span>Especialidades</span>
          <span className={styles.statValue}>{specialtyCount}</span>
        </div>
        <div className={styles.statRow}>
          <User size={18} aria-hidden={true} />
          <span>Doctores</span>
          <span className={styles.statValue}>{uniqueDoctors}</span>
        </div>
        <div className={styles.statRow}>
          <MapPin size={18} aria-hidden={true} />
          <span>Sedes</span>
          <span className={styles.statValue}>{uniqueLocations}</span>
        </div>
        <div className={styles.statRow}>
          <Calendar size={18} aria-hidden={true} />
          <span>Fechas</span>
          <span className={styles.statValue}>{dateRange}</span>
        </div>
      </div>

      <div className={styles.breakdown}>
        <div className={styles.breakdownRow}>
          <span>Subtotal</span>
          <span>{subtotal}</span>
        </div>
        <div className={`${styles.breakdownRow} ${styles.covered}`}>
          <span>Cobertura de la obra social</span>
          <span>-{coverage}</span>
        </div>
        <div className={`${styles.breakdownRow} ${styles.total}`}>
          <span>Total a pagar</span>
          <span>{total}</span>
        </div>
      </div>

      <div className={styles.notice}>
        <Info size={20} aria-hidden={true} />
        <p>Solo se puede cancelar hasta 1 hora antes del turno.</p>
      </div>

      <button
        type="button"
        className={styles.confirmBtn}
        onClick={onConfirm}
        disabled={isEmpty || isConfirming}
        aria-live="polite"
      >
        {isConfirming ? (
          <>
            <LoaderCircle size={18} className={styles.spinner} aria-hidden="true" />
            Confirmando…
          </>
        ) : (
          'Confirmar turnos'
        )}
      </button>

      <div className={styles.footerLinks} role="list">
        <span className={styles.footerLink} role="listitem">
          <Accessibility size={16} aria-hidden={true} />
          Accesibilidad
        </span>
        <span className={styles.footerLink} role="listitem">
          <HelpCircle size={16} aria-hidden={true} />
          Contacto
        </span>
      </div>
    </aside>
  );
};

export default AppointmentConfirmationSummary;
