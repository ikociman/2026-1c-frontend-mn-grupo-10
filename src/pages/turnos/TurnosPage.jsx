import { useMemo, useState } from "react";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import PageLayout from "@/components/layout/PageLayout";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import {
  AppointmentsHistoryHeader,
  AppointmentsList,
  AppointmentsTabs,
  RescheduleReviewModal,
} from "./components/index.js";
import { useAuth } from "@/contexts/useAuth";
import {
  cancelAppointment,
  confirmAppointmentChange,
  getAppointments,
} from "@/services/appointmentsService";
import styles from "./TurnosPage.module.css";

const PATIENT_ACCEPTS_RESCHEDULE_REASON = "Paciente acepta la reprogramacion";
const PATIENT_REJECTS_RESCHEDULE_REASON = "Paciente rechaza la reprogramacion";
const PAGE_SIZE = 5;
const APPOINTMENTS_STALE_TIME_MS = 5 * 60 * 1000;

const TurnosPage = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const patientId = user?.user_id;
  const [activeTab, setActiveTab] = useState("upcoming");
  const [actionError, setActionError] = useState(null);
  const [reviewApt, setReviewApt] = useState(null);
  const [rescheduleAction, setRescheduleAction] = useState(null);
  const appointmentFilters = useMemo(() => {
    const now = new Date().toISOString();

    return activeTab === "upcoming"
      ? { startDate: now, sortDirection: "asc" }
      : { endDate: now, sortDirection: "desc" };
  }, [activeTab]);
  const appointmentsQueryKey = ["appointments", patientId, activeTab, PAGE_SIZE];

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetchingNextPage,
    isFetching,
    isError,
    refetch,
  } = useInfiniteQuery({
    queryKey: appointmentsQueryKey,
    queryFn: ({ pageParam }) => getAppointments({
      patientId,
      ...appointmentFilters,
      page: pageParam,
      pageSize: PAGE_SIZE,
    }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages, lastPageParam) => (
      lastPage.length === PAGE_SIZE ? lastPageParam + 1 : undefined
    ),
    staleTime: APPOINTMENTS_STALE_TIME_MS,
    retry: false,
  });

  const appointments = data?.pages.flat() ?? [];

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleAccept = async () => {
    if (!reviewApt || rescheduleAction) return;

    try {
      setRescheduleAction("accept");
      await confirmAppointmentChange(
        reviewApt.id,
        PATIENT_ACCEPTS_RESCHEDULE_REASON,
      );
      await queryClient.invalidateQueries({ queryKey: ["appointments", patientId] });
      setActionError(null);
      setReviewApt(null);
    } catch {
      setActionError("No se pudo aceptar la reprogramacion del turno.");
    } finally {
      setRescheduleAction(null);
    }
  };

  const handleReject = async () => {
    if (!reviewApt || rescheduleAction) return;

    try {
      setRescheduleAction("reject");
      await cancelAppointment(reviewApt.id, PATIENT_REJECTS_RESCHEDULE_REASON);
      await queryClient.invalidateQueries({ queryKey: ["appointments", patientId] });
      setActionError(null);
      setReviewApt(null);
    } catch {
      setActionError("No se pudo rechazar la reprogramacion del turno.");
    } finally {
      setRescheduleAction(null);
    }
  };

  return (
    <PageLayout>
      <Container>
        <main id="main-content" className={styles.content}>
          <AppointmentsHistoryHeader />
          <AppointmentsTabs activeTab={activeTab} onTabChange={handleTabChange} />
          {isFetching && !isLoading && (
            <p className={styles.loadingMessage} role="status">Actualizando turnos...</p>
          )}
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
            id="appointments-panel"
            aria-labelledby={activeTab === "upcoming" ? "appointments-tab-upcoming" : "appointments-tab-past"}
            aria-live="polite"
          >
            <AppointmentsList
              isLoading={isLoading}
              appointments={appointments}
              activeTab={activeTab}
              onReviewClick={setReviewApt}
            />
            <div className={styles.pagination}>
              {hasNextPage && (
                <Button
                  type="button"
                  variant="secondary"
                  disabled={isFetchingNextPage}
                  onClick={() => fetchNextPage()}
                >
                  {isFetchingNextPage ? "Cargando..." : "Mostrar más"}
                </Button>
              )}
            </div>
          </div>
        </main>
      </Container>

      <RescheduleReviewModal
        appointment={reviewApt}
        onAccept={handleAccept}
        onReject={handleReject}
        onLater={() => {
          if (!rescheduleAction) setReviewApt(null);
        }}
        actionInProgress={rescheduleAction}
      />
    </PageLayout>
  );
};

export default TurnosPage;
