import { Clock, Edit3, MapPin, Trash2 } from "lucide-react";
import styles from "./AvailabilityItem.module.css";

function formatTime(time) {
  return time.slice(0, 5);
}

export default function AvailabilityItem({ availability, headquarter, onEdit, onDelete }) {
  const scheduleLabel = `${formatTime(availability.startTime)} a ${formatTime(availability.endTime)} en ${headquarter?.name ?? "sede no encontrada"}`;

  return (
    <article className={styles.item}>
      <div className={styles.left}>
        <div className={styles.timeIcon} aria-hidden={true}>
          <Clock size={24} />
        </div>
        <div className={styles.info}>
          <strong className={styles.timeText}>
            {formatTime(availability.startTime)} - {formatTime(availability.endTime)}
          </strong>
          <span className={styles.location}>
            <MapPin size={16} aria-hidden={true} />
            {headquarter?.name ?? "Sede no encontrada"}
            {headquarter?.address ? ` - ${headquarter.address}` : ""}
          </span>
        </div>
      </div>

      <div className={styles.actions}>
        <button type="button" className={styles.editBtn} onClick={onEdit} aria-label={`Editar franja de ${scheduleLabel}`}>
          <Edit3 size={16} aria-hidden={true} />
        </button>
        <button type="button" className={styles.deleteBtn} onClick={onDelete} aria-label={`Eliminar franja de ${scheduleLabel}`}>
          <Trash2 size={16} aria-hidden={true} />
        </button>
      </div>
    </article>
  );
}
