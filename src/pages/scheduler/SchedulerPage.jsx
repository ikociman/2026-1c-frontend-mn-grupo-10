import { useMemo, useState } from "react";
import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import Modal from "../../components/modals/Modal";
import RescheduleForm from "./ReschedulerForm";
import { appointments as initialAppointments } from "./scheduler.mock";
import styles from "./SchedulerPage.module.css";

const statusOrder = ["En espera", "En consulta", "Realizado", "Cancelado"];

const statusClassByValue = {
  "En espera": styles.statusWaiting,
  "En consulta": styles.statusInProgress,
  Realizado: styles.statusDone,
  Cancelado: styles.statusCanceled,
};

const minuteValueByTime = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const initialFilters = {
  search: "",
  sede: "Todas las sedes",
  status: "Todos",
  date: "",
};

// Función auxiliar para formatear la fecha de AAAA-MM-DD a DD/MM/AAAA
const formatDate = (dateStr) => {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

export default function SchedulerPage() {
  const [appointmentsList, setAppointmentsList] = useState(initialAppointments);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const [draftFilters, setDraftFilters] = useState(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);
  const [sortKey, setSortKey] = useState("status");
  const [sortDirection, setSortDirection] = useState("asc");

  const filteredAppointments = useMemo(
      () =>
          appointmentsList.filter((appointment) => {
            const search = appliedFilters.search.trim().toLowerCase();
            const patientAndDni = `${appointment.patient} ${appointment.dni}`.toLowerCase();

            const matchesSearch = search.length === 0 || patientAndDni.includes(search);
            const matchesSede =
                appliedFilters.sede === "Todas las sedes" || appointment.sede === appliedFilters.sede;
            const matchesStatus =
                appliedFilters.status === "Todos" || appointment.status === appliedFilters.status;
            const matchesDate =
                appliedFilters.date.length === 0 || appointment.date === appliedFilters.date;

            return matchesSearch && matchesSede && matchesStatus && matchesDate;
          }),
      [appliedFilters, appointmentsList],
  );

  const sortedAppointments = useMemo(() => {
    const priorityByStatus = statusOrder.reduce((acc, status, index) => {
      acc[status] = index;
      return acc;
    }, {});

    return [...filteredAppointments].sort((left, right) => {
      let comparison = 0;

      if (sortKey === "time") {
        comparison = minuteValueByTime(left.time) - minuteValueByTime(right.time);
      } else if (sortKey === "patient") {
        comparison = left.patient.localeCompare(right.patient, "es", { sensitivity: "base" });
      } else if (sortKey === "insurance") {
        comparison = left.insurance.localeCompare(right.insurance, "es", { sensitivity: "base" });
      } else if (sortKey === "type") {
        comparison = left.type.localeCompare(right.type, "es", { sensitivity: "base" });
      } else if (sortKey === "status") {
        comparison = priorityByStatus[left.status] - priorityByStatus[right.status];
      }

      const normalizedComparison = sortDirection === "asc" ? comparison : -comparison;

      if (normalizedComparison !== 0) return normalizedComparison;
      return minuteValueByTime(left.time) - minuteValueByTime(right.time);
    });
  }, [filteredAppointments, sortDirection, sortKey]);

  const waitingCount = useMemo(
      () => appointmentsList.filter((a) => a.status === "En espera").length,
      [appointmentsList],
  );

  const appliedFiltersSummary = useMemo(() => {
    const items = [];

    if (appliedFilters.search.trim().length > 0)
      items.push(`Paciente/DNI: ${appliedFilters.search.trim()}`);
    if (appliedFilters.sede !== "Todas las sedes")
      items.push(`Sede: ${appliedFilters.sede}`);
    if (appliedFilters.date.length > 0) {
      const [year, month, day] = appliedFilters.date.split("-");
      items.push(`Fecha: ${day}/${month}/${year}`);
    }
    if (appliedFilters.status !== "Todos")
      items.push(`Estado: ${appliedFilters.status}`);

    return items.length > 0 ? `Filtros activos: ${items.join(" · ")}` : "Sin filtros aplicados";
  }, [appliedFilters]);

  const handleApplyFilters = () => setAppliedFilters({ ...draftFilters });

  const handleClearFilters = () => {
    setDraftFilters(initialFilters);
    setAppliedFilters(initialFilters);
  };

  const handleSort = (nextSortKey) => {
    if (nextSortKey === sortKey) {
      setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(nextSortKey);
    setSortDirection("asc");
  };

  const handleRescheduleConfirm = ({ date, reason }) => {
    setAppointmentsList((prevList) =>
        prevList.map((app) => {
          if (app.dni === selectedAppointment.dni && app.time === selectedAppointment.time) {
            return {
              ...app,
              date: date,
              status: "En espera",
            };
          }
          return app;
        })
    );
    setSelectedAppointment(null);
  };

  const ariaSortByKey = (key) => {
    if (sortKey !== key) return "none";
    return sortDirection === "asc" ? "ascending" : "descending";
  };

  const sortIcon = (key) => {
    if (sortKey !== key) return "";
    return sortDirection === "asc" ? " ▲" : " ▼";
  };

  return (
      <main className={styles.main}>
        <Container>
          <section className={styles.hero}>
            <div>
              <h1 className={styles.title}>Agenda de Turnos</h1>
              <p className={styles.subtitle}>Gestión diaria de consultas y pacientes.</p>
            </div>

            <div className={styles.kpis}>
              <article className={`${styles.kpiCard} ${styles.kpiCardPrimary}`}>
                <p className={styles.kpiLabel}>HOY</p>
                <p className={styles.kpiValue}>{appointmentsList.length}</p>
              </article>
              <article className={styles.kpiCard}>
                <p className={styles.kpiLabel}>EN ESPERA</p>
                <p className={styles.kpiValue}>{waitingCount}</p>
              </article>
            </div>
          </section>

          <section className={styles.panel}>
            <div className={styles.filters}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>Buscar Paciente / DNI</span>
                <input
                    name="search"
                    type="text"
                    placeholder="Ej: Juan Perez o 30.123.456"
                    value={draftFilters.search}
                    onChange={(e) =>
                        setDraftFilters((current) => ({ ...current, search: e.target.value }))
                    }
                />
              </label>

              <label className={styles.field}>
                <span className={styles.fieldLabel}>Sede</span>
                <select
                    name="sede"
                    value={draftFilters.sede}
                    onChange={(e) =>
                        setDraftFilters((current) => ({ ...current, sede: e.target.value }))
                    }
                >
                  <option value="Todas las sedes">Todas las sedes</option>
                  <option value="Palermo">Palermo</option>
                  <option value="Caballito">Caballito</option>
                </select>
              </label>

              <label className={styles.field}>
                <span className={styles.fieldLabel}>Estado</span>
                <select
                    name="status"
                    value={draftFilters.status}
                    onChange={(e) =>
                        setDraftFilters((current) => ({ ...current, status: e.target.value }))
                    }
                >
                  <option value="Todos">Todos</option>
                  <option value="En espera">En espera</option>
                  <option value="En consulta">En consulta</option>
                  <option value="Realizado">Realizado</option>
                  <option value="Cancelado">Cancelado</option>
                </select>
              </label>

              <label className={styles.field}>
                <span className={styles.fieldLabel}>Fecha</span>
                <input
                    name="date"
                    type="date"
                    value={draftFilters.date}
                    onChange={(e) =>
                        setDraftFilters((current) => ({ ...current, date: e.target.value }))
                    }
                />
              </label>

              <div className={styles.filterButtonWrap}>
                <Button type="button" className={styles.filterButton} onClick={handleApplyFilters}>
                  Filtrar
                </Button>
                <Button
                    type="button"
                    variant="secondary"
                    className={styles.clearButton}
                    onClick={handleClearFilters}
                >
                  Limpiar filtros
                </Button>
              </div>
            </div>
          </section>

          <section className={styles.filterIndicator} aria-live="polite">
            {appliedFiltersSummary}
          </section>

          <section className={styles.panel}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                <tr>
                  <th aria-sort={ariaSortByKey("time")}>
                    <button type="button" className={styles.sortHeaderButton} onClick={() => handleSort("time")}>
                      HORA{sortIcon("time")}
                    </button>
                  </th>
                  <th aria-sort={ariaSortByKey("patient")}>
                    <button type="button" className={styles.sortHeaderButton} onClick={() => handleSort("patient")}>
                      PACIENTE / FECHA / DNI{sortIcon("patient")}
                    </button>
                  </th>
                  <th aria-sort={ariaSortByKey("insurance")}>
                    <button type="button" className={styles.sortHeaderButton} onClick={() => handleSort("insurance")}>
                      OBRA SOCIAL{sortIcon("insurance")}
                    </button>
                  </th>
                  <th aria-sort={ariaSortByKey("type")}>
                    <button type="button" className={styles.sortHeaderButton} onClick={() => handleSort("type")}>
                      TIPO{sortIcon("type")}
                    </button>
                  </th>
                  <th aria-sort={ariaSortByKey("status")}>
                    <button type="button" className={styles.sortHeaderButton} onClick={() => handleSort("status")}>
                      ESTADO{sortIcon("status")}
                    </button>
                  </th>
                  <th>ACCIONES</th>
                </tr>
                </thead>
                <tbody>
                {sortedAppointments.length > 0 ? (
                    sortedAppointments.map((appointment) => (
                        <tr key={`${appointment.time}-${appointment.dni}`}>
                          <td className={styles.time}>{appointment.time}</td>
                          <td>
                            <p className={styles.patientName}>{appointment.patient}</p>
                            {/* Agregada la fecha formateada en formato legible abajo del nombre */}
                            <p className={styles.patientDni}>
                              Fecha: {formatDate(appointment.date)} · {appointment.dni}
                            </p>
                          </td>
                          <td>{appointment.insurance}</td>
                          <td>
                            <span className={styles.typeTag}>
                              <span className={styles.typeIcon} aria-hidden="true" />
                              {appointment.type}
                            </span>
                          </td>
                          <td>
                            <span className={`${styles.statusChip} ${statusClassByValue[appointment.status]}`}>
                              {appointment.status}
                            </span>
                          </td>
                          <td>
                            <div className={styles.actionsContainer}>
                              <div className={styles.primaryActionWrap}>
                                {appointment.actionVariant === "primary" && (
                                    <Button className={styles.rowPrimaryAction}>
                                      {appointment.actionLabel}
                                    </Button>
                                )}
                                {appointment.actionVariant === "secondary" && (
                                    <Button variant="secondary" className={styles.rowSecondaryAction}>
                                      {appointment.actionLabel}
                                    </Button>
                                )}
                                {appointment.actionVariant === "link" && (
                                    <button type="button" className={styles.rowLinkAction}>
                                      {appointment.actionLabel}
                                    </button>
                                )}
                              </div>

                              {/* El botón de reagendar no se muestra si el estado es Cancelado o Realizado */}
                              {appointment.status !== "Cancelado" && appointment.status !== "Realizado" && (
                                  <button
                                      type="button"
                                      className={styles.rowMenuAction}
                                      aria-label="Reagendar turno"
                                      title="Reagendar turno"
                                      onClick={() => setSelectedAppointment(appointment)}
                                  >
                                    <span aria-hidden="true">•••</span>
                                  </button>
                              )}
                            </div>
                          </td>
                        </tr>
                    ))
                ) : (
                    <tr>
                      <td className={styles.emptyState} colSpan={6}>
                        No hay turnos que coincidan con los filtros seleccionados.
                      </td>
                    </tr>
                )}
                </tbody>
              </table>
            </div>

            <div className={styles.tableFooter}>
              <p>
                Mostrando {sortedAppointments.length} de {appointmentsList.length} turnos hoy
              </p>
              <div className={styles.pagination}>
                <button type="button" aria-label="Página anterior" disabled>&lt;</button>
                <button type="button" aria-label="Página siguiente">&gt;</button>
              </div>
            </div>
          </section>
        </Container>

        <Modal
            isOpen={Boolean(selectedAppointment)}
            onClose={() => setSelectedAppointment(null)}
            title="Reagendar Turno Médico"
        >
          {selectedAppointment && (
              <RescheduleForm
                  appointment={selectedAppointment}
                  onConfirm={handleRescheduleConfirm}
                  onCancel={() => setSelectedAppointment(null)}
              />
          )}
        </Modal>
      </main>
  );
}