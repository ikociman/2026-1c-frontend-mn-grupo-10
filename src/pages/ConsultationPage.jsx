import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import axios from "axios";
import PageLayout from "../components/layout/PageLayout";
import AppointmentDetailsCard from "../components/ConsultationPage/AppointmentDetailsCard";
import ClinicalEvolutionCard from "../components/ConsultationPage/ClinicalEvolutionCard";
import PatientProfileCard from "../components/ConsultationPage/PatientProfileCard";
import PrescriptionsCard from "../components/ConsultationPage/PrescriptionsCard";
import StudiesCard from "../components/ConsultationPage/StudiesCard";
import {
  AppointmentDetailsSkeleton,
  ClinicalEvolutionSkeleton,
  PatientProfileSkeleton,
  PrescriptionsSkeleton,
  StudiesSkeleton,
} from "../components/ConsultationPage/ConsultationSkeletons";
import styles from "./ConsultationPage.module.css";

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
      } catch (err) {
        console.warn("Backend no disponible o error en la petición. Usando datos Mock.", err);

        setConsultationData({
          patient: {
            initials: "ML",
            name: "María López",
            age: 42,
            gender: "Femenino",
            dni: "34.567.890",
            insurance: "OSDE 310",
            affiliateNumber: "042398124-01",
          },
          appointment: {
            date: "24 de Octubre, 2023",
            time: "14:30 hs",
            type: "Presencial",
            state: "RESERVED",
            reason:
              "Dolor abdominal agudo en el cuadrante superior derecho, acompañado de náuseas. Evolución de 48 horas.",
          },
          clinical_obs: "lorem ipsum dolor sit amet",
          studies: [
            { id: "1", name: "Orden_Ecografia_Abdominal.pdf" },
            { id: "2", name: "Laboratorio_Rutina.pdf" },
          ],
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchConsultationData();
  }, [id]);

  const getAppointmentStatusInfo = (state) => {
    switch (state) {
      case "RESERVED":
        return {
          label: "Reservado",
          badgeClass: styles.badgeReserved,
          dotClass: styles.dotReserved,
        };
      case "CONFIRMED":
        return {
          label: "Confirmado",
          badgeClass: styles.badgeConfirmed,
          dotClass: styles.dotConfirmed,
        };
      case "CANCELED":
        return {
          label: "Cancelado",
          badgeClass: styles.badgeCanceled,
          dotClass: styles.dotCanceled,
        };
      case "DONE":
        return {
          label: "Finalizado",
          badgeClass: styles.badgeDone,
          dotClass: styles.dotDone,
        };
      case "AWAITING_PATIENT_CONFIRMATION":
        return {
          label: "Esperando Confirmación",
          badgeClass: styles.badgeAwaiting,
          dotClass: styles.dotAwaiting,
        };
      default:
        return {
          label: state || "Cargando...",
          badgeClass: styles.badgeDefault,
          dotClass: styles.dotDefault,
        };
    }
  };

  const statusInfo = getAppointmentStatusInfo(consultationData?.appointment?.state);

  return (
    <PageLayout>
      <main id="main-content" className={styles.mainContent}>
        <div className={styles.topBar}>
          <Link to="/scheduler" className={styles.backBtn}>
            <ArrowLeft size={16} aria-hidden="true" />
            Volver a Turnos
          </Link>
          <div className={styles.statusContainer}>
            <span className={styles.statusLabel}>ESTADO DEL TURNO</span>
            <div className={`${styles.statusBadge} ${statusInfo.badgeClass}`}>
              <span className={`${styles.dot} ${statusInfo.dotClass}`} />
              {isLoading ? "Cargando..." : statusInfo.label}
            </div>
          </div>
        </div>

        <div className={styles.gridContainer}>
          <div className={styles.leftColumn}>
            {isLoading ? (
              <PatientProfileSkeleton />
            ) : (
              <PatientProfileCard patient={consultationData?.patient} />
            )}
            {isLoading ? (
              <AppointmentDetailsSkeleton />
            ) : (
              <AppointmentDetailsCard appointment={consultationData?.appointment} />
            )}
          </div>

          <div className={styles.rightColumn}>
            {isLoading ? (
              <ClinicalEvolutionSkeleton />
            ) : (
              <ClinicalEvolutionCard obs={consultationData?.clinical_obs} />
            )}

            <div className={styles.bottomGrid}>
              {isLoading ? <PrescriptionsSkeleton /> : <PrescriptionsCard />}
              {isLoading ? (
                <StudiesSkeleton />
              ) : (
                <StudiesCard initialFiles={consultationData?.studies} />
              )}
            </div>
          </div>
        </div>
      </main>
    </PageLayout>
  );
};

export default ConsultationPage;
