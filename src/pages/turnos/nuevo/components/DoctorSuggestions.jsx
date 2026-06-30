import { UserCircle } from 'lucide-react';
import styles from './DoctorSuggestions.module.css';

export default function DoctorSuggestions({ suggestions, onSelect }) {
  return (
    <ul className={styles.dropdown}>
      {suggestions.map((doctor) => (
        <li
          key={doctor.id}
          className={styles.item}
          onMouseDown={() => onSelect(doctor)}
        >
          <div className={styles.itemContent}>
            <UserCircle size={20} className={styles.avatar} />
            <div className={styles.itemInfo}>
              <span className={styles.itemName}>{doctor.name}</span>
              <span className={styles.itemMeta}>{doctor.registration}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
