import { useMemo, useState, useEffect } from "react";
import PageLayout from "../../components/layout/PageLayout.jsx";
import Container from "../../components/ui/Container";
import Modal from "../../components/modals/Modal";

import SchedulerMetrics from "../../components/schedulerComponents/schedulerMetrics/SchedulerMetrics.jsx";
import FilterPanel from "../../components/schedulerComponents/filterpanel/FilterPanel";
import AppointmentRow from "../../components/schedulerComponents/appointmentrow/AppointmentRow";
import RescheduleForm from "../../components/schedulerComponents/rescheduleform/RescheduleForm";

//import { APPOINTMENTS } from "../../mocks/appointments.js";
import styles from "./SchedulerPage.module.css";
import { getAppointments, updateAppointment } from "../../services/appointmentsServices";

const statusOrder = ["En espera", "En consulta", "Realizado", "Cancelado"];

const minuteValueByTime = (dateHourValue) => {
  if (!dateHourValue) return 0;

  const timeString = String(dateHourValue);
  const timeMatch = timeString.match(/T(\d{2}):(\d{2})/);

  if (!timeMatch) return 0;

  const hours = Number(timeMatch[1]);
  const minutes = Number(timeMatch[2]);

  return hours * 60 + minutes;
};

const initialFilters = { search: "", sede: "Todas las sedes", status: "Todos", date: "" };

export default function SchedulerPage() {
  const [appointmentsList, setAppointmentsList] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const [isFetching, setIsFetching] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [rescheduleError, setRescheduleError] = useState("");

  const [draftFilters, setDraftFilters] = useState(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);
  const [sortKey, setSortKey] = useState("time");
  const [sortDirection, setSortDirection] = useState("asc");

  useEffect(() => {
    const fetchInitialAppointments = async () => {
      try {
        const data = await getAppointments();
        //console.log("TURNOS DEL BACKEND:", data);
        setAppointmentsList(data);
      } catch (err) {
        console.error("Error al traer los turnos:", err);
        setFetchError("No se pudieron cargar los turnos de hoy.");
      } finally {
        setIsFetching(false);
      }
    };

    fetchInitialAppointments();
  }, []);

 const filteredAppointments = useMemo(() =>
    appointmentsList.filter((appointment) => {
      const search = appliedFilters.search.trim().toLowerCase();
      
      const patientName = appointment.patient?.name || "";
      const patientDni = appointment.patient?.dni || appointment.dni || "";
      const patientAndDni = `${patientName} ${patientDni}`.toLowerCase();

      const appointmentDate = appointment.dateHour ? appointment.dateHour.split("T")[0] : "";

      return (
        (search.length === 0 || patientAndDni.includes(search)) &&
        (appliedFilters.sede === "Todas las sedes" || appointment.headquarter?.name === appliedFilters.sede) &&
        (appliedFilters.status === "Todos" || appointment.state === appliedFilters.status) &&
        (appliedFilters.date.length === 0 || appointmentDate === appliedFilters.date)
      );
    }), [appliedFilters, appointmentsList]
  );

  const sortedAppointments = useMemo(() => {
    const priorityByStatus = statusOrder.reduce((acc, status, idx) => ({ ...acc, [status]: idx }), {});

    return [...filteredAppointments].sort((left, right) => {
      let comparison = 0;
      
      if (sortKey === "time") {
        comparison = minuteValueByTime(left.dateHour) - minuteValueByTime(right.dateHour);
      } 
      else if (sortKey === "patient") {
        // CORRECCIÓN 5: No puedes hacer .localeCompare en un objeto, debes hacerlo en el '.name'
        const leftName = left.patient?.name || "";
        const rightName = right.patient?.name || "";
        comparison = leftName.localeCompare(rightName, "es", { sensitivity: "base" });
      } 
      else if (sortKey === "insurance") {
        const leftInsurance = left.insurance || "";
        const rightInsurance = right.insurance || "";
        comparison = leftInsurance.localeCompare(rightInsurance, "es", { sensitivity: "base" });
      } 
      else if (sortKey === "status") {
        // CORRECCIÓN 6: Ajustado a 'state'
        comparison = (priorityByStatus[left.state] || 0) - (priorityByStatus[right.state] || 0);
      }

      const normalizedComparison = sortDirection === "asc" ? comparison : -comparison;
      
      // CORRECCIÓN 7: Reemplazar 'left.time' por 'left.dateHour' en el desempate final
      return normalizedComparison !== 0 
        ? normalizedComparison 
        : minuteValueByTime(left.dateHour) - minuteValueByTime(right.dateHour);
    });
  }, [filteredAppointments, sortDirection, sortKey]);

  const waitingCount = useMemo(() => 
    appointmentsList.filter((a) => a.state === "En espera").length, 
  [appointmentsList]);

  const appliedFiltersSummary = useMemo(() => {
    const items = [];
    if (appliedFilters.search.trim().length > 0) items.push(`Paciente/DNI: ${appliedFilters.search.trim()}`);
    if (appliedFilters.sede !== "Todas las sedes") items.push(`Sede: ${appliedFilters.sede}`);
    if (appliedFilters.date.length > 0) {
      const [y, m, d] = appliedFilters.date.split("-");
      items.push(`Fecha: ${d}/${m}/${y}`);
    }
    if (appliedFilters.status !== "Todos") items.push(`Estado: ${appliedFilters.status}`);
    return items.length > 0 ? `Filtros activos: ${items.join(" · ")}` : "Sin filtros aplicados";
  }, [appliedFilters]);

  const handleRescheduleConfirm = async (changes) => {
    setIsRescheduling(true);
    setRescheduleError("");

    try {
      const updatedData = await updateAppointment(selectedAppointment.id, changes);

      setAppointmentsList((prevList) =>
          prevList.map((app) =>
              app.id === selectedAppointment.id ? { ...app, ...updatedData } : app
          )
      );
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

  const handleSort = (key) => {
    if (key === sortKey) {
      setSortDirection((cur) => (cur === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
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
              onApply={() => setAppliedFilters({ ...draftFilters })}
              onClear={() => { setDraftFilters(initialFilters); setAppliedFilters(initialFilters); }}
          />

          <section className={styles.filterIndicator} aria-live="polite">
            {appliedFiltersSummary}
          </section>

          <section className={styles.panel}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                <tr>
                  {["time", "patient", "insurance", "status"].map((key) => (
                      <th key={key} aria-sort={sortKey === key ? (sortDirection === "asc" ? "ascending" : "descending") : "none"}>
                        <button type="button" className={styles.sortHeaderButton} onClick={() => handleSort(key)}>
                          {key.toUpperCase()}{sortKey === key ? (sortDirection === "asc" ? " ▲" : " ▼") : ""}
                        </button>
                      </th>
                  ))}
                  <th>ACCIONES</th>
                </tr>
                </thead>
                <tbody>
                {sortedAppointments.length > 0 ? (
                    sortedAppointments.map((appointment) => (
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
              <p>Mostrando {sortedAppointments.length} de {appointmentsList.length} turnos hoy</p>
              <div className={styles.pagination}>
                <button type="button" aria-label="Página anterior" disabled>&lt;</button>
                <button type="button" aria-label="Página siguiente">&gt;</button>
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
