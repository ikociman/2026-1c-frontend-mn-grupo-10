import styles from "./AppointmentStatusChip.module.css";

const statusClassByValue = {
  RESERVED: styles.statusWaiting,
  CONFIRMED: styles.statusInProgress,
  DONE: styles.statusDone,
  CANCELED: styles.statusCanceled,
};

const statusLabelByValue = {
  RESERVED: "En espera",
  CONFIRMED: "En consulta",
  DONE: "Realizado",
  CANCELED: "Cancelado",
};

export default function AppointmentStatusChip({ status }) {
  return (
    <span className={`${styles.statusChip} ${statusClassByValue[status] ?? ""}`}>
      {statusLabelByValue[status] ?? status}
    </span>
  );
}
