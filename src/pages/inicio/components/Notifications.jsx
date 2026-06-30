import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/useAuth';
import { getNotifications } from '@/services/notificationsService';
import { getNotificationIcon } from '@/utils/notificationIcons';
import { getUnreadCount, mapApiNotification } from '@/utils/notifications';
import NotificationItemSkeleton from '@/components/notificationItem/NotificationItemSkeleton';
import NotificationItem from '@/components/notificationItem/NotificationItem';
import styles from './Notifications.module.css';

const PREVIEW_LIMIT = 3;
const SKELETON_ITEMS = [1, 2, 3];

export default function Notifications() {
  const { user } = useAuth();
  const userId = user?.user_id;
  const [isLoading, setIsLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const fetchNotifications = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getNotifications('UNREAD');
        if (!cancelled) setNotifications(data.map(mapApiNotification));
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchNotifications();
    return () => { cancelled = true; };
  }, [userId]);

  const unreadNotifications = notifications.slice(0, PREVIEW_LIMIT);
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
        {isLoading ? (
          SKELETON_ITEMS.map((num, index) => (
            <NotificationItemSkeleton
              key={num}
              isLast={index === SKELETON_ITEMS.length - 1}
            />
          ))
        ) : error ? (
          <p className={styles.errorText} role="alert">
            No se pudieron cargar las notificaciones.
          </p>
        ) : unreadNotifications.length === 0 ? (
          <p className={styles.emptyText}>No tenés notificaciones nuevas.</p>
        ) : (
          unreadNotifications.map((notif, index) => (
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
          ))
        )}
      </div>
    </article>
  );

  if (isLoading) {
    return <div className={styles.wrapper}>{content}</div>;
  }

  return (
    <Link to="/notificaciones" className={styles.link} aria-label="Ver todas las notificaciones">
      {content}
    </Link>
  );
}
