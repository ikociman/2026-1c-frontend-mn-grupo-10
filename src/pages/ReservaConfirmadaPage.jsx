import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/ui/Header';
import Container from '../components/ui/Container';
import Footer from '../components/ui/Footer';
import styles from './ReservaConfirmadaPage.module.css';

const ReservaConfirmadaPage = () => {
  return (
    <div className={styles.page}>
      <Header />

      <Container>
        <main className={styles.content}>
          <div className={styles.icon}>
            <Check size={32} color="#065f46" />
          </div>
          <h1 className={styles.title}>Turnos confirmados</h1>
          <p className={styles.message}>
            Tus turnos se han reservado correctamente. Pronto recibirás una notificación
            con los detalles de tu reserva. ¡Gracias por confiar en nosotros!
          </p>
          <Link to="/" className={styles.link}>
            Volver al inicio
          </Link>
        </main>
      </Container>

      <Footer />
    </div>
  );
};

export default ReservaConfirmadaPage;
