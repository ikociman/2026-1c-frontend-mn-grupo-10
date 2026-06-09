import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppointmentConfirmationHeader from "../components/appointmentConfirmation/AppointmentConfirmationHeader";
import AppointmentConfirmationList from "../components/appointmentConfirmation/AppointmentConfirmationList";
import AppointmentConfirmationMobileBar from "../components/appointmentConfirmation/AppointmentConfirmationMobileBar";
import AppointmentConfirmationSummary from "../components/appointmentConfirmation/AppointmentConfirmationSummary";
import PageLayout from "../components/layout/PageLayout";
import Container from "../components/ui/Container";
import styles from "./AppointmentConfirmationPage.module.css";

const RESERVAS_KEY = "reservas";

const currencyFmt = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
});

const shortDateFmt = new Intl.DateTimeFormat("es-AR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

function getAppointmentKey(appointment) {
  return `${appointment.doctor.id}-${appointment.dateHour}-${appointment.procedure.id}`;
}

export default function AppointmentConfirmationPage() {
  const navigate = useNavigate();
  const [isConfirming, setIsConfirming] = useState(false);
  const [appointments, setAppointments] = useState(() => {
    const stored = localStorage.getItem(RESERVAS_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  const handleRemove = (appointmentToRemove) => {
    if (isConfirming) return;

    const key = getAppointmentKey(appointmentToRemove);
    setAppointments((prev) => {
      const updated = prev.filter((appointment) => getAppointmentKey(appointment) !== key);
      localStorage.setItem(RESERVAS_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const handleConfirm = () => {
    setIsConfirming(true);
    setTimeout(() => {
      localStorage.removeItem(RESERVAS_KEY);
      setAppointments([]);
      navigate("/reserva-confirmada");
    }, 800);
  };

  const subtotal = appointments.reduce((acc, appointment) => acc + appointment.procedure.cost, 0);
  const total = appointments.reduce((acc, appointment) => acc + appointment.cost, 0);
  const coverage = subtotal - total;

  const uniqueDoctors = new Set(appointments.map((appointment) => appointment.doctor.id)).size;
  const uniqueLocations = new Set(
    appointments.map((appointment) => appointment.headquarter.id),
  ).size;

  const sortedDates = appointments
    .map((appointment) => new Date(appointment.dateHour))
    .sort((a, b) => a - b);
  const dateRange =
    sortedDates.length > 0
      ? `${shortDateFmt.format(sortedDates[0])} - ${shortDateFmt.format(sortedDates[sortedDates.length - 1])}`
      : "-";

  const isEmpty = appointments.length === 0;

  return (
    <PageLayout>
      <Container>
        <main id="main-content" className={styles.content}>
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
    </PageLayout>
  );
}
