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
    <div className={styles.container}>
      <Calendar
        onChange={onChange}
        value={value}
        minDate={getTomorrow()}
        className={styles.calendar}
      />
    </div>
  );
}
