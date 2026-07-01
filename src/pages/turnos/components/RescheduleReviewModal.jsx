import Modal from "@/components/modals/Modal";
import Button from "@/components/ui/Button";
import styles from "./RescheduleReviewModal.module.css";

export default function RescheduleReviewModal({
  appointment,
  onAccept,
  onReject,
  onLater,
  actionInProgress,
}) {
  if (!appointment) return null;

  const isSubmitting = Boolean(actionInProgress);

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
      <div className={styles.actions} aria-busy={isSubmitting}>
        <Button
          type="button"
          className={styles.rejectBtn}
          onClick={onReject}
          disabled={isSubmitting}
        >
          {actionInProgress === "reject" ? "Rechazando..." : "Rechazar"}
        </Button>
        <Button type="button" onClick={onAccept} disabled={isSubmitting}>
          {actionInProgress === "accept" ? "Aceptando..." : "Aceptar"}
        </Button>
      </div>
    </Modal>
  );
}
