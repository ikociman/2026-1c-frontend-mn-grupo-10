import { Pill, Plus } from 'lucide-react';
import styles from './PrescriptionsCard.module.css';

export default function PrescriptionsCard() {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeaderSpaceBetween}>
        <h3 className={styles.cardTitle}>
          <Pill size={18} className={styles.iconPrimary} />
          RECETAS
        </h3>
        <button type="button" className={styles.iconBtn}><Plus size={18} /></button>
      </div>
      
      <div className={styles.emptyStateDashed}>
        <div className={styles.emptyStateIcon}><Plus size={20} /></div>
        <p>No hay medicamentos recetados en esta consulta.</p>
        <button type="button" className={styles.createTextBtn}>Crear nueva receta</button>
      </div>
    </div>
  );
}