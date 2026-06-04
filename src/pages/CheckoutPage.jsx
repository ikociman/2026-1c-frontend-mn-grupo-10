import { useState } from 'react';
import { Stethoscope, User, MapPin, Calendar, Info, Accessibility, HelpCircle } from 'lucide-react';
import Header from '../components/ui/Header';
import Container from '../components/ui/Container';
import Footer from '../components/ui/Footer';
import CheckoutItem from '../components/ui/CheckoutItem';
import styles from './CheckoutPage.module.css';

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

const CheckoutPage = () => {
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
          <div className={styles.header}>
            <h1 className={styles.title}>Resumen de pre-selección</h1>
            <p className={styles.subtitle}>
              Revisá los turnos que querés reservar antes de confirmar el pago.
            </p>
          </div>

          <div className={styles.layout}>
            <section>
              {isEmpty ? (
                <div className={styles.empty}>
                  <h3 className={styles.emptyTitle}>
                    No tenés turnos en el carrito
                  </h3>
                  <p>Buscá turnos disponibles y agregalos para comenzar.</p>
                </div>
              ) : (
                <div className={styles.list}>
                  {appointments.map((appointment) => (
                    <CheckoutItem
                      key={getAppointmentKey(appointment)}
                      appointment={appointment}
                      onRemove={handleRemove}
                    />
                  ))}
                </div>
              )}
            </section>

            <aside className={styles.summary} aria-label="Resumen de la compra">
              <div className={styles.summaryHeader}>
                <div className={styles.summaryIcon}>
                  <User size={20} />
                </div>
                <div className={styles.summaryTitles}>
                  <h2>Resumen de selección</h2>
                  <p>Turnos pre-seleccionados</p>
                </div>
              </div>

              <div className={styles.stats}>
                <div className={styles.statRow}>
                  <Stethoscope size={18} />
                  <span>Especialidades</span>
                  <span className={styles.statValue}>
                    {appointments.length}
                  </span>
                </div>
                <div className={styles.statRow}>
                  <User size={18} />
                  <span>Doctores</span>
                  <span className={styles.statValue}>{uniqueDoctors}</span>
                </div>
                <div className={styles.statRow}>
                  <MapPin size={18} />
                  <span>Sedes</span>
                  <span className={styles.statValue}>{uniqueLocations}</span>
                </div>
                <div className={styles.statRow}>
                  <Calendar size={18} />
                  <span>Fechas</span>
                  <span className={styles.statValue}>{dateRange}</span>
                </div>
              </div>

              <div className={styles.breakdown}>
                <div className={styles.breakdownRow}>
                  <span>Subtotal</span>
                  <span>{currencyFmt.format(subtotal)}</span>
                </div>
                <div className={`${styles.breakdownRow} ${styles.covered}`}>
                  <span>Cobertura de la obra social</span>
                  <span>-{currencyFmt.format(coverage)}</span>
                </div>
                <div className={`${styles.breakdownRow} ${styles.total}`}>
                  <span>Total a pagar</span>
                  <span>{currencyFmt.format(total)}</span>
                </div>
              </div>

              <div className={styles.notice}>
                <Info size={20} />
                <p>
                  Solo se puede cancelar hasta 1 hora antes del turno.
                </p>
              </div>

              <button
                type="button"
                className={styles.confirmBtn}
                onClick={handleConfirm}
                disabled={isEmpty}
              >
                Confirmar turnos
              </button>

              <div className={styles.footerLinks}>
                <a className={styles.footerLink} href="#accessibility">
                  <Accessibility size={16} />
                  Accesibilidad
                </a>
                <a className={styles.footerLink} href="#contact">
                  <HelpCircle size={16} />
                  Contacto
                </a>
              </div>
            </aside>
          </div>
        </main>
      </Container>

      <div className={styles.mobileBar}>
        <div className={styles.mobileTotal}>
          <span>Total</span>
          <span>{currencyFmt.format(total)}</span>
        </div>
        <button
          type="button"
          className={styles.confirmBtn}
          onClick={handleConfirm}
          disabled={isEmpty}
        >
          Confirmar turnos
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default CheckoutPage;
