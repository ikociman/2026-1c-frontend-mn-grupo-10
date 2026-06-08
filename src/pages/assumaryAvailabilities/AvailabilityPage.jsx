import { useMemo, useState } from "react";
import Button from "../../components/ui/Button.jsx";
import Container from "../../components/ui/Container.jsx";
import Modal from "../../components/modals/Modal.jsx";
import KpiCard from "../../components/kpicard/KpiCard.jsx";
import Toolbar from "../../components/toolbar/Toolbar.jsx";
import DayCard from "../../components/daycard/DayCard.jsx";
import AvailabilityForm from "../../components/availabilityform/AvailabilityForm.jsx";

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
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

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
            setIsAddModalOpen(false);
        } catch (error) {
            console.error("Hubo un problema al guardar:", error);
            alert("No se pudo guardar la disponibilidad.");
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
                        <p className={styles.subtitle}>Configura y administra tus horarios de atención.</p>
                    </div>
                    <Button className={styles.addMainButton} onClick={() => setIsAddModalOpen(true)}>
                        <span className={styles.plusIcon}>+</span> Agregar Disponibilidad
                    </Button>
                </section>

                <section className={styles.controlPanel}>
                    <KpiCard totalHours={totalHours} />
                    <Toolbar
                        draftSearch={draftSearch}
                        setDraftSearch={setDraftSearch}
                        onSearchSubmit={handleApplyFilters}
                        viewMode={viewMode}
                        setViewMode={setViewMode}
                    />
                </section>

                <section className={styles.daysContainer}>
                    {filteredAvailability.map((dayGroup) => (
                        <DayCard
                            key={dayGroup.id}
                            dayGroup={dayGroup}
                            onAction={handleActionStub}
                        />
                    ))}
                </section>

                <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Nueva Disponibilidad">
                    <AvailabilityForm
                        sedes={SEDES_VALIDAS}
                        onSubmit={handleCreateAvailability}
                        onCancel={() => setIsAddModalOpen(false)}
                    />
                </Modal>
            </Container>
        </main>
    );
}