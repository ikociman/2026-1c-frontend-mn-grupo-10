import styles from './AppointmentsTabs.module.css';

const AppointmentsTabs = ({ activeTab, onTabChange }) => {
  return (
    <div className={styles.tabsContainer} role="tablist">
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'upcoming'}
        className={`${styles.tab} ${activeTab === 'upcoming' ? styles.activeTab : ''}`}
        onClick={() => onTabChange('upcoming')}
      >
        Próximas
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'past'}
        className={`${styles.tab} ${activeTab === 'past' ? styles.activeTab : ''}`}
        onClick={() => onTabChange('past')}
      >
        Pasadas
      </button>
    </div>
  );
};

export default AppointmentsTabs;
