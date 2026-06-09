import { Link } from 'react-router-dom';
import {
  NOTIFICATIONS_LIST,
  getUnreadCount,
} from '../../constants/notifications';
import { getNotificationIcon } from '../../utils/notificationIcons';
import NotificationItem from '../NotificationPage/NotificationItem';
import styles from './Notifications.module.css';

const PREVIEW_LIMIT = 3;

export default function Notifications() {
  const unreadNotifications = NOTIFICATIONS_LIST.filter((n) => n.isUnread).slice(
    0,
    PREVIEW_LIMIT,
  );
  const unreadCount = getUnreadCount(NOTIFICATIONS_LIST);

  return (
    <Link to="/notifications" className={styles.link} aria-label="Ver todas las notificaciones">
      <article className={styles.card}>
        <header className={styles.header}>
          <h2 className={styles.title}>Notificaciones</h2>
          <span className={styles.badge}>{unreadCount} Nuevas</span>
        </header>

        <div className={styles.list}>
          {unreadNotifications.map((notif, index) => (
            <NotificationItem
              key={notif.id}
              id={notif.id}
              icon={getNotificationIcon(notif.iconType)}
              iconClass={notif.iconClass}
              title={notif.title}
              description={notif.description}
              time={notif.time}
              isUnread={notif.isUnread}
              isLast={index === unreadNotifications.length - 1}
            />
          ))}
        </div>
      </article>
    </Link>
  );
}
