import styles from './RescheduleReviewModal.module.css';

const RescheduleReviewModal = ({ appointment, onAccept, onReject, onLater }) => {
  const reason = appointment.historicalState && appointment.historicalState.length > 0
    ? appointment.historicalState[appointment.historicalState.length - 1].reason
    : "Cambio de horario propuesto por el profesional.";

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <h3>Revisar reprogramacion de turno</h3>
        <p>El medico ha tenido que reprogramar su turno.</p>
        <p><strong>Razón:</strong> {reason}</p>
        <div className={styles.modalActions}>
          <button className={styles.btnLater} onClick={onLater}>
            Decidir luego
          </button>
          <button className={styles.btnReject} onClick={onReject}>
            Rechazar
          </button>
          <button className={styles.btnAccept} onClick={onAccept}>
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
};

export default RescheduleReviewModal;
