import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import styles from './DatePicker.module.css';

export default function DatePicker({ value, onChange }) {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Seleccionar fecha</h3>
      <Calendar
        onChange={onChange}
        value={value}
        minDate={new Date()}
        className={styles.calendar}
      />
    </div>
  );
}
