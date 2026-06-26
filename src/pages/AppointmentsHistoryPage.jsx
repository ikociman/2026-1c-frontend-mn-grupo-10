import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import PageLayout from "../components/layout/PageLayout";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import {
  AppointmentsHistoryHeader,
  AppointmentsList,
  AppointmentsTabs,
  RescheduleReviewModal,
} from "../components/appointmentsHistory";
import { useAuth } from "../contexts/useAuth";
import {
  cancelAppointment,
  confirmAppointmentChange,
  getAppointments,
} from "../services/appointmentsService";
import styles from "./AppointmentsHistoryPage.module.css";

const PATIENT_ACCEPTS_RESCHEDULE_REASON = "Paciente acepta la reprogramacion";
const PATIENT_REJECTS_RESCHEDULE_REASON = "Paciente rechaza la reprogramacion";

const AppointmentsHistoryPage = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const patientId = user?.user_id;
  const appointmentsQueryKey = ["appointments", patientId];
  const [activeTab, setActiveTab] = useState("upcoming");
  const [actionError, setActionError] = useState(null);
  const [reviewApt, setReviewApt] = useState(null);

  const {
    data: appointments = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: appointmentsQueryKey,
    queryFn: () => getAppointments({ patientId }),
    enabled: Boolean(patientId),
    retry: false,
  });

  const handleAccept = async () => {
    if (!reviewApt) return;

    try {
      const updatedAppointment = await confirmAppointmentChange(
        reviewApt.id,
        PATIENT_ACCEPTS_RESCHEDULE_REASON,
      );
      queryClient.setQueryData(appointmentsQueryKey, (current = []) =>
        current.map((appointment) =>
          appointment.id === updatedAppointment.id ? updatedAppointment : appointment
        )
      );
      setActionError(null);
      setReviewApt(null);
    } catch {
      setActionError("No se pudo aceptar la reprogramacion del turno.");
    }
  };

  const handleReject = async () => {
    if (!reviewApt) return;

    try {
      await cancelAppointment(reviewApt.id, PATIENT_REJECTS_RESCHEDULE_REASON);
      queryClient.setQueryData(appointmentsQueryKey, (current = []) =>
        current.map((appointment) =>
          appointment.id === reviewApt.id ? { ...appointment, state: "CANCELED" } : appointment
        )
      );
      setActionError(null);
      setReviewApt(null);
    } catch {
      setActionError("No se pudo rechazar la reprogramacion del turno.");
    }
  };

  const filteredAppointments = appointments.filter((appointment) => {
    const isPast = appointment.state === "DONE" || appointment.state === "CANCELED";
    return activeTab === "upcoming" ? !isPast : isPast;
  });

  return (
    <PageLayout>
      <Container>
        <main id="main-content" className={styles.content}>
          <AppointmentsHistoryHeader />
          <AppointmentsTabs activeTab={activeTab} onTabChange={setActiveTab} />
          {isError && (
            <section className={styles.errorMessage} role="alert">
              <div>
                <p className={styles.errorTitle}>No pudimos cargar tus turnos</p>
                <p className={styles.errorText}>Revisá tu conexión o intentá nuevamente.</p>
              </div>
              <Button type="button" onClick={() => refetch()} disabled={isFetching}>
                {isFetching ? "Reintentando..." : "Reintentar"}
              </Button>
            </section>
          )}
          {actionError && (
            <section className={styles.warningMessage} role="alert">
              <p>{actionError}</p>
              <button
                type="button"
                className={styles.dismissButton}
                onClick={() => setActionError(null)}
              >
                Cerrar
              </button>
            </section>
          )}
          <div
            role="tabpanel"
            aria-live="polite"
            aria-label={activeTab === "upcoming" ? "Citas próximas" : "Citas pasadas"}
          >
            <AppointmentsList
              isLoading={isLoading}
              appointments={filteredAppointments}
              activeTab={activeTab}
              onReviewClick={setReviewApt}
            />
          </div>
        </main>
      </Container>

      <RescheduleReviewModal
        appointment={reviewApt}
        onAccept={handleAccept}
        onReject={handleReject}
        onLater={() => setReviewApt(null)}
      />
    </PageLayout>
  );
};

export default AppointmentsHistoryPage;
