import { useMemo, useState } from "react";
import Button from "../../components/ui/Button.jsx";
import Container from "../../components/ui/Container.jsx";
import Modal from "../../components/modals/Modal.jsx";
import { initialAvailability } from "./availability.mock.js";
import styles from "./AvailabilityPage.module.css";

// Lista de sedes.
const SEDES_VALIDAS = [
    { id: "s1", nombre: "Clínica Central - Consultorio 104" },
    { id: "s2", nombre: "Centro Médico Norte - Sala B" },
    { id: "s3", nombre: "Consultorio Palermo - Piso 2" },
    { id: "s4", nombre: "Telemedicina" }
];

export default function AvailabilityPage() {
    const [availability, setAvailability] = useState(initialAvailability);
    const [draftSearch, setDraftSearch] = useState("");
    const [appliedSearch, setAppliedSearch] = useState("");
    const [viewMode, setViewMode] = useState("lista");

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const filteredAvailability = useMemo(() => {
        const search = appliedSearch.trim().toLowerCase();

        return availability.map((dayGroup) => {
            if (search.length === 0) return dayGroup;

            const matchedBlocks = dayGroup.bloques.filter((bloque) =>
                bloque.lugar.toLowerCase().includes(search)
            );

            return {
                ...dayGroup,
                bloques: matchedBlocks,
            };
        });
    }, [availability, appliedSearch]);

    const totalHours = useMemo(() => {
        let totalMinutes = 0;
        availability.forEach((dayGroup) => {
            dayGroup.bloques.forEach((bloque) => {
                const [start, end] = bloque.hora.split(" - ");
                const [startH, startM] = start.split(":").map(Number);
                const [endH, endM] = end.split(":").map(Number);

                const totalStartMin = startH * 60 + startM;
                const totalEndMin = endH * 60 + endM;
                totalMinutes += (totalEndMin - totalStartMin);
            });
        });
        return Math.round(totalMinutes / 60);
    }, [availability]);

    const handleCreateAvailability = async (nuevoBloque) => {
        try {
            const response = await fetch("https://api.tu-servidor.com/v1/disponibilidades", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(nuevoBloque),
            });

            if (!response.ok) {
                throw new Error(`Error en el servidor: ${response.status}`);
            }

            const bloqueCreado = await response.json();

            setAvailability((currentAvailability) =>
                currentAvailability.map((dayGroup) => {
                    if (dayGroup.dia.toLowerCase() === nuevoBloque.dia.toLowerCase()) {
                        return {
                            ...dayGroup,
                            bloques: [...dayGroup.bloques, bloqueCreado],
                        };
                    }
                    return dayGroup;
                })
            );
            setIsAddModalOpen(false);

        } catch (error) {
            console.error("Hubo un problema al guardar:", error);
            alert("No se pudo guardar la disponibilidad. Revisá la consola.");
        }
    };

    const handleApplyFilters = (e) => {
        e.preventDefault();
        setAppliedSearch(draftSearch);
    };

    const handleActionStub = (actionName, details) => {
        console.log(`Acción gatillada: ${actionName}`, details);
    };

    return (
        <main className={styles.main}>
            <Container>
                <section className={styles.hero}>
                    <div>
                        <h1 className={styles.title}>Gestión de Disponibilidades</h1>
                        <p className={styles.subtitle}>
                            Configura y administra tus horarios de atención para consultas presenciales y virtuales.
                        </p>
                    </div>
                    <Button
                        className={styles.addMainButton}
                        onClick={() => setIsAddModalOpen(true)}
                    >
                        <span className={styles.plusIcon}>+</span> Agregar Disponibilidad
                    </Button>
                </section>

                <section className={styles.controlPanel}>
                    <article className={styles.kpiCard}>
                        <p className={styles.kpiLabel}>HORAS HABILITADAS (SEMANA)</p>
                        <p className={styles.kpiValue}>
                            {totalHours} <span className={styles.kpiUnit}>hrs</span>
                        </p>
                    </article>

                    <div className={styles.toolbar}>
                        <form onSubmit={handleApplyFilters} className={styles.searchForm}>
                            <div className={styles.searchWrapper}>
                                <span className={styles.searchIcon} aria-hidden="true">🔍</span>
                                <input
                                    type="text"
                                    placeholder="Buscar clínicas..."
                                    value={draftSearch}
                                    onChange={(e) => setDraftSearch(e.target.value)}
                                    className={styles.searchInput}
                                />
                            </div>
                            <Button type="submit" className={styles.filterButton}>Buscar</Button>
                        </form>

                        <div className={styles.toggleGroup}>
                            <button
                                type="button"
                                className={`${styles.toggleButton} ${viewMode === "lista" ? styles.toggleActive : ""}`}
                                onClick={() => setViewMode("lista")}
                            >
                                Lista
                            </button>
                            <button
                                type="button"
                                className={`${styles.toggleButton} ${viewMode === "calendario" ? styles.toggleActive : ""}`}
                                onClick={() => setViewMode("calendario")}
                            >
                                Calendario
                            </button>
                        </div>
                    </div>
                </section>

                <section className={styles.daysContainer}>
                    {filteredAvailability.map((dayGroup) => {
                        const hasBlocks = dayGroup.bloques.length > 0;

                        return (
                            <div key={dayGroup.id} className={styles.dayCard}>
                                <div className={styles.dayHeader}>
                                    <h2 className={styles.dayTitle}>{dayGroup.dia}</h2>
                                    <span className={`${styles.blockCountBadge} ${!hasBlocks ? styles.badgeEmpty : ""}`}>
                                        {hasBlocks ? `${dayGroup.bloques.length} Bloques` : "Sin asignar"}
                                    </span>
                                </div>

                                <div className={styles.dayContent}>
                                    {hasBlocks ? (
                                        <div className={styles.blocksList}>
                                            {dayGroup.bloques.map((bloque) => (
                                                <div key={bloque.id} className={styles.blockRow}>
                                                    <div className={styles.blockInfoColumn}>
                                                        <div className={styles.clockIconContainer}>
                                                            <span aria-hidden="true">🕒</span>
                                                        </div>
                                                        <div>
                                                            <p className={styles.blockTime}>{bloque.hora}</p>
                                                            <p className={styles.blockPlace}>
                                                                <span className={styles.mapPin}>📍</span> {bloque.lugar}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className={styles.blockActionsColumn}>
                                                        <span className={`${styles.typeTag} ${bloque.tipo === "Presencial" ? styles.typePresencial : styles.typeVirtual}`}>
                                                            {bloque.tipo}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            className={styles.iconActionButton}
                                                            onClick={() => handleActionStub("EDITAR_BLOQUE", bloque)}
                                                            aria-label="Editar bloque"
                                                        >
                                                            ✏️
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className={`${styles.iconActionButton} ${styles.deleteButton}`}
                                                            onClick={() => handleActionStub("ELIMINAR_BLOQUE", bloque)}
                                                            aria-label="Eliminar bloque"
                                                        >
                                                            🗑️
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className={styles.emptyDayState}>
                                            <div className={styles.emptyIconContainer}>
                                                <span aria-hidden="true">📅</span>
                                            </div>
                                            <p className={styles.emptyText}>No hay disponibilidad configurada para este día.</p>
                                            <button
                                                type="button"
                                                className={styles.addBlockLinkButton}
                                                onClick={() => handleActionStub("ANADIR_BLOQUE_DIA", dayGroup.dia)}
                                            >
                                                + Añadir bloque
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </section>

                <Modal
                    isOpen={isAddModalOpen}
                    onClose={() => setIsAddModalOpen(false)}
                    title="Nueva Disponibilidad"
                >
                    <form onSubmit={(e) => {
                        e.preventDefault();

                        const elements = e.target.elements;
                        const horaInicio = elements.horaInicio.value;
                        const horaFin = elements.horaFin.value;

                        // Validación básica por si acaso
                        if (horaInicio >= horaFin) {
                            alert("La hora de inicio debe ser anterior a la hora de fin.");
                            return;
                        }

                        // Mapeamos y estructuramos el payload formateando el rango como "HH:MM - HH:MM"
                        const payload = {
                            dia: elements.dia.value,
                            lugar: elements.lugar.value,
                            hora: `${horaInicio} - ${horaFin}`,
                            tipo: elements.tipo.value,
                        };

                        handleCreateAvailability(payload);
                    }}>
                        {/* Selector de Día */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.2rem" }}>
                            <span style={{ fontWeight: "600", fontSize: "0.9rem" }}>Día de la semana</span>
                            <select name="dia" className={styles.searchInput} style={{ width: "100%", minHeight: "2.6rem" }}>
                                <option value="Lunes">Lunes</option>
                                <option value="Martes">Martes</option>
                                <option value="Miércoles">Miércoles</option>
                                <option value="Jueves">Jueves</option>
                                <option value="Viernes">Viernes</option>
                            </select>
                        </div>

                        {/* Selector de Sede Institucional Cerrado */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.2rem" }}>
                            <span style={{ fontWeight: "600", fontSize: "0.9rem" }}>Clínica / Consultorio</span>
                            <select
                                name="lugar"
                                required
                                className={styles.searchInput}
                                style={{ width: "100%", minHeight: "2.6rem" }}
                            >
                                <option value="">Seleccione una sede...</option>
                                {SEDES_VALIDAS.map((sede) => (
                                    <option key={sede.id} value={sede.nombre}>
                                        {sede.nombre}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Rango Horario Optimizando con Inputs Nativos de tipo 'time' */}
                        <div style={{ marginBottom: "1.2rem" }}>
                            <span style={{ fontWeight: "600", fontSize: "0.9rem", display: "block", marginBottom: "0.5rem" }}>
                                Rango Horario
                            </span>
                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                <div style={{ flex: 1 }}>
                                    <label htmlFor="horaInicio" style={{ fontSize: "0.75rem", color: "#64748b", display: "block", marginBottom: "0.2rem" }}>Desde</label>
                                    <input
                                        id="horaInicio"
                                        name="horaInicio"
                                        type="time"
                                        required
                                        className={styles.searchInput}
                                        style={{ width: "100%", minHeight: "2.6rem" }}
                                    />
                                </div>
                                <span style={{ marginTop: "1.2rem", color: "#64748b", fontWeight: "600" }}>–</span>
                                <div style={{ flex: 1 }}>
                                    <label htmlFor="horaFin" style={{ fontSize: "0.75rem", color: "#64748b", display: "block", marginBottom: "0.2rem" }}>Hasta</label>
                                    <input
                                        id="horaFin"
                                        name="horaFin"
                                        type="time"
                                        required
                                        className={styles.searchInput}
                                        style={{ width: "100%", minHeight: "2.6rem" }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Selector de Modalidad */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.2rem" }}>
                            <span style={{ fontWeight: "600", fontSize: "0.9rem" }}>Modalidad</span>
                            <select name="tipo" className={styles.searchInput} style={{ width: "100%", minHeight: "2.6rem" }}>
                                <option value="Presencial">Presencial</option>
                                <option value="Virtual">Virtual</option>
                            </select>
                        </div>

                        {/* Botones de acción */}
                        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end", marginTop: "2rem" }}>
                            <Button type="button" variant="secondary" onClick={() => setIsAddModalOpen(false)}>
                                Cancelar
                            </Button>
                            <Button type="submit">
                                Guardar disponibilidad
                            </Button>
                        </div>
                    </form>
                </Modal>
            </Container>
        </main>
    );
}