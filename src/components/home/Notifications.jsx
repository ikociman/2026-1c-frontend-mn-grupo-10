import {
  NEW_NOTIFICATIONS_COUNT,
  NOTIFICATIONS,
} from '../../constants/notifications';
import { NotificationIcon } from '../icons/Icons';
import { Card } from '../ui';
import styles from './Notifications.module.css';

export default function Notifications() {
  return (
    <Card className={styles.card}>
      <header className={styles.header}>
        <h2 className={styles.title}>Notificaciones</h2>
        <span className={styles.badge}>{NEW_NOTIFICATIONS_COUNT} Nuevas</span>
      </header>

      <ul className={styles.list}>
        {NOTIFICATIONS.map(({ id, type, text }) => (
          <li key={id} className={styles.item}>
            <span className={`${styles.iconWrap} ${styles[type]}`}>
              <NotificationIcon type={type} width={16} height={16} />
            </span>
            <p className={styles.text}>{text}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
