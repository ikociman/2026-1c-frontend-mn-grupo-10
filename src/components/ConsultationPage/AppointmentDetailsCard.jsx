import { Calendar, Stethoscope } from "lucide-react";
import AppointmentTypeTag from "../schedulerComponents/appointmentType/AppointmentTypeTag";
import styles from "./AppointmentDetailsCard.module.css";

export default function AppointmentDetailsCard({ appointment }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.sectionSubtitle}>DETALLES DEL TURNO ACTUAL</h3>

      <div className={styles.turnInfoGroup}>
        <Calendar size={18} className={styles.iconMuted} />
        <div>
          <p className={styles.infoTitle}>{appointment?.date}</p>
          <p className={styles.infoDesc}>
            {appointment?.time}
            {appointment?.type ? (
              <>
                {" "}
                • <AppointmentTypeTag type={appointment.type} />
              </>
            ) : null}
          </p>
        </div>
      </div>

      <div className={styles.turnInfoGroup}>
        <Stethoscope size={18} className={styles.iconMuted} />
        <div>
          <p className={styles.infoTitle}>Motivo de Consulta</p>
          <p className={styles.infoDesc}>{appointment?.reason}</p>
        </div>
      </div>
    </div>
  );
}
