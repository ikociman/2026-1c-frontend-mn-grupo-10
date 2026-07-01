import { Clock, DollarSign } from 'lucide-react';
import styles from './ProcedureSuggestions.module.css';

export default function ProcedureSuggestions({ id, suggestions, onSelect }) {
  const handleOptionKeyDown = (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;

    event.preventDefault();

    const options = Array.from(event.currentTarget.closest('ul').querySelectorAll('button'));
    const currentIndex = options.indexOf(event.currentTarget);
    const direction = event.key === 'ArrowDown' ? 1 : -1;
    const nextIndex = (currentIndex + direction + options.length) % options.length;

    options[nextIndex]?.focus();
  };

  return (
    <ul id={id} className={styles.dropdown} aria-label="Procedimientos encontrados">
      {suggestions.map((procedure) => (
        <li
          key={procedure.id}
          className={styles.item}
        >
          <button
            type="button"
            className={styles.itemButton}
            onClick={() => onSelect(procedure)}
            onKeyDown={handleOptionKeyDown}
          >
            <span className={styles.itemName}>{procedure.name}</span>
            <div className={styles.itemMeta}>
              <span className={styles.metaItem}>
                <Clock size={12} aria-hidden="true" />
                {procedure.durationMinutes} min
              </span>
              <span className={styles.metaItem}>
                <DollarSign size={12} aria-hidden="true" />
                ${procedure.cost}
              </span>
            </div>
          </button>
        </li>
      ))}
    </ul>
  );
}
