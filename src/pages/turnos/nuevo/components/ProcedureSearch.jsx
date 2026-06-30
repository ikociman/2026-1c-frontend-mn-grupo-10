import { Search } from 'lucide-react';
import ProcedureSuggestions from './ProcedureSuggestions';
import styles from './ProcedureSearch.module.css';

export default function ProcedureSearch({ searchTerm, onSearchChange, suggestions, isLoading, onSelectProcedure }) {
  return (
    <div className={styles.container}>
      <div className={styles.inputWrapper}>
        <Search size={18} className={styles.icon} />
        <input
          type="text"
          className={styles.input}
          placeholder="Ej: Cardiología, Análisis de sangre..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {isLoading && <span className={styles.loading}>Buscando...</span>}
      </div>
      
      {suggestions.length > 0 && (
        <ProcedureSuggestions
          suggestions={suggestions}
          onSelect={onSelectProcedure}
        />
      )}
    </div>
  );
}
