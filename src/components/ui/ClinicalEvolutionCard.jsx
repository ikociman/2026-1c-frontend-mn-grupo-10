import { Activity, List, Mic } from 'lucide-react';
import styles from './ClinicalEvolutionCard.module.css';

export default function ClinicalEvolutionCard() {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>
          <Activity size={20} className={styles.iconPrimary} />
          Evolución Clínica
        </h3>
      </div>
      
      <textarea 
        className={styles.evolutionTextarea}
        placeholder="Ingrese las observaciones, examen físico y diagnóstico..."
      ></textarea>
      
      <div className={styles.editorToolbar}>
        <div className={styles.editorIcons}>
          <button type="button" className={styles.iconBtn}><List size={18} /></button>
          <button type="button" className={styles.iconBtn}><Mic size={18} /></button>
        </div>
        <button type="button" className={styles.saveBtn}>
          Guardar Evolución
        </button>
      </div>

      <div className={styles.lastVisitSection}>
        <h4 className={styles.lastVisitTitle}>ÚLTIMA VISITA (HACE 3 MESES)</h4>
        <blockquote className={styles.lastVisitQuote}>
          "Paciente acude a control de rutina. Laboratorio dentro de parámetros normales. Se indica continuar con dieta baja en sodio y actividad física regular."
        </blockquote>
      </div>
    </div>
  );
}