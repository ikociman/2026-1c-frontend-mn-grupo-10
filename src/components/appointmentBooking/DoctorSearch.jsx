import { Search } from 'lucide-react';
import DoctorSuggestions from './DoctorSuggestions';
import styles from './DoctorSearch.module.css';

export default function DoctorSearch({ searchTerm, onSearchChange, suggestions, isLoading, onSelectDoctor }) {
  return (
    <div className={styles.container}>
      <div className={styles.inputWrapper}>
        <Search size={18} className={styles.icon} />
        <input
          type="text"
          className={styles.input}
          placeholder="Ej: Dr. Juan Perez, Dra. Maria Gomez..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {isLoading && <span className={styles.loading}>Buscando...</span>}
      </div>
      
      {suggestions.length > 0 && (
        <DoctorSuggestions
          suggestions={suggestions}
          onSelect={onSelectDoctor}
        />
      )}
    </div>
  );
}
