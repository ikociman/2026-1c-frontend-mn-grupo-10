import styles from "./AppointmentStatusChip.module.css";

const statusClassByValue = {
  "En espera": styles.statusWaiting,
  "En consulta": styles.statusInProgress,
  Realizado: styles.statusDone,
  Cancelado: styles.statusCanceled,
};

export default function AppointmentStatusChip({ status }) {
  return (
    <span className={`${styles.statusChip} ${statusClassByValue[status] ?? ""}`}>
      {status}
    </span>
  );
}
