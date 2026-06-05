import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Header from '../components/ui/Header';
import Footer from '../components/ui/Footer';
import PatientProfileCard from '../components/ui/PatientProfileCard';
import AppointmentDetailsCard from '../components/ui/AppointmentDetailsCard';
import ClinicalEvolutionCard from '../components/ui/ClinicalEvolutionCard';
import PrescriptionsCard from '../components/ui/PrescriptionsCard';
import StudiesCard from '../components/ui/StudiesCard';
import { PatientProfileSkeleton, AppointmentDetailsSkeleton, ClinicalEvolutionSkeleton,
  PrescriptionsSkeleton, StudiesSkeleton } from '../components/ui/ConsultationSkeletons';


import styles from './ConsultationPage.module.css';

const ConsultationPage = () => {

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchConsultationData = async () => {
      setIsLoading(true);
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Aquí guardarías los datos del paciente en su respectivo estado
      // setPatientData(data);
      
      setIsLoading(false);
    };

    fetchConsultationData();
  }, []);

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
            {/* 3. Condicionales: Si carga muestra el skeleton, sino la tarjeta */}
            {isLoading ? <PatientProfileSkeleton /> : <PatientProfileCard />}
            {isLoading ? <AppointmentDetailsSkeleton /> : <AppointmentDetailsCard />}
          </div>

          <div className={styles.rightColumn}>
            {isLoading ? <ClinicalEvolutionSkeleton /> : <ClinicalEvolutionCard />}
            
            <div className={styles.bottomGrid}>
              {isLoading ? <PrescriptionsSkeleton /> : <PrescriptionsCard />}
              {isLoading ? <StudiesSkeleton /> : <StudiesCard />}
            </div>
          </div>
          
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ConsultationPage;