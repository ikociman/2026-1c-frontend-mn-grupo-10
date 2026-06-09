import { Shield, ArrowRight } from 'lucide-react';
import styles from './CheckupCard.module.css';

export default function CheckupCard() {
  return (
    <div className={styles.card}>
      <div>
        <div className={styles.iconWrapper}>
          <Shield size={20} />
        </div>
        <h3 className={styles.title}>Check-up Preventivo</h3>
        <p className={styles.description}>
          Tu historial indica que es momento de un chequeo general.
        </p>
      </div>
      <button type="button" className={styles.button}>
        Agendar ahora <ArrowRight size={16} />
      </button>
    </div>
  );
}