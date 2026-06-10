import styles from './SedeCard.module.css';

export default function SedeCard({ name }) {
    return (
        <div className={styles.card}>
            <h3 className={styles.nombre}>{name}</h3>
        </div>
    );
}