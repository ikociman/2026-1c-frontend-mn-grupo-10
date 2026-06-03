import doctorImage from '../../assets/doctor.png';
import { CalendarIcon } from '../icons/Icons';
import { Button, Container } from '../ui';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <Container>
        <div className={styles.inner}>
          <div className={styles.content}>
            <h1 id="hero-heading" className={styles.title}>
              Cuidamos de ti con precisión clínica.
            </h1>
            <p className={styles.subtitle}>
              Accede a la mejor atención médica desde la comodidad de tu hogar o
              presencialmente en nuestros centros.
            </p>
            <Button className={styles.cta}>
              <CalendarIcon width={18} height={18} />
              Agendar Turno
            </Button>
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
