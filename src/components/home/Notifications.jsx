import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  NOTIFICATIONS_LIST,
  getUnreadCount,
} from '../../constants/notifications';
import { getNotificationIcon } from '../../utils/notificationIcons';
import { NotificationItemSkeleton } from '../NotificationPage';
import NotificationItem from '../NotificationPage/NotificationItem';
import styles from './Notifications.module.css';

const PREVIEW_LIMIT = 3;
const SKELETON_ITEMS = [1, 2, 3];

export default function Notifications() {
  const [isLoading, setIsLoading] = useState(true);
  const [notifications, setNotifications] = useState(NOTIFICATIONS_LIST);

  useEffect(() => {
    const fetchNotifications = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setNotifications(NOTIFICATIONS_LIST);
      setIsLoading(false);
    };

    fetchNotifications();
  }, []);

  const unreadNotifications = notifications.filter((n) => n.isUnread).slice(0, PREVIEW_LIMIT);
  const unreadCount = getUnreadCount(notifications);

  const content = (
    <article className={styles.card}>
      <header className={styles.header}>
        <h2 className={styles.title}>Notificaciones</h2>
        {isLoading ? (
          <span className={`${styles.badgeSkeleton} ${styles.pulse}`} aria-hidden="true" />
        ) : (
          <span className={styles.badge}>{unreadCount} Nuevas</span>
        )}
      </header>

      <div
        className={styles.list}
        aria-busy={isLoading}
        aria-live="polite"
        aria-label={isLoading ? 'Cargando notificaciones' : undefined}
      >
        {isLoading
          ? SKELETON_ITEMS.map((num, index) => (
              <NotificationItemSkeleton
                key={num}
                isLast={index === SKELETON_ITEMS.length - 1}
              />
            ))
          : unreadNotifications.map((notif, index) => (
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
  );

  if (isLoading) {
    return <div className={styles.wrapper}>{content}</div>;
  }

  return (
    <Link to="/notifications" className={styles.link} aria-label="Ver todas las notificaciones">
      {content}
    </Link>
  );
}
