import { Calendar, Clock, MapPin, Trash2 } from 'lucide-react';
import styles from './AppointmentConfirmationItem.module.css';

const dateFmt = new Intl.DateTimeFormat('es-AR', {
  weekday: 'long',
  day: '2-digit',
  month: 'long',
  year: 'numeric',
});

const timeFmt = new Intl.DateTimeFormat('es-AR', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

const currencyFmt = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
});

function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function getCoverage(cost, procedureCost) {
  if (cost <= 0) return 'full';
  if (cost < procedureCost) return 'partial';
  return 'none';
}

export default function AppointmentConfirmationItem({ appointment, onRemove, disabled }) {
  const { doctor, dateHour, duration, headquarter, procedure, cost } = appointment;

  const start = new Date(dateHour);
  const end = new Date(start.getTime() + duration * 60000);

  const coverage = getCoverage(cost, procedure.cost);

  const badgeLabel =
    coverage === 'full'
      ? 'Cubierto por obra social'
      : coverage === 'partial'
        ? 'Cobertura parcial'
        : 'Sin cobertura';

  const badgeClass =
    coverage === 'full'
      ? styles.badgeFull
      : coverage === 'partial'
        ? styles.badgePartial
        : styles.badgeNone;

  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    doctor.name
  )}&background=1e3a8a&color=fff&size=128&bold=true`;

  const handleRemove = () => {
    if (onRemove) onRemove(appointment);
  };

  return (
    <article className={styles.item} aria-label={`Turno con ${doctor.name}, ${procedure.description}`}>
      <div className={styles.left}>
        <div className={styles.avatar}>
          <img
            className={styles.avatarImg}
            src={avatarUrl}
            alt={`Foto de ${doctor.name}`}
            loading="lazy"
          />
        </div>
        <div className={styles.info}>
          <h3 className={styles.doctorName}>{doctor.name}</h3>
          <p className={styles.procedure}>{procedure.description}</p>
          <div className={styles.metaRow}>
            <span className={styles.metaIcon} aria-hidden={true}>
              <Calendar size={18} />
            </span>
            <span>{capitalize(dateFmt.format(start))}</span>
          </div>
          <div className={styles.metaRow}>
            <span className={styles.metaIcon} aria-hidden={true}>
              <Clock size={18} />
            </span>
            <span>
              {timeFmt.format(start)} - {timeFmt.format(end)} ({duration} min)
            </span>
          </div>
          <div className={styles.metaRow}>
            <span className={styles.metaIcon} aria-hidden={true}>
              <MapPin size={18} />
            </span>
            <span>
              {headquarter.name} - {headquarter.address}
            </span>
          </div>
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.priceBlock}>
          <span className={styles.price}>{currencyFmt.format(cost)}</span>
          {coverage !== 'none' && (
            <span className={styles.listPrice}>
              {currencyFmt.format(procedure.cost)}
            </span>
          )}
          <span className={`${styles.badge} ${badgeClass}`}>{badgeLabel}</span>
        </div>
        <button
          type="button"
          className={styles.removeBtn}
          onClick={handleRemove}
          disabled={disabled}
          aria-label={`Quitar turno con ${doctor.name}`}
        >
          <Trash2 size={16} aria-hidden={true} />
          Quitar
        </button>
      </div>
    </article>
  );
}
