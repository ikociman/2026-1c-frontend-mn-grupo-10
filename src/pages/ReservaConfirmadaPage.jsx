import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import Container from "../components/ui/Container";
import buttonStyles from "../components/ui/Button.module.css";
import styles from "./ReservaConfirmadaPage.module.css";

export default function ReservaConfirmadaPage() {
  return (
    <PageLayout>
      <Container>
        <main id="main-content" className={styles.content}>
          <div className={styles.icon}>
            <Check size={32} aria-hidden="true" />
          </div>
          <h1 className={styles.title}>Turnos confirmados</h1>
          <p className={styles.message}>
            Tus turnos se han reservado correctamente. Pronto recibirás una notificación
            con los detalles de tu reserva. ¡Gracias por confiar en nosotros!
          </p>
          <Link
            to="/"
            className={`${buttonStyles.button} ${buttonStyles.primary} ${styles.link}`}
          >
            Volver al inicio
          </Link>
        </main>
      </Container>
    </PageLayout>
  );
}
