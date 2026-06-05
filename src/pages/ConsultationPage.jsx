import { ArrowLeft } from 'lucide-react';
import Header from '../components/ui/Header';
import Footer from '../components/ui/Footer';
import PatientProfileCard from '../components/ui/PatientProfileCard';
import AppointmentDetailsCard from '../components/ui/AppointmentDetailsCard';
import ClinicalEvolutionCard from '../components/ui/ClinicalEvolutionCard';
import PrescriptionsCard from '../components/ui/PrescriptionsCard';
import StudiesCard from '../components/ui/StudiesCard';
import styles from './ConsultationPage.module.css';

const ConsultationPage = () => {
  return (
    <div className={styles.appContainer}>
      <Header />
      
      <main className={styles.mainContent}>
        <div className={styles.topBar}>
          <button type="button" className={styles.backBtn}>
            <ArrowLeft size={16} />
            Volver a Turnos
          </button>
          <div className={styles.statusContainer}>
            <span className={styles.statusLabel}>ESTADO DEL TURNO</span>
            <div className={styles.statusBadge}>
              <span className={styles.dot}></span>
              En Consulta
            </div>
          </div>
        </div>

        <div className={styles.gridContainer}>

          <div className={styles.leftColumn}>
            <PatientProfileCard />
            <AppointmentDetailsCard />
          </div>

          <div className={styles.rightColumn}>
            <ClinicalEvolutionCard />
            
            <div className={styles.bottomGrid}>
              <PrescriptionsCard />
              <StudiesCard />
            </div>
          </div>
          
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ConsultationPage;