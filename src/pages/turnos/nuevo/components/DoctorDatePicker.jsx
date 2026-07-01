import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import styles from './DoctorDatePicker.module.css';

const WEEK_DAY_MAP = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

const getTomorrow = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  return tomorrow;
};

export default function DoctorDatePicker({ value, onChange, availabilities, headquarterId }) {
  const getAvailableWeekDays = () => {
    if (!availabilities || !headquarterId) return [];
    return availabilities
      .filter((a) => a.headquarterId === headquarterId)
      .map((a) => a.weekDay);
  };

  const availableWeekDays = getAvailableWeekDays();

  const tileClassName = ({ date, view }) => {
    if (view !== 'month') return null;
    const dayOfWeek = WEEK_DAY_MAP[date.getDay()];
    if (availableWeekDays.includes(dayOfWeek)) {
      return styles.availableDay;
    }
    return null;
  };

  return (
    <div className={styles.container} aria-label="Elegí fecha disponible">
      <Calendar
        onChange={onChange}
        value={value}
        minDate={getTomorrow()}
        className={styles.calendar}
        tileClassName={tileClassName}
        prevAriaLabel="Mes anterior"
        nextAriaLabel="Mes siguiente"
        prev2AriaLabel="Año anterior"
        next2AriaLabel="Año siguiente"
      />
      {availableWeekDays.length > 0 && (
        <div className={styles.legend}>
          <span className={styles.legendDot} aria-hidden="true" />
          <span className={styles.legendText}>Días disponibles</span>
        </div>
      )}
    </div>
  );
}
