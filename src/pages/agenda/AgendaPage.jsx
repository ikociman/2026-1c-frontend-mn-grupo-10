import { useMemo, useState } from "react";
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import PageLayout from "@/components/layout/PageLayout.jsx";
import Container from "@/components/ui/Container";
import Modal from "@/components/modals/Modal";

import SchedulerMetrics from "./components/schedulerMetrics/SchedulerMetrics.jsx";
import FilterPanel from "./components/filterpanel/FilterPanel";
import AppointmentRow from "./components/appointmentrow/AppointmentRow";
import RescheduleForm from "./components/rescheduleform/RescheduleForm";

import styles from "./AgendaPage.module.css";
import { getAppointments, updateAppointment } from "@/services/appointmentsServices";
import { getHeadquarters } from "@/services/headquartersService";

const PAGE_SIZE = 10;
const initialFilters = { search: "", headquarterId: "", state: "", date: "" };

const stateLabelByValue = {
  RESERVED: "En espera",
  CONFIRMED: "Confirmado",
  DONE: "Realizado",
  CANCELED: "Cancelado",
};

export default function AgendaPage() {
  const queryClient = useQueryClient();
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [rescheduleError, setRescheduleError] = useState("");

  const [draftFilters, setDraftFilters] = useState(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);
  const [sortDirection, setSortDirection] = useState("desc");
  const [page, setPage] = useState(1);

  const appointmentsQuery = useQuery({
    queryKey: ["appointments", appliedFilters, sortDirection, page, PAGE_SIZE],
    queryFn: () => getAppointments({
      ...appliedFilters,
      sortDirection,
      page,
      pageSize: PAGE_SIZE,
    }),
    placeholderData: keepPreviousData,
  });

  const { data: headquartersList = [] } = useQuery({
    queryKey: ["headquarters"],
    queryFn: getHeadquarters,
  });

  const appointmentsList = appointmentsQuery.data ?? [];
  const isUpdatingAppointments = appointmentsQuery.isFetching && !appointmentsQuery.isLoading;

  const waitingCount = useMemo(
    () => appointmentsList.filter((appointment) => appointment.state === "RESERVED").length,
    [appointmentsList],
  );

  const selectedHeadquarterName = useMemo(() => {
    return headquartersList.find((headquarter) => headquarter.id === appliedFilters.headquarterId)?.name;
  }, [appliedFilters.headquarterId, headquartersList]);

  const appliedFiltersSummary = useMemo(() => {
    const items = [];
    if (appliedFilters.search.trim().length > 0) items.push(`Paciente/DNI: ${appliedFilters.search.trim()}`);
    if (appliedFilters.headquarterId) items.push(`Sede: ${selectedHeadquarterName ?? appliedFilters.headquarterId}`);
    if (appliedFilters.date.length > 0) {
      const [y, m, d] = appliedFilters.date.split("-");
      items.push(`Fecha: ${d}/${m}/${y}`);
    }
    if (appliedFilters.state) items.push(`Estado: ${stateLabelByValue[appliedFilters.state] ?? appliedFilters.state}`);
    return items.length > 0 ? `Filtros activos: ${items.join(" · ")}` : "Sin filtros aplicados";
  }, [appliedFilters, selectedHeadquarterName]);

  const applyFilters = () => {
    setPage(1);
    setAppliedFilters({ ...draftFilters });
  };

  const clearFilters = () => {
    setPage(1);
    setDraftFilters(initialFilters);
    setAppliedFilters(initialFilters);
  };

  const handleRescheduleConfirm = async (changes) => {
    setRescheduleError("");

    const reason = changes.reason.trim();
    if (!reason) {
      setRescheduleError("Seleccioná un motivo para reagendar el turno.");
      return;
    }

    const dateHour = `${changes.date}T${changes.time}:00.000Z`;
    const payload = { dateHour, reason };

    setIsRescheduling(true);

    try {
      await updateAppointment(selectedAppointment.id, payload);
      await queryClient.invalidateQueries({ queryKey: ["appointments"] });
      setSelectedAppointment(null);
    } catch (err) {
      console.warn("Error al reagendar el turno.", err);
      setRescheduleError(err.response?.data?.message ?? "No se pudo reagendar el turno. Intentá de nuevo.");
    } finally {
      setIsRescheduling(false);
    }
  };

  const handleCancelReschedule = () => {
    setSelectedAppointment(null);
    setRescheduleError("");
  };

  const handleTimeSort = () => {
    setPage(1);
    setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
  };

  return (
    <PageLayout>
      <main id="main-content" className={styles.main}>
        <Container>
          <section className={styles.hero}>
            <div>
              <h1 className={styles.title}>Agenda de Turnos</h1>
              <p className={styles.subtitle}>Gestión diaria de consultas y pacientes.</p>
            </div>
            <SchedulerMetrics totalCount={appointmentsList.length} waitingCount={waitingCount} />
          </section>

          <FilterPanel
            draftFilters={draftFilters}
            setDraftFilters={setDraftFilters}
            onApply={applyFilters}
            onClear={clearFilters}
          />

          <section className={styles.filterIndicator} aria-live="polite">
            {appliedFiltersSummary}
          </section>

          {isUpdatingAppointments && (
            <section className={styles.loadingNotice} aria-live="polite">
              Actualizando turnos desde el servidor...
            </section>
          )}

          {appointmentsQuery.isError && (
            <section className={styles.errorNotice} aria-live="assertive">
              No se pudieron cargar los turnos.
            </section>
          )}

          <section className={styles.panel} aria-busy={appointmentsQuery.isFetching}>
            {isUpdatingAppointments && <div className={styles.loadingBar} aria-hidden="true" />}
            <div className={styles.mobileTableActions}>
              <button type="button" className={styles.sortHeaderButton} onClick={handleTimeSort} disabled={appointmentsQuery.isFetching}>
                Ordenar por fecha{sortDirection === "asc" ? " ▲" : " ▼"}
              </button>
            </div>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th aria-sort={sortDirection === "asc" ? "ascending" : "descending"}>
                      <button type="button" className={styles.sortHeaderButton} onClick={handleTimeSort} disabled={appointmentsQuery.isFetching}>
                        FECHA{sortDirection === "asc" ? " ▲" : " ▼"}
                      </button>
                    </th>
                    <th>PACIENTE</th>
                    <th>SEDE</th>
                    <th>ESTADO</th>
                    <th>ACCIONES</th>
                  </tr>
                </thead>
                <tbody>
                  {appointmentsQuery.isLoading ? (
                    <tr><td className={styles.emptyState} colSpan={5}>Cargando turnos...</td></tr>
                  ) : appointmentsList.length > 0 ? (
                    appointmentsList.map((appointment) => (
                      <AppointmentRow
                        key={appointment?.id}
                        appointment={appointment}
                        onSelectReschedule={setSelectedAppointment}
                      />
                    ))
                  ) : (
                    <tr><td className={styles.emptyState} colSpan={5}>No hay turnos con los filtros seleccionados.</td></tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className={styles.tableFooter}>
              <p>Página {page} · Mostrando {appointmentsList.length} turnos</p>
              <div className={styles.pagination}>
                <button
                  type="button"
                  aria-label="Página anterior"
                  disabled={page === 1 || appointmentsQuery.isFetching}
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                >
                  &lt;
                </button>
                <button
                  type="button"
                  aria-label="Página siguiente"
                  disabled={appointmentsQuery.isFetching || appointmentsList.length < PAGE_SIZE}
                  onClick={() => setPage((current) => current + 1)}
                >
                  &gt;
                </button>
              </div>
            </div>
          </section>
        </Container>

        <Modal isOpen={Boolean(selectedAppointment)} onClose={handleCancelReschedule} title="Reagendar Turno Médico">
          {selectedAppointment && (
            <RescheduleForm
              appointment={selectedAppointment}
              onConfirm={handleRescheduleConfirm}
              onCancel={handleCancelReschedule}
              serverError={rescheduleError}
              isSubmitting={isRescheduling}
            />
          )}
        </Modal>
      </main>
    </PageLayout>
  );
}
