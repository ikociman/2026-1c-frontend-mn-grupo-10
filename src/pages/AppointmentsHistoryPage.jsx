import { useState, useEffect } from 'react';
import Header from '../components/ui/Header';
import Container from '../components/ui/Container';
import Footer from '../components/ui/Footer';
import AppointmentsHistoryHeader from '../components/appointmentsHistory/AppointmentsHistoryHeader';
import AppointmentsTabs from '../components/appointmentsHistory/AppointmentsTabs';
import AppointmentsList from '../components/appointmentsHistory/AppointmentsList';
import RescheduleReviewModal from '../components/appointmentsHistory/RescheduleReviewModal';
import styles from './AppointmentsHistoryPage.module.css';

const mockAppointments = [
  {
    id: "1",
    patient: { id: "p1", userId: "u1", name: "Paciente Prueba" },
    doctor: { id: "d1", userId: "du1", name: "Dr. Alejandro Torres", registration: "MN 112233" },
    dateHour: "2026-10-12T10:00:00",
    duration: 30,
    headquarter: { id: "h1", name: "Sede Central", address: "Av. Corrientes 3247, CABA" },
    procedure: { id: "pr1", code: "C01", description: "Cardiología", durationMinutes: 30, cost: 0 },
    state: "CONFIRMED",
    historicalState: [],
    cost: 0
  },
  {
    id: "2",
    patient: { id: "p1", userId: "u1", name: "Paciente Prueba" },
    doctor: { id: "d2", userId: "du2", name: "Dra. María González", registration: "MN 445566" },
    dateHour: "2026-10-15T16:30:00",
    duration: 30,
    headquarter: { id: "h2", name: "Consulta Virtual", address: "Online" },
    procedure: { id: "pr2", code: "C02", description: "Dermatología", durationMinutes: 30, cost: 0 },
    state: "RESERVED",
    historicalState: [],
    cost: 0
  },
  {
    id: "5",
    patient: { id: "p1", userId: "u1", name: "Paciente Prueba" },
    doctor: { id: "d5", userId: "du5", name: "Dr. Carlos Medina", registration: "MN 998877" },
    dateHour: "2026-10-20T14:00:00",
    duration: 30,
    headquarter: { id: "h1", name: "Sede Central", address: "Av. Corrientes 3247, CABA" },
    procedure: { id: "pr5", code: "C05", description: "Otorrinolaringología", durationMinutes: 30, cost: 0 },
    state: "RESERVED",
    historicalState: [
      {
        dateHour: "2026-10-01T09:00:00",
        state: "RESERVED",
        reason: "El médico tuvo que reprogramar por un congreso médico. ¿Acepta el nuevo horario para las 14:00hs?"
      }
    ],
    cost: 0
  },
  {
    id: "3",
    patient: { id: "p1", userId: "u1", name: "Paciente Prueba" },
    doctor: { id: "d3", userId: "du3", name: "Dr. Roberto Sánchez", registration: "MN 778899" },
    dateHour: "2026-10-05T11:15:00",
    duration: 30,
    headquarter: { id: "h3", name: "Sede Norte", address: "Av. Cabildo 1545, CABA" },
    procedure: { id: "pr3", code: "C03", description: "Traumatología", durationMinutes: 30, cost: 0 },
    state: "DONE",
    historicalState: [],
    cost: 0
  },
  {
    id: "4",
    patient: { id: "p1", userId: "u1", name: "Paciente Prueba" },
    doctor: { id: "d4", userId: "du4", name: "Dra. Elena Vázquez", registration: "MN 001122" },
    dateHour: "2026-09-28T09:00:00",
    duration: 30,
    headquarter: { id: "h1", name: "Sede Central", address: "Av. Corrientes 3247, CABA" },
    procedure: { id: "pr4", code: "C04", description: "Oftalmología", durationMinutes: 30, cost: 0 },
    state: "CANCELED",
    historicalState: [],
    cost: 0
  }
];

const AppointmentsHistoryPage = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [reviewApt, setReviewApt] = useState(null);

  useEffect(() => {
    const fetchAppointments = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 2000));
      setAppointments(mockAppointments);
      setIsLoading(false);
    };
    fetchAppointments();
  }, []);

  const handleAccept = () => {
    console.log(`[Aceptado] El turno ${reviewApt.id} fue confirmado por el paciente.`);
    setAppointments(prev => prev.map(a => a.id === reviewApt.id ? { ...a, state: "CONFIRMED" } : a));
    setReviewApt(null);
  };

  const handleReject = () => {
    console.log(`[Rechazado] El turno ${reviewApt.id} fue cancelado por el paciente.`);
    setAppointments(prev => prev.map(a => a.id === reviewApt.id ? { ...a, state: "CANCELED" } : a));
    setReviewApt(null);
  };

  const filteredAppointments = appointments.filter((apt) => {
    const isPast = apt.state === 'DONE' || apt.state === 'CANCELED';
    return activeTab === 'upcoming' ? !isPast : isPast;
  });

  return (
    <div className={styles.appContainer}>
      <Header />
      
      <Container>
        <main className={styles.content}>
          <AppointmentsHistoryHeader />
          <AppointmentsTabs activeTab={activeTab} onTabChange={setActiveTab} />
          <div role="tabpanel" aria-live="polite" aria-label={activeTab === 'upcoming' ? 'Citas próximas' : 'Citas pasadas'}>
            <AppointmentsList
              isLoading={isLoading}
              appointments={filteredAppointments}
              activeTab={activeTab}
              onReviewClick={(apt) => setReviewApt(apt)}
            />
          </div>
        </main>
        
        {reviewApt && (
          <RescheduleReviewModal
            appointment={reviewApt}
            onAccept={handleAccept}
            onReject={handleReject}
            onLater={() => setReviewApt(null)}
          />
        )}
      </Container>
      
      <Footer />
    </div>
  );
};

export default AppointmentsHistoryPage;
