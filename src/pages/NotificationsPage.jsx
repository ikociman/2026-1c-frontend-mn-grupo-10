import { useState, useEffect } from 'react';
import { CheckCheck, Calendar, Briefcase, BellRing } from 'lucide-react';
import Header from '../components/ui/Header';
import Container from '../components/ui/Container';
import Footer from '../components/ui/Footer';

import NotificationItem from '../components/NotificationPage/NotificationItem';
import NotificationItemSkeleton from '../components/NotificationPage/NotificationItemSkeleton';
//import TelemedicineCard from '../components/NotificationPage/TelemedicineCard';
//import CheckupCard from '../components/NotificationPage/CheckupCard';
import styles from './NotificationsPage.module.css'; // Importamos el CSS


//TODO: borrar esto cuando se realice la request
const initialNotifications = [
    {
      id: 1,
      icon: <Calendar size={20} color="white" />,
      iconClass: 'bg-blue',
      title: 'Cita confirmada',
      description: 'Tu cita con el Dr. Alejandro Torres para Cardiología ha sido confirmada para el 12 de Octubre a las 10:00 AM.',
      time: 'Hace 10 min',
      isUnread: true,
    },
    {
      id: 2,
      icon: <Briefcase size={20} color="white" />,
      iconClass: 'bg-brown',
      title: 'Resultados disponibles',
      description: 'Tus análisis de laboratorio del día 05/10 ya están disponibles en tu portal de paciente.',
      time: 'Hace 2 horas',
      isUnread: true,
    },
    {
      id: 3,
      icon: <BellRing size={20} color="white" />,
      iconClass: 'bg-yellow',
      title: 'Recordatorio de Medicación',
      description: 'Es momento de tomar tu dosis de Enalapril 10mg. No olvides registrarla.',
      time: 'Hace 5 horas',
      isUnread: true,
    },
  ];

const NotificationsPage = () => {
  
  // state para cambiar entre las tabs
  const [activeTab, setActiveTab] = useState('unread');

  // agrego las notificaciones al use state para poder volver a renderizarlas en runtime
  const [notifications, setNotifications] = useState(initialNotifications);

  //state para renderizar los skeletons
  const [isLoading, setIsLoading] = useState(true);

  //TODO: terminar useEffect para que haga la request, la request solo debe pedir las notificaciones sin usar query params, que react se encargue de la logica de leidas / no leidas
  
  // Simulacion de carga
  useEffect(() => {
    const fetchNotificaciones = async () => {
      setIsLoading(true);
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setNotifications(initialNotifications);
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

  const unreadCount = notifications.filter(n => n.isUnread).length;

  // esto es para crear los skeletons
  const fakeSkeletons = [1, 2, 3, 4];

  return (
    <div className={styles.appContainer}>
      <Header />
      
      <Container>
      <main className={styles.content}>
        <div className={styles.pageHeader}>
          <div>
            <h1>Notificaciones</h1>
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
      {/* TODO: ver de agregar paginacion para las notificaciones*/}
            {isLoading ? (
              fakeSkeletons.map((num, index) => (
                <NotificationItemSkeleton key={num} isLast={index === fakeSkeletons.length - 1} />
              ))
            ) : filteredNotifications.length > 0 ? (
              filteredNotifications.map((notif, index) => (
                <NotificationItem 
                  key={notif.id}
                  {...notif}
                  isLast={index === filteredNotifications.length - 1}
                />
              ))
            ) : (
              <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
                No tienes notificaciones en esta bandeja.
              </div>
            )}
          </div>
      </main>

</Container>
      <Footer />
    </div>
  );
};

export default NotificationsPage;

/*

          <div className={styles.cardsGrid}>
            <TelemedicineCard />
            <CheckupCard />
          </div>

*/