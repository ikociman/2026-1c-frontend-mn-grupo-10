import { Plus } from "lucide-react";
import Button from "@/components/ui/Button";
import styles from "./AvailabilitiesHeader.module.css";

export default function AvailabilitiesHeader({ onAdd, disabled = false }) {
  return (
    <section className={styles.header} aria-labelledby="availabilities-title">
      <div className={styles.copy}>
        <h1 id="availabilities-title" className={styles.title}>
          Gestion de Disponibilidades
        </h1>
        <p className={styles.subtitle}>
          Configura y administra tus horarios de atencion.
        </p>
      </div>

      <Button className={styles.addButton} onClick={onAdd} disabled={disabled}>
        <Plus size={18} aria-hidden={true} />
        Agregar Disponibilidad
      </Button>
    </section>
  );
}
