import { useId, useRef } from 'react';
import { Search } from 'lucide-react';
import ProcedureSuggestions from './ProcedureSuggestions';
import styles from './ProcedureSearch.module.css';

export default function ProcedureSearch({ searchTerm, onSearchChange, suggestions, isLoading, onSelectProcedure }) {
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
          placeholder="Ej: Cardiología, Análisis de sangre..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={handleInputKeyDown}
          role="combobox"
          aria-label="Buscar procedimiento"
          aria-autocomplete="list"
          aria-expanded={suggestions.length > 0}
          aria-controls={suggestions.length > 0 ? suggestionsId : undefined}
        />
        {isLoading && <span className={styles.loading}>Buscando...</span>}
      </div>
      
      {suggestions.length > 0 && (
        <ProcedureSuggestions
          id={suggestionsId}
          suggestions={suggestions}
          onSelect={onSelectProcedure}
        />
      )}
    </div>
  );
}
