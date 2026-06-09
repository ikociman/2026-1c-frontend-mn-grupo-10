import { useMemo, useState } from "react";
import PageLayout from "../../components/layout/PageLayout.jsx";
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
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBlock, setEditingBlock] = useState(null);

    const filteredAvailability = useMemo(() => {
        const search = appliedSearch.trim().toLowerCase();

        const procesado = availability.map((dayGroup) => {
            if (search.length === 0) return dayGroup;
            const matchedBlocks = dayGroup.bloques.filter((bloque) =>
                bloque.lugar.toLowerCase().includes(search)
            );
            return { ...dayGroup, bloques: matchedBlocks };
        });

        return procesado.filter((dayGroup) => dayGroup.bloques.length > 0);
    }, [availability, appliedSearch]);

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

    const handleCreateAvailability = (nuevoBloque) => {
        console.log("Creando localmente:", nuevoBloque);

        const bloqueConId = {
            id: "b_" + Date.now(),
            hora: nuevoBloque.hora,
            lugar: nuevoBloque.lugar,
            tipo: nuevoBloque.tipo
        };

        setAvailability((currentAvailability) =>
            currentAvailability.map((dayGroup) => {
                if (dayGroup.fecha === nuevoBloque.fecha) {
                    return { ...dayGroup, bloques: [...dayGroup.bloques, bloqueConId] };
                }
                return dayGroup;
            })
        );
        handleCloseModal();
    };

    const handleUpdateAvailability = (bloqueEditado) => {
        console.log("Editando localmente:", bloqueEditado);

        setAvailability((currentAvailability) =>
            currentAvailability.map((dayGroup) => {
                const bloquesLimpios = dayGroup.bloques.filter((b) => b.id !== editingBlock.id);

                if (dayGroup.fecha === bloqueEditado.fecha) {
                    const bloqueActualizado = {
                        id: editingBlock.id,
                        hora: bloqueEditado.hora,
                        lugar: bloqueEditado.lugar,
                        tipo: bloqueEditado.tipo
                    };
                    return { ...dayGroup, bloques: [...bloquesLimpios, bloqueActualizado] };
                }

                return { ...dayGroup, bloques: bloquesLimpios };
            })
        );
        handleCloseModal();
    };

    const handleDeleteAvailability = (bloqueAEliminar) => {
        const confirmar = window.confirm(
            `¿Estás seguro de que querés eliminar la franja de ${bloqueAEliminar.hora} para el lugar "${bloqueAEliminar.lugar}"?`
        );
        if (!confirmar) return;

        setAvailability((currentAvailability) => {
            return currentAvailability.map((dayGroup) => ({
                ...dayGroup,
                bloques: dayGroup.bloques.filter((b) => b.id !== bloqueAEliminar.id)
            }));
        });
    };

    const handleAction = (actionName, details) => {
        if (actionName === "ELIMINAR_DISPONIBILIDAD") {
            handleDeleteAvailability(details);
        } else if (actionName === "EDITAR_DISPONIBILIDAD") {
            setEditingBlock(details);
            setIsModalOpen(true);
        }
    };

    const handleOpenAddModal = () => {
        setEditingBlock(null);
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
        <PageLayout>
        <main id="main-content" className={styles.main}>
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
        </PageLayout>
    );
}