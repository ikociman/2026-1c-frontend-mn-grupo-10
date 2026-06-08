import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/ui/Header';
import Container from '../components/ui/Container';
import Footer from '../components/ui/Footer';
import AppointmentConfirmationHeader from '../components/appointmentConfirmation/AppointmentConfirmationHeader';
import AppointmentConfirmationList from '../components/appointmentConfirmation/AppointmentConfirmationList';
import AppointmentConfirmationSummary from '../components/appointmentConfirmation/AppointmentConfirmationSummary';
import AppointmentConfirmationMobileBar from '../components/appointmentConfirmation/AppointmentConfirmationMobileBar';
import styles from './AppointmentConfirmationPage.module.css';

const currencyFmt = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
});

const shortDateFmt = new Intl.DateTimeFormat('es-AR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

function getAppointmentKey(appointment) {
  return `${appointment.doctor.id}-${appointment.dateHour}-${appointment.procedure.id}`;
}

const AppointmentConfirmationPage = () => {
  const navigate = useNavigate();
  const [isConfirming, setIsConfirming] = useState(false);
  const [appointments, setAppointments] = useState(() => {
    const stored = localStorage.getItem('reservas');

    return stored ? JSON.parse(stored) : [];
  });

  const handleRemove = (appointmentToRemove) => {
    if (isConfirming) return;
    const key = getAppointmentKey(appointmentToRemove);
    setAppointments((prev) => {
      const updated = prev.filter((a) => getAppointmentKey(a) !== key);
      localStorage.setItem('reservas', JSON.stringify(updated));
      return updated;
    });
  };

  const handleConfirm = () => {
    // TODO: reemplazar por llamada real a la API
    setIsConfirming(true);
    setTimeout(() => {
      localStorage.removeItem('reservas');
      setAppointments([]);
      navigate('/reserva-confirmada');
    }, 800);
  };

  const subtotal = appointments.reduce((acc, a) => acc + a.procedure.cost, 0);
  const total = appointments.reduce((acc, a) => acc + a.cost, 0);
  const coverage = subtotal - total;

  const uniqueDoctors = new Set(appointments.map((a) => a.doctor.id)).size;
  const uniqueLocations = new Set(
    appointments.map((a) => a.headquarter.id)
  ).size;

  const sortedDates = appointments
    .map((a) => new Date(a.dateHour))
    .sort((a, b) => a - b);
  const dateRange =
    sortedDates.length > 0
      ? `${shortDateFmt.format(sortedDates[0])} - ${shortDateFmt.format(sortedDates[sortedDates.length - 1])}`
      : '-';

  const isEmpty = appointments.length === 0;

  return (
    <div className={styles.page}>
      <Header />

      <Container>
        <main className={styles.content}>
          <AppointmentConfirmationHeader />

          <div className={styles.layout}>
            <section>
              <AppointmentConfirmationList
                appointments={appointments}
                onRemove={handleRemove}
                disabled={isConfirming}
              />
            </section>

              <AppointmentConfirmationSummary
              specialtyCount={appointments.length}
              uniqueDoctors={uniqueDoctors}
              uniqueLocations={uniqueLocations}
              dateRange={dateRange}
              subtotal={currencyFmt.format(subtotal)}
              coverage={currencyFmt.format(coverage)}
              total={currencyFmt.format(total)}
              onConfirm={handleConfirm}
              isEmpty={isEmpty}
              isConfirming={isConfirming}
            />
          </div>
        </main>
      </Container>

      <AppointmentConfirmationMobileBar
        total={currencyFmt.format(total)}
        onConfirm={handleConfirm}
        isEmpty={isEmpty}
        isConfirming={isConfirming}
      />

      <Footer />
    </div>
  );
};

export default AppointmentConfirmationPage;
