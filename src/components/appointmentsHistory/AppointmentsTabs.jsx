import styles from './AppointmentsTabs.module.css';

const AppointmentsTabs = ({ activeTab, onTabChange }) => {
  return (
    <div className={styles.tabsContainer}>
      <button
        type="button"
        className={`${styles.tab} ${activeTab === 'upcoming' ? styles.activeTab : ''}`}
        onClick={() => onTabChange('upcoming')}
      >
        Próximas
      </button>
      <button
        type="button"
        className={`${styles.tab} ${activeTab === 'past' ? styles.activeTab : ''}`}
        onClick={() => onTabChange('past')}
      >
        Pasadas
      </button>
    </div>
  );
};

export default AppointmentsTabs;
