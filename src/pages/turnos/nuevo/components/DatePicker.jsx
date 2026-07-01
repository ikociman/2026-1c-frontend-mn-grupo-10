import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import styles from './DatePicker.module.css';

const getTomorrow = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  return tomorrow;
};

export default function DatePicker({ value, onChange }) {
  return (
    <div className={styles.container} aria-label="Elegí fecha y horario">
      <Calendar
        onChange={onChange}
        value={value}
        minDate={getTomorrow()}
        className={styles.calendar}
        prevAriaLabel="Mes anterior"
        nextAriaLabel="Mes siguiente"
        prev2AriaLabel="Año anterior"
        next2AriaLabel="Año siguiente"
      />
    </div>
  );
}
