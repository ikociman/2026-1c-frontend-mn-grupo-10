import styles from './TimeSlotsSkeleton.module.css';

export default function TimeSlotsSkeleton() {
  const fakeSlots = [1, 2, 3, 4, 5, 6, 7, 8];
  
  return (
    <div className={styles.grid}>
      {fakeSlots.map((num) => (
        <div key={num} className={styles.skeleton} />
      ))}
    </div>
  );
}
