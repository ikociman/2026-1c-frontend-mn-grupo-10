import { useNavigate } from "react-router-dom";
import Modal from "@/components/modals/Modal";
import Button from "@/components/ui/Button";
import { formatFullDateTime } from "@/utils/notifications.js";
import { getNotificationIcon } from "@/utils/notificationIcons";
import styles from "./NotificationDetailModal.module.css";

const ICON_BG_CLASS = {
  "bg-blue": styles.bgBlue,
  "bg-brown": styles.bgBrown,
  "bg-yellow": styles.bgYellow,
};

export default function NotificationDetailModal({ notification, onClose }) {
  const navigate = useNavigate();

  const title = notification && (
    <div className={styles.titleRow}>
      <span
        className={`${styles.iconBadge} ${ICON_BG_CLASS[notification.iconClass] ?? ""}`}
        aria-hidden="true"
      >
        {getNotificationIcon(notification.iconType)}
      </span>
      <span className={styles.titleText}>{notification.title}</span>
    </div>
  );

  const handleGoToAppointment = () => {
    onClose();
    navigate("/turnos");
  };

  return (
    <Modal isOpen={Boolean(notification)} onClose={onClose} title={title}>
      {notification && (
        <div className={styles.body}>
          <p className={styles.message}>{notification.description}</p>
          <time className={styles.date}>{formatFullDateTime(notification.createdAt)}</time>

          {notification.type === "reschedule_proposed" && (
            <div className={styles.actions}>
              <Button type="button" onClick={handleGoToAppointment}>
                Revisar propuesta
              </Button>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}
