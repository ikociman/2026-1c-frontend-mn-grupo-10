import { Card } from '../ui';
import styles from './SpecialtyCard.module.css';

export default function SpecialtyCard({ name, description, image, imageAlt }) {
  return (
    <article role="listitem">
      <Card className={styles.card} tabIndex={0} aria-label={`Especialidad: ${name}`}>
        <div className={styles.imageWrap}>
          <img src={image} alt={imageAlt} className={styles.image} loading="lazy" />
        </div>
        <div className={styles.content}>
          <h3 className={styles.name}>{name}</h3>
          <p className={styles.description}>{description}</p>
        </div>
      </Card>
    </article>
  );
}
