import {Link} from "react-router-dom"
import { History } from 'lucide-react';
import styles from './PatientProfileCard.module.css'; // Ajusta la ruta

export default function PatientProfileCard({ patient }) {
  
  // Opcional pero recomendado: un chequeo de seguridad por si los datos llegan vacíos
  if (!patient) return null; 

  return (
    <div className={styles.card}>
      <div className={styles.patientHeader}>
        <div className={styles.avatar}>{patient.initials}</div>
        <div className={styles.patientTitles}>
          <h2>{patient?.name}</h2>
          <p>{patient?.age} años • {patient?.gender}</p>
        </div>
      </div>
      
      <div className={styles.patientDetails}>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>DNI</span>
          <span className={styles.detailValue}>{patient?.dni}</span>
        </div>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>Cobertura</span>
          <span className={styles.healthInsuranceBadge}>{patient?.insurance}</span>
        </div>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>Nro. Afiliado</span>
          <span className={styles.detailValue}>{patient?.affiliateNumber}</span>
        </div>
      </div>
      <Link className={styles.historyBtn} to={"/" /*TODO completar ruta para redirigir */ }>
        <History size={16} />
        Ver Historia Completa
      </Link>
    </div>
  );
}