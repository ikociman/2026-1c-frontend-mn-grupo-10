import { Calendar, Stethoscope } from 'lucide-react';
import styles from './AppointmentDetailsCard.module.css';

export default function AppointmentDetailsCard() {
  return (
    <div className={styles.card}>
      <h3 className={styles.sectionSubtitle}>DETALLES DEL TURNO ACTUAL</h3>
      
      <div className={styles.turnInfoGroup}>
        <Calendar size={18} className={styles.iconMuted} />
        <div>
          <p className={styles.infoTitle}>24 de Octubre, 2023</p>
          <p className={styles.infoDesc}>14:30 hs • Presencial</p>
        </div>
      </div>
      
      <div className={styles.turnInfoGroup}>
        <Stethoscope size={18} className={styles.iconMuted} />
        <div>
          <p className={styles.infoTitle}>Motivo de Consulta</p>
          <p className={styles.infoDesc}>
            Dolor abdominal agudo en el cuadrante superior derecho, acompañado de náuseas. Evolución de 48 horas.
          </p>
        </div>
      </div>
    </div>
  );
}