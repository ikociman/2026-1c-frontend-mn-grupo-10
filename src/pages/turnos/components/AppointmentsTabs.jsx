import styles from './AppointmentsTabs.module.css';

const AppointmentsTabs = ({ activeTab, onTabChange }) => {
  const handleKeyDown = (event, nextTab) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    event.stopPropagation();
    onTabChange(nextTab);
    event.currentTarget.parentElement
      ?.querySelector(`[data-tab="${nextTab}"]`)
      ?.focus();
  };

  return (
    <div className={styles.tabsContainer} role="tablist" aria-label="Filtrar turnos">
      <button
        type="button"
        id="appointments-tab-upcoming"
        data-tab="upcoming"
        role="tab"
        aria-selected={activeTab === 'upcoming'}
        aria-controls="appointments-panel"
        className={`${styles.tab} ${activeTab === 'upcoming' ? styles.activeTab : ''}`}
        onClick={() => onTabChange('upcoming')}
        onKeyDown={(event) => handleKeyDown(event, 'past')}
      >
        Próximos
      </button>
      <button
        type="button"
        id="appointments-tab-past"
        data-tab="past"
        role="tab"
        aria-selected={activeTab === 'past'}
        aria-controls="appointments-panel"
        className={`${styles.tab} ${activeTab === 'past' ? styles.activeTab : ''}`}
        onClick={() => onTabChange('past')}
        onKeyDown={(event) => handleKeyDown(event, 'upcoming')}
      >
        Pasados
      </button>
    </div>
  );
};

export default AppointmentsTabs;
