import { History } from 'lucide-react';
import styles from './PatientProfileCard.module.css'; // Ajusta la ruta

export default function PatientProfileCard() {
  return (
    <div className={styles.card}>
      <div className={styles.patientHeader}>
        <div className={styles.avatar}>ML</div>
        <div className={styles.patientTitles}>
          <h2>María López</h2>
          <p>42 años • Femenino</p>
        </div>
      </div>
      
      <div className={styles.patientDetails}>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>DNI</span>
          <span className={styles.detailValue}>34.567.890</span>
        </div>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>Cobertura</span>
          <span className={styles.healthInsuranceBadge}>OSDE 310</span>
        </div>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>Nro. Afiliado</span>
          <span className={styles.detailValue}>042398124-01</span>
        </div>
      </div>
      
      <button type="button" className={styles.historyBtn}>
        <History size={16} />
        Ver Historia Completa
      </button>
    </div>
  );
}