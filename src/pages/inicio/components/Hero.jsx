import { Link } from "react-router-dom";
import doctorImage from "@/assets/doctor.png";
import { useAuth } from "@/contexts/useAuth";
import { CalendarIcon } from "@/components/icons/Icons";
import { Container } from "@/components/ui";
import buttonStyles from "@/components/ui/Button.module.css";
import styles from "./Hero.module.css";

export default function Hero() {
  const { isDoctor } = useAuth();

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <Container>
        <div className={styles.inner}>
          <div className={styles.content}>
            {isDoctor ? (
              <>
                <h1 id="hero-heading" className={styles.title}>
                  Gestiona tu práctica con eficiencia.
                </h1>
                <p className={styles.subtitle}>
                  Administra tu agenda diaria y configura tus horarios de atención
                  desde un solo lugar.
                </p>
                <Link
                  to="/agenda"
                  className={`${buttonStyles.button} ${buttonStyles.primary} ${styles.cta}`}
                >
                  <CalendarIcon width={18} height={18} />
                  Ir a la agenda
                </Link>
              </>
            ) : (
              <>
                <h1 id="hero-heading" className={styles.title}>
                  Cuidamos de ti con precisión clínica.
                </h1>
                <p className={styles.subtitle}>
                  Accede a la mejor atención médica desde la comodidad de tu hogar o
                  presencialmente en nuestros centros.
                </p>
                <Link
                  to="/turnos/nuevo"
                  className={`${buttonStyles.button} ${buttonStyles.primary} ${styles.cta}`}
                >
                  <CalendarIcon width={18} height={18} />
                  Agendar Turno
                </Link>
              </>
            )}
          </div>

          <div className={styles.imageWrap}>
            <img
              src={doctorImage}
              alt="Médico profesional de Sweet Medical"
              className={styles.image}
              width={480}
              height={520}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
