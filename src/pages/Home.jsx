import Header from '../components/ui/Header';
import Footer from '../components/ui/Footer';
import {
  DashboardSummary,
  Hero,
  SpecialtiesGrid,
} from '../components/home';
import styles from './Home.module.css';

export default function Home() {
  return (
    <div className={styles.appContainer}>
      <Header />
      <main id="main-content" className={styles.content}>
        <Hero />
        <DashboardSummary />
        <SpecialtiesGrid />
      </main>
      <Footer />
    </div>
  );
}
