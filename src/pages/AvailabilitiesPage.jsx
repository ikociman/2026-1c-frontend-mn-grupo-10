import {useEffect, useMemo, useState} from "react";
import AvailabilitiesControls from "../components/availabilities/AvailabilitiesControls";
import AvailabilitiesHeader from "../components/availabilities/AvailabilitiesHeader";
import AvailabilitiesList from "../components/availabilities/AvailabilitiesList";
import AvailabilityForm from "../components/availabilities/AvailabilityForm";
import PageLayout from "../components/layout/PageLayout";
import Modal from "../components/modals/Modal";
import Container from "../components/ui/Container";
import { MOCK_DOCTOR, MOCK_HEADQUARTERS, WEEK_DAYS } from "../mocks/doctorAvailabilities";
import styles from "./AvailabilitiesPage.module.css";
import {
  createAvailability,
  updateAvailability,
  deleteAvailability,
  getAvailabilities
} from "../services/availabilitiesService";

const dayOrder = WEEK_DAYS.reduce((acc, day, index) => ({ ...acc, [day.value]: index }), {});

function sortAvailabilities(availabilities) {
  return [...availabilities].sort((a, b) => {
    const dayDiff = dayOrder[a.weekDay] - dayOrder[b.weekDay];
    if (dayDiff !== 0) return dayDiff;
    return a.startTime.localeCompare(b.startTime);
  });
}

export default function AvailabilitiesPage() {
  const [availabilities, setAvailabilities] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isFetchingInitialData, setIsFetching] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        // Usamos el ID del doctor hardcodeado por ahora
        const data = await getAvailabilities(MOCK_DOCTOR.id);
        setAvailabilities(data);
      } catch (err) {
        console.error("Error al traer las disponibilidades:", err);
        setError("No se pudieron cargar tus horarios. Por favor, recargá la página.");
      } finally {
        setIsFetching(false);
      }
    };

    fetchInitialData();
  }, []);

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
    setError(null);
  };

  const handleSubmit = async (availability) => {
    setIsLoading(true);
    setError(null);

    try {
      if (editingIndex === null) {
        //Creo la availabiliy.
        await createAvailability(MOCK_DOCTOR.id, availability);
        setAvailabilities((current) => sortAvailabilities([...current, availability]));
      } else {
        //Modifico la availability
        const original = availabilities[editingIndex];

        await updateAvailability(
            MOCK_DOCTOR.id,
            original.weekDay,
            original.startTime,
            availability
        );

        setAvailabilities((current) => {
          const next = [...current];
          next[editingIndex] = availability;
          return sortAvailabilities(next);
        });
      }

      setEditingIndex(null);
      setIsModalOpen(false);

    } catch (err) {
      console.error("Error al guardar la disponibilidad", err);
      setError(err.response?.data?.message || "Ocurrió un error al guardar la disponibilidad.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (sourceIndex) => {
    setEditingIndex(sourceIndex);
    setIsModalOpen(true);
    setError(null);
  };

  const handleDelete = async (sourceIndex) => {
    setIsLoading(true);
    setError(null);

    try {
      // 1. Buscamos el elemento exacto que vamos a borrar para sacar sus datos
      const targetAvailability = availabilities[sourceIndex];

      // 2. Le pegamos a la API
      await deleteAvailability(
          MOCK_DOCTOR.id,
          targetAvailability.weekDay,
          targetAvailability.startTime
      );

      // 3. Actualizamos la vista localmente
      setAvailabilities((current) => current.filter((_, index) => index !== sourceIndex));

      // Si justito estábamos editando este elemento, cerramos el modal
      if (editingIndex === sourceIndex) {
        setEditingIndex(null);
        setIsModalOpen(false);
      }
    } catch (err) {
      console.error("Error al eliminar la disponibilidad", err);
      setError(err.response?.data?.message || "No se pudo eliminar la disponibilidad.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingIndex(null);
    setError(null);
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

            {error && (
                <div style={{ color: 'red', margin: '10px 0', padding: '10px', backgroundColor: '#ffe6e6', borderRadius: '4px' }}>
                  {error}
                </div>
            )}

            <AvailabilitiesControls availabilities={availabilities} />

            <section className={styles.displaySection} aria-label="Gestion de disponibilidades">
              <AvailabilitiesList
                  availabilityEntries={availabilityEntries}
                  headquartersById={headquartersById}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  isLoading={isLoading}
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
                  isLoading={isLoading}
              />
            </Modal>
          </main>
        </Container>
      </PageLayout>
  );
}
