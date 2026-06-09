import Modal from "../modals/Modal";
import Button from "../ui/Button";
import styles from "./RescheduleReviewModal.module.css";

export default function RescheduleReviewModal({
  appointment,
  onAccept,
  onReject,
  onLater,
}) {
  if (!appointment) return null;

  const reason =
    appointment.historicalState?.length > 0
      ? appointment.historicalState[appointment.historicalState.length - 1].reason
      : "Cambio de horario propuesto por el profesional.";

  return (
    <Modal
      isOpen={Boolean(appointment)}
      onClose={onLater}
      title="Revisar reprogramación de turno"
    >
      <p className={styles.description}>El médico ha tenido que reprogramar su turno.</p>
      <p className={styles.description}>
        <strong>Razón:</strong> {reason}
      </p>
      <div className={styles.actions}>
        <Button type="button" variant="secondary" onClick={onLater}>
          Decidir luego
        </Button>
        <Button type="button" className={styles.rejectBtn} onClick={onReject}>
          Rechazar
        </Button>
        <Button type="button" onClick={onAccept}>
          Aceptar
        </Button>
      </div>
    </Modal>
  );
}
