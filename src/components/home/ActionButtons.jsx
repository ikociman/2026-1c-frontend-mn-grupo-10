import { QUICK_ACTIONS } from '../../constants/quickActions';
import { QuickActionIcon } from '../icons/Icons';
import { Card } from '../ui';
import styles from './ActionButtons.module.css';

export default function ActionButtons() {
  return (
    <div className={styles.grid} role="list" aria-label="Acciones rápidas">
      {QUICK_ACTIONS.map(({ id, label, icon }) => (
        <button
          key={id}
          type="button"
          className={styles.action}
          role="listitem"
          aria-label={label}
        >
          <Card className={styles.card}>
            <QuickActionIcon name={icon} className={styles.icon} />
            <span className={styles.label}>{label}</span>
          </Card>
        </button>
      ))}
    </div>
  );
}
