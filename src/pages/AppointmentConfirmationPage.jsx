import { useState } from 'react';
import Header from '../components/ui/Header';
import Container from '../components/ui/Container';
import Footer from '../components/ui/Footer';
import AppointmentConfirmationHeader from '../components/appointmentConfirmation/AppointmentConfirmationHeader';
import AppointmentConfirmationList from '../components/appointmentConfirmation/AppointmentConfirmationList';
import AppointmentConfirmationSummary from '../components/appointmentConfirmation/AppointmentConfirmationSummary';
import AppointmentConfirmationMobileBar from '../components/appointmentConfirmation/AppointmentConfirmationMobileBar';
import styles from './AppointmentConfirmationPage.module.css';

// TODO: borrar cuando se integre la API real
const initialAppointments = [
  {
    doctor: {
      id: 'd-001',
      userId: 'u-001',
      name: 'Dra. Sarah Jenkins',
      registration: 'MN-12345',
    },
    dateHour: '2026-10-26T10:30:00',
    duration: 45,
    headquarter: {
      id: 'h-001',
      name: 'Sede Central',
      address: 'Av. Corrientes 1234, CABA',
    },
    procedure: {
      id: 'p-001',
      code: 'CARD-001',
      description: 'Cardiología - Consulta',
      durationMinutes: 45,
      cost: 15000,
    },
    cost: 0,
  },
  {
    doctor: {
      id: 'd-002',
      userId: 'u-002',
      name: 'Dr. Michael Chen',
      registration: 'MN-67890',
    },
    dateHour: '2026-10-27T14:00:00',
    duration: 30,
    headquarter: {
      id: 'h-001',
      name: 'Sede Central',
      address: 'Av. Corrientes 1234, CABA',
    },
    procedure: {
      id: 'p-002',
      code: 'GEN-001',
      description: 'Control general',
      durationMinutes: 30,
      cost: 8500,
    },
    cost: 3000,
  },
  {
    doctor: {
      id: 'd-003',
      userId: 'u-003',
      name: 'Dra. Laura Méndez',
      registration: 'MN-24680',
    },
    dateHour: '2026-10-29T09:00:00',
    duration: 30,
    headquarter: {
      id: 'h-002',
      name: 'Sucursal Norte',
      address: 'Av. Cabildo 3500, CABA',
    },
    procedure: {
      id: 'p-003',
      code: 'DERM-001',
      description: 'Dermatología - Consulta',
      durationMinutes: 30,
      cost: 12000,
    },
    cost: 12000,
  },
];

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
  const [appointments, setAppointments] = useState(initialAppointments);

  const handleRemove = (appointmentToRemove) => {
    const key = getAppointmentKey(appointmentToRemove);
    setAppointments((prev) =>
      prev.filter((a) => getAppointmentKey(a) !== key)
    );
  };

  const handleConfirm = () => {
    // TODO: llamar a la API de confirmación
    console.log('Confirmar turnos:', appointments);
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
            />
          </div>
        </main>
      </Container>

      <AppointmentConfirmationMobileBar
        total={currencyFmt.format(total)}
        onConfirm={handleConfirm}
        isEmpty={isEmpty}
      />

      <Footer />
    </div>
  );
};

export default AppointmentConfirmationPage;
