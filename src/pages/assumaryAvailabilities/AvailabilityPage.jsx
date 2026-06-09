import { useMemo, useState } from "react";
import Button from "../../components/ui/Button.jsx";
import Container from "../../components/ui/Container.jsx";
import Modal from "../../components/modals/Modal.jsx";
import Toolbar from "../../components/toolbar/Toolbar.jsx";

import AvailabilitiesMetrics from "../../components/availabilitiesComponents/availabilitiesMetrics/AvailabilitiesMetrics.jsx";
import AvailabilitiesCard from "../../components/availabilitiesComponents/availabilitiesCard/AvailabilitiesCard.jsx";
import AvailabilitiesForm from "../../components/availabilitiesComponents/availabilitiesForm/AvailabilityForm.jsx";
import AvailabilitiesCalendarView from "../../components/availabilitiesComponents/availabilitiesCalendar/AvailabilitiesCalendar.jsx";

import { initialAvailability } from "./availability.mock.js";
import styles from "./AvailabilityPage.module.css";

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

    // Estados para controlar los Modales
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBlock, setEditingBlock] = useState(null);

    // Filtrado de disponibilidades por sede
    const filteredAvailability = useMemo(() => {
        const search = appliedSearch.trim().toLowerCase();
        return availability.map((dayGroup) => {
            if (search.length === 0) return dayGroup;
            const matchedBlocks = dayGroup.bloques.filter((bloque) =>
                bloque.lugar.toLowerCase().includes(search)
            );
            return { ...dayGroup, bloques: matchedBlocks };
        });
    }, [availability, appliedSearch]);

    // Cálculo de horas habilitadas totales de la semana
    const totalHours = useMemo(() => {
        let totalMinutes = 0;
        availability.forEach((dayGroup) => {
            dayGroup.bloques.forEach((bloque) => {
                const [start, end] = bloque.hora.split(" - ");
                const [startH, startM] = start.split(":").map(Number);
                const [endH, endM] = end.split(":").map(Number);
                totalMinutes += ((endH * 60 + endM) - (startH * 60 + startM));
            });
        });
        return Math.round(totalMinutes / 60);
    }, [availability]);

    // Crear una nueva franja de disponibilidad (POST)
    const handleCreateAvailability = async (nuevoBloque) => {
        try {
            const response = await fetch("https://api.tu-servidor.com/v1/disponibilidades", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(nuevoBloque),
            });

            if (!response.ok) throw new Error(`Error en el servidor: ${response.status}`);
            const bloqueCreado = await response.json();

            setAvailability((currentAvailability) =>
                currentAvailability.map((dayGroup) => {
                    if (dayGroup.dia.toLowerCase() === nuevoBloque.dia.toLowerCase()) {
                        return { ...dayGroup, bloques: [...dayGroup.bloques, bloqueCreado] };
                    }
                    return dayGroup;
                })
            );
            handleCloseModal();
        } catch (error) {
            console.error("Hubo un problema al guardar:", error);
            alert("No se pudo guardar la disponibilidad.");
        }
    };

    // Modificar una franja de disponibilidad existente (PUT)
    const handleUpdateAvailability = async (bloqueEditado) => {
        try {
            const response = await fetch(`https://api.tu-servidor.com/v1/disponibilidades/${editingBlock.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(bloqueEditado),
            });

            if (!response.ok) throw new Error(`Error al actualizar: ${response.status}`);
            const bloqueActualizadoServidor = await response.json();

            setAvailability((currentAvailability) =>
                currentAvailability.map((dayGroup) => {
                    const bloquesLimpios = dayGroup.bloques.filter((b) => b.id !== editingBlock.id);

                    if (dayGroup.dia.toLowerCase() === bloqueActualizadoServidor.dia.toLowerCase()) {
                        return { ...dayGroup, bloques: [...bloquesLimpios, bloqueActualizadoServidor] };
                    }

                    return { ...dayGroup, bloques: bloquesLimpios };
                })
            );
            handleCloseModal();
        } catch (error) {
            console.error("Hubo un problema al actualizar:", error);
            alert("No se pudieron guardar los cambios de la franja horaria.");
        }
    };

    // Eliminar una franja de disponibilidad (DELETE)
    const handleDeleteAvailability = async (bloqueAEliminar) => {
        const confirmar = window.confirm(
            `¿Estás seguro de que querés eliminar la franja de ${bloqueAEliminar.hora} para el lugar "${bloqueAEliminar.lugar}"?`
        );
        if (!confirmar) return;

        try {
            const response = await fetch(`https://api.tu-servidor.com/v1/disponibilidades/${bloqueAEliminar.id}`, {
                method: "DELETE",
            });

            if (!response.ok) throw new Error(`Error al eliminar: ${response.status}`);

            setAvailability((currentAvailability) =>
                currentAvailability.map((dayGroup) => ({
                    ...dayGroup,
                    bloques: dayGroup.bloques.filter((b) => b.id !== bloqueAEliminar.id)
                }))
            );
        } catch (error) {
            console.error("Hubo un problema al eliminar:", error);
            alert("No se pudo eliminar la franja horaria.");
        }
    };

    const handleAction = (actionName, details) => {
        if (actionName === "ELIMINAR_DISPONIBILIDAD") {
            handleDeleteAvailability(details);
        } else if (actionName === "EDITAR_DISPONIBILIDAD") {
            setEditingBlock(details); // Guardamos qué bloque se está editando
            setIsModalOpen(true);      // Abrimos el modal
        }
    };

    const handleOpenAddModal = () => {
        setEditingBlock(null); // Asegura que no hay residuo de edición previa
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingBlock(null);
    };

    const handleApplyFilters = (e) => {
        e.preventDefault();
        setAppliedSearch(draftSearch);
    };

    return (
        <main className={styles.main}>
            <Container>
                <section className={styles.hero}>
                    <div>
                        <h1 className={styles.title}>Gestión de Disponibilidades</h1>
                        <p className={styles.subtitle}>Configura y administra tus horarios de atención.</p>
                    </div>
                    <Button className={styles.addMainButton} onClick={handleOpenAddModal}>
                        <span className={styles.plusIcon}>+</span> Agregar Disponibilidad
                    </Button>
                </section>

                <section className={styles.controlPanel}>
                    <AvailabilitiesMetrics totalHours={totalHours} />
                    <Toolbar
                        draftSearch={draftSearch}
                        setDraftSearch={setDraftSearch}
                        onSearchSubmit={handleApplyFilters}
                        viewMode={viewMode}
                        setViewMode={setViewMode}
                    />
                </section>

                {/* ADAPTACIÓN REALIZADA ACÁ: Renderizado condicional según viewMode */}
                <section className={styles.displaySection}>
                    {viewMode === "lista" ? (
                        <div className={styles.daysContainer}>
                            {filteredAvailability.map((dayGroup) => (
                                <AvailabilitiesCard
                                    key={dayGroup.id}
                                    dayGroup={dayGroup}
                                    onAction={handleAction}
                                />
                            ))}
                        </div>
                    ) : (
                        // Pasamos filteredAvailability para que si busca una clínica, el calendario también se filtre
                        <AvailabilitiesCalendarView availability={filteredAvailability} />
                    )}
                </section>

                <Modal
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                    title={editingBlock ? "Editar Disponibilidad" : "Nueva Disponibilidad"}
                >
                    <AvailabilitiesForm
                        sedes={SEDES_VALIDAS}
                        initialValues={editingBlock}
                        onSubmit={editingBlock ? handleUpdateAvailability : handleCreateAvailability}
                        onCancel={handleCloseModal}
                    />
                </Modal>
            </Container>
        </main>
    );
}