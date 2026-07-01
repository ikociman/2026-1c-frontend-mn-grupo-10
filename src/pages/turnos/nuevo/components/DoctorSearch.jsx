import { useId, useRef } from 'react';
import { Search } from 'lucide-react';
import DoctorSuggestions from './DoctorSuggestions';
import styles from './DoctorSearch.module.css';

export default function DoctorSearch({ searchTerm, onSearchChange, suggestions, isLoading, onSelectDoctor }) {
  const suggestionsId = useId();
  const containerRef = useRef(null);

  const handleInputKeyDown = (event) => {
    if (event.key !== 'ArrowDown' || suggestions.length === 0) return;

    event.preventDefault();
    containerRef.current?.querySelector('button')?.focus();
  };

  return (
    <div ref={containerRef} className={styles.container}>
      <div className={styles.inputWrapper}>
        <Search size={18} className={styles.icon} aria-hidden="true" />
        <input
          type="text"
          className={styles.input}
          placeholder="Ej: Dr. Juan Perez, Dra. Maria Gomez..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={handleInputKeyDown}
          role="combobox"
          aria-label="Buscar doctor"
          aria-autocomplete="list"
          aria-expanded={suggestions.length > 0}
          aria-controls={suggestions.length > 0 ? suggestionsId : undefined}
        />
        {isLoading && <span className={styles.loading}>Buscando...</span>}
      </div>
      
      {suggestions.length > 0 && (
        <DoctorSuggestions
          id={suggestionsId}
          suggestions={suggestions}
          onSelect={onSelectDoctor}
        />
      )}
    </div>
  );
}
