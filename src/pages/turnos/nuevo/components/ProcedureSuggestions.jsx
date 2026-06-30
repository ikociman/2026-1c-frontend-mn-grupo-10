import { Clock, DollarSign } from 'lucide-react';
import styles from './ProcedureSuggestions.module.css';

export default function ProcedureSuggestions({ suggestions, onSelect }) {
  return (
    <ul className={styles.dropdown}>
      {suggestions.map((procedure) => (
        <li
          key={procedure.id}
          className={styles.item}
          onMouseDown={() => onSelect(procedure)}
        >
          <div className={styles.itemContent}>
            <span className={styles.itemName}>{procedure.name}</span>
            <div className={styles.itemMeta}>
              <span className={styles.metaItem}>
                <Clock size={12} />
                {procedure.durationMinutes} min
              </span>
              <span className={styles.metaItem}>
                <DollarSign size={12} />
                ${procedure.cost}
              </span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
