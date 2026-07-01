import { UserCircle } from 'lucide-react';
import styles from './DoctorSuggestions.module.css';

export default function DoctorSuggestions({ id, suggestions, onSelect }) {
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
    <ul id={id} className={styles.dropdown} aria-label="Doctores encontrados">
      {suggestions.map((doctor) => (
        <li
          key={doctor.id}
          className={styles.item}
        >
          <button
            type="button"
            className={styles.itemButton}
            onClick={() => onSelect(doctor)}
            onKeyDown={handleOptionKeyDown}
          >
            <UserCircle size={20} className={styles.avatar} aria-hidden="true" />
            <div className={styles.itemInfo}>
              <span className={styles.itemName}>{doctor.name}</span>
              <span className={styles.itemMeta}>{doctor.registration}</span>
            </div>
          </button>
        </li>
      ))}
    </ul>
  );
}
