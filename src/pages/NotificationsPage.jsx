import { useState, useEffect } from 'react';
import { CheckCheck } from 'lucide-react';
import Header from '../components/ui/Header';
import Container from '../components/ui/Container';
import NotificationItem from '../components/ui/NotificationItem';
import NotificationItemSkeleton from '../components/ui/NotificationItemSkeleton';
import CheckupCard from '../components/ui/CheckupCard';
import Footer from '../components/ui/Footer';
import {
  NOTIFICATIONS_LIST,
  getUnreadCount,
} from '../constants/notifications';
import { getNotificationIcon } from '../utils/notificationIcons';
import styles from './NotificationsPage.module.css';

const NotificationsPage = () => {
  
  // state para cambiar entre las tabs
  const [activeTab, setActiveTab] = useState('unread');

  // agrego las notificaciones al use state para poder volver a renderizarlas en runtime
  const [notifications, setNotifications] = useState(NOTIFICATIONS_LIST);

  //state para renderizar los skeletons
  const [isLoading, setIsLoading] = useState(true);

  //TODO: terminar useEffect para que haga la request, la request solo debe pedir las notificaciones sin usar query params, que react se encargue de la logica de leidas / no leidas
  
  // Simulacion de carga
  useEffect(() => {
    const fetchNotificaciones = async () => {
      setIsLoading(true);
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setNotifications(NOTIFICATIONS_LIST);
      setIsLoading(false);
    };
  fetchNotificaciones();
  }, []);


  // Marcar todas como leidas
  const handleMarkAllAsRead = () => {
    const updatedNotifications = notifications.map(notif => ({
      ...notif,
      isUnread: false
    }));
    
    setNotifications(updatedNotifications);
    setActiveTab('read')

    // TODO: hacer la request
  };
  

  const filteredNotifications = notifications.filter((notif) => {
    if (activeTab === 'unread') {
      return notif.isUnread === true;
    } else {
      return notif.isUnread === false;
    }
  });

  const unreadCount = getUnreadCount(notifications);

  // esto es para crear los skeletons
  const fakeSkeletons = [1, 2, 3, 4];

  return (
    <div className={styles.appContainer}>
      <Header />
      
      <Container>
      <main className={styles.content}>
        <div className={styles.pageHeader}>
          <div>
            <h2>Notificaciones</h2>
            <p>Gestiona tus recordatorios, confirmaciones de citas y actualizaciones de tu historial médico.</p>
          </div>
            <button 
              type="button" 
              className={styles.markReadBtn}
              onClick={handleMarkAllAsRead}
              disabled={unreadCount === 0}
              style={{ opacity: unreadCount === 0 ? 0.5 : 1, cursor: unreadCount === 0 ? 'default' : 'pointer' }}
              >
              <CheckCheck size={16} />
              Marcar todas como leídas
            </button>
        </div>

        <div className={styles.tabsContainer}>
          <button 
              type="button" 
              className={`${styles.tab} ${activeTab === 'unread' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('unread')}>
              No leídas ({unreadCount})
            </button>
          <button 
              type="button" 
              className={`${styles.tab} ${activeTab === 'read' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('read')}>
              Leídas
            </button>
        </div>

     <div className={styles.notificationsList}>
            {isLoading ? (
              fakeSkeletons.map((num, index) => (
                <NotificationItemSkeleton key={num} isLast={index === fakeSkeletons.length - 1} />
              ))
            ) : filteredNotifications.length > 0 ? (
              filteredNotifications.map((notif, index) => (
                <NotificationItem
                  key={notif.id}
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
              <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
                No tienes notificaciones en esta bandeja.
              </div>
            )}
          </div>
          <div className={styles.cardsGrid}>
            <CheckupCard />
          </div>
      </main>

</Container>
      <Footer />
    </div>
  );
};

export default NotificationsPage;
