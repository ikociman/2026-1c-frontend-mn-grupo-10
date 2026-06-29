import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppointmentConfirmationHeader from "../components/appointmentConfirmation/AppointmentConfirmationHeader";
import AppointmentConfirmationList from "../components/appointmentConfirmation/AppointmentConfirmationList";
import AppointmentConfirmationMobileBar from "../components/appointmentConfirmation/AppointmentConfirmationMobileBar";
import AppointmentConfirmationSummary from "../components/appointmentConfirmation/AppointmentConfirmationSummary";
import AppointmentReservationError from "../components/appointmentConfirmation/AppointmentReservationError";
import PageLayout from "../components/layout/PageLayout";
import Container from "../components/ui/Container";
import { useAuth } from "../contexts/useAuth";
import { createAppointments } from "../services/appointmentsService";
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

function buildAppointmentRequest(appointment) {
  const doctorId = appointment.doctor?.id;
  const headquarterId = appointment.headquarter?.id;
  const procedureCode = appointment.procedure?.code;
  const dateHour = appointment.dateHour ? new Date(appointment.dateHour).toISOString() : null;

  if (!doctorId || !headquarterId || !procedureCode || !dateHour) {
    throw new Error("El turno no tiene todos los datos necesarios para reservarlo.");
  }

  return {
    doctorId,
    dateHour,
    headquarterId,
    procedureCode,
  };
}

function getReservationErrorMessage(error) {
  const apiMessage = error?.response?.data?.message || error?.response?.data?.error;
  if (apiMessage) return apiMessage;

  return error?.message || "No se pudo confirmar la reserva. Intentá nuevamente.";
}

function isUnavailableAppointmentError(error) {
  const status = error?.response?.status;
  const message = getReservationErrorMessage(error).toLowerCase();

  return status === 400 && message.includes("not available");
}

function getAppointmentLabel(appointment) {
  const doctorName = appointment.doctor?.name || "doctor seleccionado";
  const procedureName = appointment.procedure?.description || "procedimiento seleccionado";
  return `${procedureName} con ${doctorName}`;
}

export default function AppointmentConfirmationPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [isConfirming, setIsConfirming] = useState(false);
  const [reservationError, setReservationError] = useState(null);
  const [appointments, setAppointments] = useState(() => {
    const stored = localStorage.getItem(RESERVAS_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  const handleRemove = (appointmentToRemove) => {
    if (isConfirming) return;

    setReservationError(null);
    const key = getAppointmentKey(appointmentToRemove);
    setAppointments((prev) => {
      const updated = prev.filter((appointment) => getAppointmentKey(appointment) !== key);
      localStorage.setItem(RESERVAS_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const handleConfirm = async () => {
    if (isConfirming || appointments.length === 0) return;

    setIsConfirming(true);
    setReservationError(null);

    try {
      await createAppointments(appointments.map(buildAppointmentRequest));

      localStorage.removeItem(RESERVAS_KEY);
      setAppointments([]);
      navigate("/reserva-confirmada");
    } catch (error) {
      const status = error?.response?.status;

      if (status === 401 || status === 403) {
        setIsConfirming(false);
        logout();
        return;
      }

      if (isUnavailableAppointmentError(error)) {
        const removedAppointments = appointments;

        localStorage.removeItem(RESERVAS_KEY);
        setAppointments([]);
        setReservationError({
          title: "Uno o más turnos ya fueron reservados.",
          message: "Los turnos seleccionados ya no están disponibles y fueron eliminados del carrito.",
          details: removedAppointments.map((appointment) => ({
            label: getAppointmentLabel(appointment),
            message: "Este turno ya fue reservado o dejó de estar disponible.",
          })),
        });

        setIsConfirming(false);
        return;
      }

      setReservationError({
        title: "No pudimos confirmar los turnos.",
        message: getReservationErrorMessage(error),
        details: appointments.map((appointment) => ({
          label: getAppointmentLabel(appointment),
          message: "Este turno sigue pendiente en el carrito.",
        })),
      });

      setIsConfirming(false);
    }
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

          <AppointmentReservationError error={reservationError} />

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
