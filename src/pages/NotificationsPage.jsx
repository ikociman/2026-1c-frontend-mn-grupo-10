import { useState } from 'react';
import { CheckCheck, Calendar, Briefcase, BellRing } from 'lucide-react';
import Header from '../components/ui/Header';
import Container from '../components/ui/Container';
import NotificationItem from '../components/ui/NotificationItem';
//import TelemedicineCard from '../components/ui/TelemedicineCard';
//import CheckupCard from '../components/ui/CheckupCard';
import Footer from '../components/ui/Footer';
import styles from './NotificationsPage.module.css'; // Importamos el CSS

const NotificationsPage = () => {
const [activeTab, setActiveTab] = useState('unread');

  const notifications = [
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
          <button className={styles.markReadBtn}>
            <CheckCheck size={16} />
            Marcar todas como leídas
          </button>
        </div>

        <div className={styles.tabsContainer}>
          <button 
              type="button" 
              className={`${styles.tab} ${activeTab === 'unread' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('unread')}>
              No leídas (3)
            </button>
          <button 
              type="button" 
              className={`${styles.tab} ${activeTab === 'read' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('read')}>
              Leídas
            </button>
        </div>

        <div className={styles.notificationsList}>
          {notifications.map((notif, index) => (
            <NotificationItem 
              key={notif.id}
              {...notif}
              isLast={index === notifications.length - 1}
            />
          ))}
        </div>


      </main>
</Container>
      <Footer />
    </div>
  );
};

export default NotificationsPage;

/*
        <div className="cards-grid">
          <TelemedicineCard />
          <CheckupCard />
        </div>

*/