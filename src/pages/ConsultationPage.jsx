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
const [consultationData, setConsultationData] = useState(null);
  useEffect(() => {
    const fetchConsultationData = async () => {
      setIsLoading(true);
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Aquí guardarías los datos del paciente en su respectivo estado
      // setPatientData(data);
      
const mockDbResponse = {
        patient: {
          initials: "ML",
          name: "María López",
          age: 42,
          gender: "Femenino",
          dni: "34.567.890",
          insurance: "OSDE 310",
          affiliateNumber: "042398124-01"
        },
        appointment: {
          date: "24 de Octubre, 2023",
          time: "14:30 hs",
          type: "Presencial",
          state: "En Consulta",
          reason: "Dolor abdominal agudo en el cuadrante superior derecho, acompañado de náuseas. Evolución de 48 horas."
        },
        clinical_obs: "lorem ipsum dolor sit amet",
        studies: [
          { id: '1', name: 'Orden_Ecografia_Abdominal.pdf' },
          { id: '2', name: 'Laboratorio_Rutina.pdf' }
        ]
      };
      
      setConsultationData(mockDbResponse);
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
              {consultationData?.appointment?.state || "Cargando..."}
            </div>
          </div>
        </div>

        <div className={styles.gridContainer}>

          <div className={styles.leftColumn}>
            {isLoading ? <PatientProfileSkeleton /> : <PatientProfileCard patient={consultationData.patient}/>}
            {isLoading ? <AppointmentDetailsSkeleton /> : <AppointmentDetailsCard appointment={consultationData.appointment}/>}
          </div>

          <div className={styles.rightColumn}>
            {isLoading ? <ClinicalEvolutionSkeleton /> : <ClinicalEvolutionCard obs={consultationData.clinical_obs} />}
            
            <div className={styles.bottomGrid}>
              {isLoading ? <PrescriptionsSkeleton /> : <PrescriptionsCard />}
              {isLoading ? <StudiesSkeleton /> : <StudiesCard initialFiles={consultationData.studies}/>}
            </div>
          </div>
          
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ConsultationPage;