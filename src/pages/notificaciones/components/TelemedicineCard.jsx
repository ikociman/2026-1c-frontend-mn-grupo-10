import styles from './TelemedicineCard.module.css';

export default function TelemedicineCard() {
  return (
    <div className={styles.card}>
      {/* Este div es la decoración oscura inclinada de fondo */}
      <div className={styles.decoration} aria-hidden="true"></div>
      
      <div className={styles.content}>
        <h3 className={styles.title}>Telemedicina 24/7</h3>
        <p className={styles.description}>
          ¿Necesitas atención inmediata? Accede a consultas por video con médicos generales en menos de 15 minutos.
        </p>
        <button type="button" className={styles.button}>
          Iniciar Consulta
        </button>
      </div>
    </div>
  );
}
