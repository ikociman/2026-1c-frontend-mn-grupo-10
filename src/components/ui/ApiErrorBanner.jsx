import { AlertTriangle } from "lucide-react";
import Button from "./Button";
import styles from "./ApiErrorBanner.module.css";

export default function ApiErrorBanner({ message, onRetry, onUseMock, isRetrying }) {
  return (
    <div className={styles.banner} role="alert">
      <div className={styles.iconWrapper}>
        <AlertTriangle size={20} aria-hidden="true" />
      </div>
      <div className={styles.content}>
        <p className={styles.title}>Error de conexión</p>
        <p className={styles.message}>{message || "No se pudo conectar con el servidor."}</p>
      </div>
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
  );
}
