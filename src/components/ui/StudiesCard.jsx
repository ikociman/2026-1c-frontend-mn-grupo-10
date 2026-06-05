import { FileText, FilePlus, Download, Trash2 } from 'lucide-react';
import styles from './StudiesCard.module.css';

export default function StudiesCard() {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeaderSpaceBetween}>
        <h3 className={styles.cardTitle}>
          <FileText size={18} className={styles.iconPrimary} />
          ESTUDIOS Y ÓRDENES
        </h3>
        <button type="button" className={styles.iconBtn}><FilePlus size={18} /></button>
      </div>
      
      <div className={styles.fileList}>
        <div className={styles.fileItem}>
          <div className={styles.fileName}>
            <FileText size={16} className={styles.iconMuted} />
            <span>Orden_Ecografia_Abdo...</span>
          </div>
          <div className={styles.fileActions}>
            <button type="button" className={styles.iconBtn}><Download size={16} /></button>
            <button type="button" className={styles.iconBtn}><Trash2 size={16} /></button>
          </div>
        </div>
        
        <div className={styles.fileItem}>
          <div className={styles.fileName}>
            <FileText size={16} className={styles.iconMuted} />
            <span>Laboratorio_Rutina.pdf</span>
          </div>
          <div className={styles.fileActions}>
            <button type="button" className={styles.iconBtn}><Download size={16} /></button>
            <button type="button" className={styles.iconBtn}><Trash2 size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}