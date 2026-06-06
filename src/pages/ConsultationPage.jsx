import { useEffect, useState } from 'react';
import {useParams} from 'react-router-dom';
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
import axios from 'axios';

const ConsultationPage = () => {

  const { id } = useParams();

  const [isLoading, setIsLoading] = useState(true);
  const [consultationData, setConsultationData] = useState(null);
  
  useEffect(() => {
    const fetchConsultationData = async () => {
      if (!id) return;
      setIsLoading(true);
      
      try {
        const response = await axios.get(`http://localhost:3000/appointments/${id}`);
                setConsultationData(response.data);
                console.log(response.data);
        
      } catch (err) {
        console.error("Error al cargar la consulta:", err);
    } finally {
        setIsLoading(false);
      }
   /*   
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
          state: "APPOINTMENT_STATE_RESERVED",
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
    */
    };
    fetchConsultationData();
  }, [id]);

  const clinical_obs ="lorem ipsum dolor sit amet";

  const  studies = [
          { id: '1', name: 'Orden_Ecografia_Abdominal.pdf' },
          { id: '2', name: 'Laboratorio_Rutina.pdf' }
        ]

const getAppointmentStatusInfo = (state) => {
    switch (state) {
      case 'RESERVED':
        return { label: 'Reservado', badgeClass: styles.badgeReserved, dotClass: styles.dotReserved };
      case 'CONFIRMED':
        return { label: 'Confirmado', badgeClass: styles.badgeConfirmed, dotClass: styles.dotConfirmed };
      case 'CANCELED':
        return { label: 'Cancelado', badgeClass: styles.badgeCanceled, dotClass: styles.dotCanceled };
      case 'DONE':
        return { label: 'Finalizado', badgeClass: styles.badgeDone, dotClass: styles.dotDone };
      case 'AWAITING_PATIENT_CONFIRMATION':
        return { label: 'Esperando Confirmación', badgeClass: styles.badgeAwaiting, dotClass: styles.dotAwaiting };
      default:
        return { label: state || 'Cargando...', badgeClass: styles.badgeDefault, dotClass: styles.dotDefault };
    }
  };

  const statusInfo = getAppointmentStatusInfo(consultationData?.state);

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
            <div className={`${styles.statusBadge} ${statusInfo.badgeClass}`}>
              <span className={`${styles.dot} ${statusInfo.dotClass}`}></span>
              {isLoading ? "Cargando..." : statusInfo.label}
            </div>
          </div>
        </div>

        <div className={styles.gridContainer}>

          <div className={styles.leftColumn}>
            {isLoading ? <PatientProfileSkeleton /> : <PatientProfileCard patient={consultationData?.patient}/>}
            {isLoading ? <AppointmentDetailsSkeleton /> : <AppointmentDetailsCard appointment={consultationData?.appointment}/>}
          </div>

          <div className={styles.rightColumn}>
            {isLoading ? <ClinicalEvolutionSkeleton /> : <ClinicalEvolutionCard obs={clinical_obs} />}
            
            <div className={styles.bottomGrid}>
              {isLoading ? <PrescriptionsSkeleton /> : <PrescriptionsCard />}
              {isLoading ? <StudiesSkeleton /> : <StudiesCard initialFiles={studies}/>}
            </div>
          </div>
          
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ConsultationPage;