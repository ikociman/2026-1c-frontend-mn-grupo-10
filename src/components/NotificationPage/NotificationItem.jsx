import styles from './NotificationItem.module.css';

export default function NotificationItem({ icon, iconClass, title, description, time, isUnread, isLast }) {
  const bgClass = iconClass === 'bg-blue' ? styles.bgBlue : 
                  iconClass === 'bg-brown' ? styles.bgBrown : 
                  iconClass === 'bg-yellow' ? styles.bgYellow : '';

  return (
    <div className={`${styles.item} ${isUnread ? styles.unread : ''} ${isLast ? styles.lastItem : ''}`}>
      <div className={styles.iconWrapper}>
        <div className={`${styles.icon} ${bgClass}`}>
          {icon}
        </div>
      </div>
      <div className={styles.content}>
        <div className={styles.header}>
          <h4 className={styles.title}>{title}</h4>
          <div className={styles.meta}>
            <span className={styles.time}>{time}</span>
            {isUnread && <span className={styles.unreadDot}></span>}
          </div>
        </div>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}