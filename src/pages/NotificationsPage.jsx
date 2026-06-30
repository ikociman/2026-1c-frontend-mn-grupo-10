import { useEffect, useState } from "react";
import { CheckCheck } from "lucide-react";
import PageLayout from "../components/layout/PageLayout";
import Container from "../components/ui/Container";
import {
  NotificationItem,
  NotificationItemSkeleton,
  NotificationDetailModal,
} from "../components/NotificationPage";
import {
  getNotifications,
  markNotificationsAsRead,
} from "../services/notificationsService";
import { getUnreadCount, mapApiNotification } from "../utils/notifications.js";
import { getNotificationIcon } from "../utils/notificationIcons";
import styles from "./NotificationsPage.module.css";

const NotificationsPage = () => {
  const [activeTab, setActiveTab] = useState("unread");
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedNotification, setSelectedNotification] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const fetchNotifications = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getNotifications();
        if (!cancelled) setNotifications(data.map(mapApiNotification));
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchNotifications();
    return () => { cancelled = true; };
  }, []);

  const handleMarkAllAsRead = async () => {
    const unreadIds = notifications.filter((notif) => notif.isUnread).map((notif) => notif.id);
    if (unreadIds.length === 0) return;

    try {
      await markNotificationsAsRead(unreadIds);
      setNotifications((current) =>
        current.map((notif) =>
          unreadIds.includes(notif.id) ? { ...notif, isUnread: false } : notif,
        ),
      );
      setActiveTab("read");
    } catch {
      setError(true);
    }
  };

  const handleMarkOneAsRead = async (id) => {
    try {
      await markNotificationsAsRead([id]);
      setNotifications((current) =>
        current.map((notif) => (notif.id === id ? { ...notif, isUnread: false } : notif)),
      );
    } catch {
      setError(true);
    }
  };

  const handleOpenNotification = (notif) => {
    setSelectedNotification(notif);
    if (notif.isUnread) {
      handleMarkOneAsRead(notif.id);
    }
  };

  const filteredNotifications = notifications.filter((notif) =>
    activeTab === "unread" ? notif.isUnread === true : notif.isUnread === false,
  );

  const unreadCount = getUnreadCount(notifications);
  const fakeSkeletons = [1, 2, 3, 4];

  return (
    <PageLayout>
      <Container>
        <main id="main-content" className={styles.mainContent}>
          <div className={styles.pageHeader}>
            <div>
              <h1 className={styles.pageTitle}>Notificaciones</h1>
              <p className={styles.pageDescription}>
                Gestiona tus recordatorios, confirmaciones de citas y actualizaciones de tu
                historial médico.
              </p>
            </div>
            <button
              type="button"
              className={styles.markReadBtn}
              onClick={handleMarkAllAsRead}
              disabled={unreadCount === 0}
              aria-label="Marcar todas las notificaciones como leídas"
            >
              <CheckCheck size={18} aria-hidden="true" />
              Marcar todas como leídas
            </button>
          </div>

          <div
            className={styles.tabsContainer}
            role="tablist"
            aria-label="Filtrar notificaciones"
          >
            <button
              type="button"
              role="tab"
              id="tab-unread"
              aria-selected={activeTab === "unread"}
              aria-controls="notifications-panel"
              tabIndex={activeTab === "unread" ? 0 : -1}
              className={`${styles.tab} ${activeTab === "unread" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("unread")}
            >
              No leídas ({unreadCount})
            </button>
            <button
              type="button"
              role="tab"
              id="tab-read"
              aria-selected={activeTab === "read"}
              aria-controls="notifications-panel"
              tabIndex={activeTab === "read" ? 0 : -1}
              className={`${styles.tab} ${activeTab === "read" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("read")}
            >
              Leídas
            </button>
          </div>

          <div
            id="notifications-panel"
            role="tabpanel"
            aria-labelledby={activeTab === "unread" ? "tab-unread" : "tab-read"}
            className={styles.notificationsList}
            aria-busy={isLoading}
            aria-live="polite"
          >
            {isLoading ? (
              fakeSkeletons.map((num, index) => (
                <NotificationItemSkeleton
                  key={num}
                  isLast={index === fakeSkeletons.length - 1}
                />
              ))
            ) : error ? (
              <p className={styles.emptyState} role="alert">
                No se pudieron cargar las notificaciones.
              </p>
            ) : filteredNotifications.length > 0 ? (
              filteredNotifications.map((notif, index) => (
                <NotificationItem
                  key={notif.id}
                  id={notif.id}
                  icon={getNotificationIcon(notif.iconType)}
                  iconClass={notif.iconClass}
                  title={notif.title}
                  description={notif.description}
                  time={notif.time}
                  isUnread={notif.isUnread}
                  isLast={index === filteredNotifications.length - 1}
                  onClick={() => handleOpenNotification(notif)}
                />
              ))
            ) : (
              <p className={styles.emptyState} role="status">
                No tienes notificaciones en esta bandeja.
              </p>
            )}
          </div>
        </main>
      </Container>

      <NotificationDetailModal
        notification={selectedNotification}
        onClose={() => setSelectedNotification(null)}
      />
    </PageLayout>
  );
};

export default NotificationsPage;
