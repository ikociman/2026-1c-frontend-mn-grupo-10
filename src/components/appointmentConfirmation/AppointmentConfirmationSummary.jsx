import { Stethoscope, User, MapPin, Calendar, Info, Accessibility, HelpCircle } from 'lucide-react';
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
  isEmpty
}) => {
  return (
    <aside className={styles.summary} aria-label="Resumen de la compra">
      <div className={styles.summaryHeader}>
        <div className={styles.summaryIcon}>
          <User size={20} />
        </div>
        <div className={styles.summaryTitles}>
          <h2>Resumen de selección</h2>
          <p>Turnos pre-seleccionados</p>
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.statRow}>
          <Stethoscope size={18} />
          <span>Especialidades</span>
          <span className={styles.statValue}>{specialtyCount}</span>
        </div>
        <div className={styles.statRow}>
          <User size={18} />
          <span>Doctores</span>
          <span className={styles.statValue}>{uniqueDoctors}</span>
        </div>
        <div className={styles.statRow}>
          <MapPin size={18} />
          <span>Sedes</span>
          <span className={styles.statValue}>{uniqueLocations}</span>
        </div>
        <div className={styles.statRow}>
          <Calendar size={18} />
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
        <Info size={20} />
        <p>Solo se puede cancelar hasta 1 hora antes del turno.</p>
      </div>

      <button
        type="button"
        className={styles.confirmBtn}
        onClick={onConfirm}
        disabled={isEmpty}
      >
        Confirmar turnos
      </button>

      <div className={styles.footerLinks}>
        <a className={styles.footerLink} href="#accessibility">
          <Accessibility size={16} />
          Accesibilidad
        </a>
        <a className={styles.footerLink} href="#contact">
          <HelpCircle size={16} />
          Contacto
        </a>
      </div>
    </aside>
  );
};

export default AppointmentConfirmationSummary;
