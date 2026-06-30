import { useState, useEffect } from "react";
import { CheckCheck } from "lucide-react";
import PageLayout from "../components/layout/PageLayout";
import Container from "../components/ui/Container";
import {
  NotificationItem,
  NotificationItemSkeleton,
} from "../components/NotificationPage";
import {
  NOTIFICATIONS_LIST,
  getUnreadCount,
} from "../mocks/notifications.js";
import { getNotificationIcon } from "../utils/notificationIcons";
import { getNotifications, patchNotifications } from "../services/notificationsService.js";

import styles from "./NotificationsPage.module.css";

const NotificationsPage = () => {
  const [activeTab, setActiveTab] = useState("unread");
  const [notifications, setNotifications] = useState(NOTIFICATIONS_LIST);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchNotificaciones = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 2000));


      const resp = await getNotifications();

      console.log(resp)

      setNotifications(NOTIFICATIONS_LIST);
      setIsLoading(false);
    };

    fetchNotificaciones();
  }, []);

  const handleMarkAllAsRead = async () => {
    try {
      const unreadIds = notifications
        .filter((notif) => notif.isUnread === true)
        .map((notif) => notif.id);

      if (unreadIds.length === 0) {
        setActiveTab("read");
        return; 
      }

      await patchNotifications(unreadIds);

      setNotifications((current) =>
        current.map((notif) => ({ ...notif, isUnread: false }))
      );
      
      setActiveTab("read");

    } catch (error) {
      console.error("Error al marcar las notificaciones como leídas:", error);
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
    </PageLayout>
  );
};

export default NotificationsPage;
