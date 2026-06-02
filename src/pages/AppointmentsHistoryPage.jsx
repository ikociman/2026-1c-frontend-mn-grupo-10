import { useState, useEffect } from 'react';
import { CalendarX } from 'lucide-react';
import Header from '../components/ui/Header';
import Container from '../components/ui/Container';
import Footer from '../components/ui/Footer';
import AppointmentItem from '../components/ui/AppointmentItem';
import AppointmentItemSkeleton from '../components/ui/AppointmentItemSkeleton';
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
    state: "AWAITING",
    historicalState: [
      {
        dateHour: "2026-10-01T09:00:00",
        state: "AWAITING",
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

  const formatDateInfo = (isoDateString) => {
    const date = new Date(isoDateString);
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    return {
      day: date.getDate().toString().padStart(2, '0'),
      month: months[date.getMonth()],
      year: date.getFullYear().toString(),
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
    };
  };

  const mapStatus = (state) => {
    switch (state) {
      case 'RESERVED':
      case 'CONFIRMED':
        return 'upcoming';
      case 'AWAITING': 
        return 'awaiting';
      case 'DONE': return 'completed';
      case 'CANCELED': return 'cancelled';
      default: return 'upcoming';
    }
  };

  const fakeSkeletons = [1, 2, 3];

  return (
    <div className={styles.appContainer}>
      <Header />
      
      <Container>
        <main className={styles.content}>
          <div className={styles.pageHeader}>
            <div>
              <h2>Historial de Citas</h2>
              <p>Revisa tus citas médicas programadas y el historial de tus visitas anteriores.</p>
            </div>
          </div>

          <div className={styles.tabsContainer}>
            <button 
              type="button" 
              className={`${styles.tab} ${activeTab === 'upcoming' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('upcoming')}>
              Próximas
            </button>
            <button 
              type="button" 
              className={`${styles.tab} ${activeTab === 'past' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('past')}>
              Pasadas
            </button>
          </div>

          <div className={styles.listContainer}>
            {isLoading ? (
              fakeSkeletons.map((num, index) => (
                <AppointmentItemSkeleton key={num} isLast={index === fakeSkeletons.length - 1} />
              ))
            ) : filteredAppointments.length > 0 ? (
              filteredAppointments.map((apt, index) => {
                const dateInfo = formatDateInfo(apt.dateHour);
                return (
                  <AppointmentItem 
                    key={apt.id}
                    doctor={apt.doctor.name}
                    specialty={apt.procedure.description}
                    type={apt.headquarter.name.toLowerCase().includes('virtual') ? 'Telemedicina' : 'Presencial'}
                    day={dateInfo.day}
                    month={dateInfo.month}
                    year={dateInfo.year}
                    time={dateInfo.time}
                    location={`${apt.headquarter.name} - ${apt.headquarter.address}`}
                    status={mapStatus(apt.state)}
                    isLast={index === filteredAppointments.length - 1}
                    onReviewClick={() => setReviewApt(apt)}
                  />
                );
              })
            ) : (
              <div className={styles.emptyState}>
                <CalendarX size={48} className={styles.emptyIcon} />
                <p>No tienes citas {activeTab === 'upcoming' ? 'programadas' : 'en tu historial'}.</p>
              </div>
            )}
          </div>
        </main>
        
        {reviewApt && (
          <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
              <h3>Revisar reprogramacion de turno</h3>
              <p>El medico ha tenido que reprogramar su turno.</p>
              <p>
                <strong>Razón:</strong> {reviewApt.historicalState && reviewApt.historicalState.length > 0 
                  ? reviewApt.historicalState[reviewApt.historicalState.length - 1].reason 
                  : "Cambio de horario propuesto por el profesional."}
              </p>
              <div className={styles.modalActions}>
                <button className={styles.btnReject} onClick={handleReject}>
                  Rechazar
                </button>
                <button className={styles.btnAccept} onClick={handleAccept}>
                  Aceptar
                </button>
              </div>
            </div>
          </div>
        )}
      </Container>
      
      <Footer />
    </div>
  );
};

export default AppointmentsHistoryPage;
