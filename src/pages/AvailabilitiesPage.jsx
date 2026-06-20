import { useMemo, useState } from "react";
import AvailabilitiesControls from "../components/availabilities/AvailabilitiesControls";
import AvailabilitiesHeader from "../components/availabilities/AvailabilitiesHeader";
import AvailabilitiesList from "../components/availabilities/AvailabilitiesList";
import AvailabilityForm from "../components/availabilities/AvailabilityForm";
import PageLayout from "../components/layout/PageLayout";
import Modal from "../components/modals/Modal";
import Container from "../components/ui/Container";
import { MOCK_DOCTOR, MOCK_HEADQUARTERS, WEEK_DAYS } from "../mocks/doctorAvailabilities";
import styles from "./AvailabilitiesPage.module.css";

const dayOrder = WEEK_DAYS.reduce((acc, day, index) => ({ ...acc, [day.value]: index }), {});

function sortAvailabilities(availabilities) {
  return [...availabilities].sort((a, b) => {
    const dayDiff = dayOrder[a.weekDay] - dayOrder[b.weekDay];
    if (dayDiff !== 0) return dayDiff;
    return a.startTime.localeCompare(b.startTime);
  });
}

export default function AvailabilitiesPage() {
  const [availabilities, setAvailabilities] = useState(MOCK_DOCTOR.availabilities);
  const [editingIndex, setEditingIndex] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const doctorHeadquarters = useMemo(() => {
    return MOCK_HEADQUARTERS.filter((headquarter) =>
      MOCK_DOCTOR.headquartersIds.includes(headquarter.id),
    );
  }, []);

  const headquartersById = useMemo(() => {
    return doctorHeadquarters.reduce((acc, headquarter) => {
      acc[headquarter.id] = headquarter;
      return acc;
    }, {});
  }, [doctorHeadquarters]);

  const availabilityEntries = useMemo(() => {
    return availabilities
      .map((availability, sourceIndex) => ({ availability, sourceIndex }))
      .sort((a, b) => {
        const sorted = sortAvailabilities([a.availability, b.availability]);
        return sorted[0] === a.availability ? -1 : 1;
      });
  }, [availabilities]);

  const editingAvailability = editingIndex === null ? null : availabilities[editingIndex];

  const handleAddClick = () => {
    setEditingIndex(null);
    setIsModalOpen(true);
  };

  const handleSubmit = (availability) => {
    if (editingIndex === null) {
      setAvailabilities((current) => sortAvailabilities([...current, availability]));
      setIsModalOpen(false);
      return;
    }

    setAvailabilities((current) => {
      const next = [...current];
      next[editingIndex] = availability;
      return sortAvailabilities(next);
    });
    setEditingIndex(null);
    setIsModalOpen(false);
  };

  const handleEdit = (sourceIndex) => {
    setEditingIndex(sourceIndex);
    setIsModalOpen(true);
  };

  const handleDelete = (sourceIndex) => {
    setAvailabilities((current) => current.filter((_, index) => index !== sourceIndex));
    if (editingIndex === sourceIndex) {
      setEditingIndex(null);
      setIsModalOpen(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingIndex(null);
  };

  const validateAvailability = (candidate) => {
    const candidateStart = candidate.startTime.slice(0, 5);
    const candidateEnd = candidate.endTime.slice(0, 5);

    const hasOverlap = availabilities.some((availability, index) => {
      if (index === editingIndex) return false;
      if (availability.weekDay !== candidate.weekDay) return false;

      const currentStart = availability.startTime.slice(0, 5);
      const currentEnd = availability.endTime.slice(0, 5);
      return candidateStart < currentEnd && candidateEnd > currentStart;
    });

    return hasOverlap
      ? "Ya existe una disponibilidad en ese dia y horario. Ajustá la franja para evitar solapamientos."
      : "";
  };

  return (
    <PageLayout>
      <Container>
        <main id="main-content" className={styles.content}>
          <AvailabilitiesHeader onAdd={handleAddClick} />

          <AvailabilitiesControls availabilities={availabilities} />

          <section className={styles.displaySection} aria-label="Gestion de disponibilidades">
            <AvailabilitiesList
              availabilityEntries={availabilityEntries}
              headquartersById={headquartersById}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </section>

          <Modal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            title={editingAvailability ? "Editar Disponibilidad" : "Nueva Disponibilidad"}
          >
            <AvailabilityForm
              key={editingIndex ?? "new"}
              headquarters={doctorHeadquarters}
              initialValue={editingAvailability}
              onSubmit={handleSubmit}
              onCancel={handleCloseModal}
              validateAvailability={validateAvailability}
            />
          </Modal>
        </main>
      </Container>
    </PageLayout>
  );
}
