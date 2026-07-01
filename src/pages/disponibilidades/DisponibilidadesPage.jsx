import {useMemo, useState} from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import AvailabilitiesControls from "./components/AvailabilitiesControls";
import AvailabilitiesHeader from "./components/AvailabilitiesHeader";
import AvailabilitiesList from "./components/AvailabilitiesList";
import AvailabilityForm from "./components/AvailabilityForm";
import PageLayout from "@/components/layout/PageLayout";
import Modal from "@/components/modals/Modal";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { WEEK_DAYS } from "@/mocks/doctorAvailabilities";
import styles from "./DisponibilidadesPage.module.css";
import { useAuth } from "@/contexts/useAuth";
import {
  createAvailability,
  updateAvailability,
  deleteAvailability,
  getDoctor,
  getHeadquarters
} from "@/services/availabilitiesService";

const dayOrder = WEEK_DAYS.reduce((acc, day, index) => ({ ...acc, [day.value]: index }), {});

function sortAvailabilities(availabilities) {
  return [...availabilities].sort((a, b) => {
    const dayDiff = dayOrder[a.weekDay] - dayOrder[b.weekDay];
    if (dayDiff !== 0) return dayDiff;
    return a.startTime.localeCompare(b.startTime);
  });
}

export default function DisponibilidadesPage() {
  const queryClient = useQueryClient();
  const {user} = useAuth();
  const doctorId = user?.id;

  const [editingIndex, setEditingIndex] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [availabilityToDeleteIndex, setAvailabilityToDeleteIndex] = useState(null);
  const [pageError, setPageError] = useState(null);
  const [formError, setFormError] = useState(null);

  const doctorQuery = useQuery({
    queryKey: ["doctor", doctorId],
    queryFn: () => getDoctor(doctorId),
    enabled: Boolean(doctorId),
  });

  const headquartersQuery = useQuery({
    queryKey: ["headquarters"],
    queryFn: getHeadquarters,
  });

  const doctor = doctorQuery.data ?? null;
  const allHeadquarters = headquartersQuery.data ?? [];
  const availabilities = doctor?.availabilities ?? [];
  const isFetching = doctorQuery.isLoading || headquartersQuery.isLoading;
  const isRefreshing = doctorQuery.isFetching || headquartersQuery.isFetching;

  const refreshDoctor = () => queryClient.invalidateQueries({ queryKey: ["doctor", doctorId] });

  const createAvailabilityMutation = useMutation({
    mutationFn: (availability) => createAvailability(doctorId, availability),
    onSuccess: async () => {
      await refreshDoctor();
      setEditingIndex(null);
      setIsModalOpen(false);
    },
    onError: (err) => {
      console.error("Error al guardar la disponibilidad", err);
      setFormError(err.response?.data?.message || "Ocurrió un error al guardar la disponibilidad.");
    },
  });

  const updateAvailabilityMutation = useMutation({
    mutationFn: ({ original, availability }) => updateAvailability(
      doctorId,
      original.weekDay,
      original.startTime,
      availability
    ),
    onSuccess: async () => {
      await refreshDoctor();
      setEditingIndex(null);
      setIsModalOpen(false);
    },
    onError: (err) => {
      console.error("Error al guardar la disponibilidad", err);
      setFormError(err.response?.data?.message || "Ocurrió un error al guardar la disponibilidad.");
    },
  });

  const deleteAvailabilityMutation = useMutation({
    mutationFn: (availability) => deleteAvailability(doctorId, availability.weekDay, availability.startTime),
    onSuccess: async () => {
      await refreshDoctor();
    },
    onError: (err) => {
      console.error("Error al eliminar la disponibilidad", err);
      setPageError(err.response?.data?.message || "No se pudo eliminar la disponibilidad.");
    },
  });

  const isLoading = createAvailabilityMutation.isPending || updateAvailabilityMutation.isPending || deleteAvailabilityMutation.isPending;

  const doctorHeadquarters = useMemo(() => {
    if (!doctor || !allHeadquarters.length) return [];

    return allHeadquarters.filter((headquarter) => {
      const hqId = headquarter._id || headquarter.id;
      return doctor.headquartersIds.includes(hqId);
    });
  }, [doctor, allHeadquarters]);

  const headquartersById = useMemo(() => {
    return doctorHeadquarters.reduce((acc, headquarter) => {
      const hqId = headquarter._id || headquarter.id;
      acc[hqId] = headquarter;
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
  const availabilityToDelete = availabilityToDeleteIndex === null ? null : availabilities[availabilityToDeleteIndex];
  const availabilityToDeleteDayLabel = WEEK_DAYS.find((day) => day.value === availabilityToDelete?.weekDay)?.label ?? availabilityToDelete?.weekDay;

  const handleAddClick = () => {
    setEditingIndex(null);
    setIsModalOpen(true);
    setFormError(null);
    setPageError(null);
  };

  const handleSubmit = async (availability) => {
    setFormError(null);

    if (editingIndex === null) {
      createAvailabilityMutation.mutate(availability);
    } else {
      const original = availabilities[editingIndex];
      updateAvailabilityMutation.mutate({ original, availability });
    }
  };

  const handleEdit = (sourceIndex) => {
    setEditingIndex(sourceIndex);
    setIsModalOpen(true);
    setFormError(null);
    setPageError(null);
  };

  const handleDelete = async (sourceIndex) => {
    setPageError(null);
    setAvailabilityToDeleteIndex(sourceIndex);
  };

  const handleCancelDelete = () => {
    if (deleteAvailabilityMutation.isPending) return;
    setAvailabilityToDeleteIndex(null);
  };

  const handleConfirmDelete = () => {
    if (availabilityToDeleteIndex === null) return;

    const targetAvailability = availabilities[availabilityToDeleteIndex];
    deleteAvailabilityMutation.mutate(targetAvailability, {
      onSuccess: () => {
        if (editingIndex === availabilityToDeleteIndex) {
          setEditingIndex(null);
          setIsModalOpen(false);
        }
        setAvailabilityToDeleteIndex(null);
      },
    });
  };

  const queryError = doctorQuery.error || headquartersQuery.error;

  if (queryError && !doctor && !allHeadquarters.length) {
    return (
      <PageLayout>
        <Container>
          <main id="main-content" className={styles.content}>
            <p role="alert">No se pudieron cargar los datos de disponibilidades.</p>
            <button type="button" onClick={() => { doctorQuery.refetch(); headquartersQuery.refetch(); }}>
              Reintentar
            </button>
          </main>
        </Container>
      </PageLayout>
    );
  }

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingIndex(null);
    setFormError(null);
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

  const shouldShowAvailabilityContent = !isFetching && Boolean(doctor);

  return (
      <PageLayout>
        <Container>
          <main id="main-content" className={styles.content}>
            <AvailabilitiesHeader onAdd={handleAddClick} disabled={isFetching || isLoading || !doctor} />

            {isFetching && (
                <p className={styles.loadingState} aria-live="polite">Cargando disponibilidades...</p>
            )}

            {!isFetching && !doctor && (
                <p>No se pudo encontrar el perfil del doctor.</p>
            )}

            {shouldShowAvailabilityContent && pageError && (
                <div role="alert" style={{ color: 'red', margin: '10px 0', padding: '10px', backgroundColor: '#ffe6e6', borderRadius: '4px' }}>
                  {pageError}
                </div>
            )}

            {shouldShowAvailabilityContent && isRefreshing && !isLoading && (
                <p aria-live="polite">Actualizando disponibilidades...</p>
            )}

            {shouldShowAvailabilityContent && (
                <>
                  <AvailabilitiesControls availabilities={availabilities} />

                  <section className={styles.displaySection} aria-label="Gestión de disponibilidades">
                    <AvailabilitiesList
                        availabilityEntries={availabilityEntries}
                        headquartersById={headquartersById}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        isLoading={isLoading}
                    />
                  </section>
                </>
            )}

            {shouldShowAvailabilityContent && <Modal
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
                  serverError={formError}
                  isLoading={isLoading}
              />
            </Modal>}

            {shouldShowAvailabilityContent && <Modal
                isOpen={availabilityToDeleteIndex !== null}
                onClose={handleCancelDelete}
                title="Eliminar disponibilidad"
            >
              <div className={styles.deleteDialog}>
                <p>¿Estás seguro que querés eliminarla?</p>
                {availabilityToDelete && (
                    <p className={styles.deleteDetails}>
                      {availabilityToDeleteDayLabel} de {availabilityToDelete.startTime.slice(0, 5)} a {availabilityToDelete.endTime.slice(0, 5)}
                    </p>
                )}
                <div className={styles.deleteActions}>
                  <Button
                      type="button"
                      variant="secondary"
                      onClick={handleCancelDelete}
                      disabled={deleteAvailabilityMutation.isPending}
                  >
                    Cancelar
                  </Button>
                  <Button
                      type="button"
                      onClick={handleConfirmDelete}
                      disabled={deleteAvailabilityMutation.isPending}
                  >
                    {deleteAvailabilityMutation.isPending ? "Eliminando..." : "Eliminar"}
                  </Button>
                </div>
              </div>
            </Modal>}
          </main>
        </Container>
      </PageLayout>
  );
}
