import { AlertTriangle } from "lucide-react";
import Modal from "../modals/Modal";
import Button from "./Button";
import styles from "./ApiErrorModal.module.css";

export default function ApiErrorModal({ isOpen, onClose, message, onRetry, onUseMock, isRetrying }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Error de conexión">
      <div className={styles.body}>
        <div className={styles.iconWrapper}>
          <AlertTriangle size={32} aria-hidden="true" />
        </div>
        <p className={styles.message}>{message || "No se pudo conectar con el servidor."}</p>
        <div className={styles.actions}>
          <Button
            variant="primary"
            onClick={onRetry}
            disabled={isRetrying}
            className={styles.btn}
          >
            {isRetrying ? "Reintentando..." : "Reintentar"}
          </Button>
          {onUseMock && (
            <Button
              variant="secondary"
              onClick={onUseMock}
              className={styles.btn}
            >
              Usar datos de prueba
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
}
