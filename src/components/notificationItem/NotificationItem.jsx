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
  onClick,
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
  const descriptionId = `notification-description-${id}`;

  const handleKeyDown = (event) => {
    if (!onClick) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onClick();
    }
  };

  return (
    <article
      className={`${styles.item} ${isUnread ? styles.unread : ''} ${isLast ? styles.lastItem : ''} ${onClick ? styles.clickable : ''}`}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      tabIndex={onClick ? 0 : undefined}
      role={onClick ? 'button' : undefined}
      onClick={onClick}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.iconWrapper} aria-hidden="true">
        <div className={`${styles.icon} ${bgClass}`}>{icon}</div>
      </div>
      <div className={styles.content}>
        <div className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>

          <div className={styles.meta}>
            <time className={styles.time}>{time}</time>

            {isUnread && (
              <span className={styles.unreadDot} aria-hidden="true" />
            )}
            {isUnread && <span className="sr-only">No leída</span>}
          </div>
        </div>
        <p id={descriptionId} className={styles.description}>{description}</p>
      </div>
    </article>
  );
}
