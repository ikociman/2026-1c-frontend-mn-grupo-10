import { Check } from "lucide-react";
import styles from './NotificationItem.module.css';

export default function NotificationItem({
  id,
  icon,
  iconClass,
  title,
  description,
  time,
  isUnread,
  isLast,
  onMarkAsRead,
}) {
  const bgClass =
    iconClass === 'bg-blue'
      ? styles.bgBlue
      : iconClass === 'bg-brown'
        ? styles.bgBrown
        : iconClass === 'bg-yellow'
          ? styles.bgYellow
          : '';

  const titleId = `notification-title-${id}`;

  return (
    <article
      className={`${styles.item} ${isUnread ? styles.unread : ''} ${isLast ? styles.lastItem : ''}`}
      aria-labelledby={titleId}
      tabIndex={0}
    >
      <div className={styles.iconWrapper} aria-hidden="true">
        <div className={`${styles.icon} ${bgClass}`}>{icon}</div>
      </div>
      <div className={styles.content}>
        <div className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          
          {/* Contenedor derecho: Tiempo, punto azul y botón */}
          <div className={styles.meta}>
            <time className={styles.time}>{time}</time>
            
            {isUnread && (
              <span className={styles.unreadDot} aria-hidden="true" />
            )}
            {isUnread && <span className="sr-only">No leída</span>}

            {/* El botón ahora vive acá adentro */}
            {isUnread && onMarkAsRead && (
              <button
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  onMarkAsRead();
                }}
                className={styles.markReadButton}
                title="Marcar como leída"
                aria-label="Marcar como leída"
              >
                <Check size={16} strokeWidth={2.5} />
              </button>
            )}
          </div>
        </div>
        <p className={styles.description}>{description}</p>
      </div>
    </article>
  );
}