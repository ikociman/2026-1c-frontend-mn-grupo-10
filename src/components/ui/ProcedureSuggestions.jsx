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
          {procedure.nombre}
        </li>
      ))}
    </ul>
  );
}
