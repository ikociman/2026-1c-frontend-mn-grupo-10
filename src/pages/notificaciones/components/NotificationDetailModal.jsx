import Modal from "@/components/modals/Modal";
import { formatFullDateTime } from "@/utils/notifications.js";
import styles from "./NotificationDetailModal.module.css";

export default function NotificationDetailModal({ notification, onClose }) {
  return (
    <Modal isOpen={Boolean(notification)} onClose={onClose} title={notification?.title}>
      {notification && (
        <div className={styles.body}>
          <p className={styles.message}>{notification.description}</p>
          <time className={styles.date}>{formatFullDateTime(notification.createdAt)}</time>
        </div>
      )}
    </Modal>
  );
}
