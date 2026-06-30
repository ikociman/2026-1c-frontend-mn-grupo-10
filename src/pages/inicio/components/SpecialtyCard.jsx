import { Link } from "react-router-dom";
import { Card } from "@/components/ui";
import styles from "./SpecialtyCard.module.css";

export default function SpecialtyCard({ name, description, image, imageAlt, bookingSearch }) {
  const bookingUrl = `/turnos/nuevo?busqueda=${encodeURIComponent(bookingSearch)}`;

  return (
    <article role="listitem">
      <Link
        to={bookingUrl}
        className={styles.link}
        aria-label={`Agendar turno de ${name}`}
      >
        <Card className={styles.card}>
          <div className={styles.imageWrap}>
            <img src={image} alt={imageAlt} className={styles.image} loading="lazy" />
          </div>
          <div className={styles.content}>
            <h3 className={styles.name}>{name}</h3>
            <p className={styles.description}>{description}</p>
          </div>
        </Card>
      </Link>
    </article>
  );
}
