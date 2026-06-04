import styles from './SedeCard.module.css';

export default function SedeCard({ nombre }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.nombre}>{nombre}</h3>
    </div>
  );
}
