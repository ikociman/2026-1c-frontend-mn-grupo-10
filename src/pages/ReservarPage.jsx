import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Calendar, CheckCircle2, MapPin, Stethoscope } from "lucide-react";
import {
  DatePicker,
  ProcedureSearch,
  SedeList,
  SedeListSkeleton,
  TimeSlotsModal,
} from "../components/appointmentBooking";
import PageLayout from "../components/layout/PageLayout";
import Container from "../components/ui/Container";
import { mockTimeSlots, procedimientos, sedes } from "../constants/reservaData";
import styles from "./ReservarPage.module.css";

const RESERVAS_KEY = "reservas";

function saveReservation(slot) {
  const stored = JSON.parse(localStorage.getItem(RESERVAS_KEY) || "[]");
  stored.push(slot);
  localStorage.setItem(RESERVAS_KEY, JSON.stringify(stored));
}

export default function ReservarPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialPendingSearch = searchParams.get("busqueda")?.trim() || "";
  const pendingSearchRef = useRef(initialPendingSearch);
  const [specialtyHint, setSpecialtyHint] = useState(initialPendingSearch);
  const [sedesData, setSedesData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sedeSeleccionada, setSedeSeleccionada] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const isManualSelectionRef = useRef(false);
  const [procedimientoSeleccionado, setProcedimientoSeleccionado] = useState(null);
  const [fechaSeleccionada, setFechaSeleccionada] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [timeSlots, setTimeSlots] = useState([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [slotSeleccionado, setSlotSeleccionado] = useState(null);

  useEffect(() => {
    const fetchSedes = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      setSedesData(sedes);
      setIsLoading(false);
    };

    fetchSedes();
  }, []);

  useEffect(() => {
    if (!sedeSeleccionada) return;

    const pendingSearch = pendingSearchRef.current;

    if (pendingSearch) {
      pendingSearchRef.current = "";
      setSpecialtyHint("");
      setSearchTerm(pendingSearch);
      setSuggestions([]);
      setProcedimientoSeleccionado(null);
      setFechaSeleccionada(null);
      setSlotSeleccionado(null);
      return;
    }

    setSearchTerm("");
    setSuggestions([]);
    setProcedimientoSeleccionado(null);
    setFechaSeleccionada(null);
    setSlotSeleccionado(null);
  }, [sedeSeleccionada]);

  useEffect(() => {
    if (isManualSelectionRef.current) {
      isManualSelectionRef.current = false;
      return;
    }

    if (searchTerm.trim().length < 2) {
      const timer = setTimeout(() => {
        setSuggestions([]);
        setIsSearching(false);
      }, 0);
      return () => clearTimeout(timer);
    }

    const searchingTimer = setTimeout(() => {
      setIsSearching(true);
    }, 0);

    const timer = setTimeout(() => {
      const filtered = procedimientos.filter((proc) =>
        proc.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setSuggestions(filtered);
      setIsSearching(false);
    }, 500);

    return () => {
      clearTimeout(searchingTimer);
      clearTimeout(timer);
    };
  }, [searchTerm, sedeSeleccionada]);

  const handleSelectProcedure = (procedure) => {
    isManualSelectionRef.current = true;
    setSearchTerm(procedure.name);
    setSuggestions([]);
    setProcedimientoSeleccionado(procedure);
    setFechaSeleccionada(null);
    setSlotSeleccionado(null);
  };

  const handleDateChange = (date) => {
    setFechaSeleccionada(date);
    setIsModalOpen(true);
    setIsLoadingSlots(true);
    setSlotSeleccionado(null);

    setTimeout(() => {
      const sedeNombre = sedesData.find((s) => s.id === Number(sedeSeleccionada))?.nombre;
      const filteredSlots = mockTimeSlots.filter(
        (slot) =>
          slot.headquarter.name === sedeNombre &&
          slot.procedure.id === procedimientoSeleccionado.id,
      );
      setTimeSlots(filteredSlots);
      setIsLoadingSlots(false);
    }, 500);
  };

  const handleSelectSlot = (slot) => {
    setSlotSeleccionado(slot);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const resetBookingForm = () => {
    setSedeSeleccionada("");
    setSearchTerm("");
    setSuggestions([]);
    setProcedimientoSeleccionado(null);
    setFechaSeleccionada(null);
    setSlotSeleccionado(null);
    setIsModalOpen(false);
  };

  const handleReset = () => {
    saveReservation(slotSeleccionado);
    resetBookingForm();
  };

  const handleContinue = () => {
    saveReservation(slotSeleccionado);
    setIsModalOpen(false);
    navigate("/confirmar-reserva");
  };

  const sedeNombre = sedesData.find((s) => s.id === Number(sedeSeleccionada))?.nombre || "";

  const getPasoActivo = () => {
    if (!sedeSeleccionada) return 1;
    if (!procedimientoSeleccionado) return 2;
    return 3;
  };

  const pasoActivo = getPasoActivo();

  return (
    <PageLayout>
      <Container>
        <main id="main-content" className={styles.content}>
          <div className={styles.pageHeader}>
            <h1 className={styles.pageTitle}>Reservar turno</h1>
            <p className={styles.pageDescription}>
              Seleccioná una sede, un procedimiento y elegí el horario que más te convenga.
            </p>
          </div>

          {specialtyHint && !sedeSeleccionada && (
            <p className={styles.specialtyHint} role="status">
              Elegí una sede para buscar turnos de <strong>{specialtyHint}</strong>.
            </p>
          )}

          <div className={styles.stepper} aria-label="Pasos de reserva">
            <div className={`${styles.step} ${pasoActivo >= 1 ? styles.stepActive : ""}`}>
              <div className={styles.stepIcon}>
                {pasoActivo > 1 ? <CheckCircle2 size={18} /> : <MapPin size={18} />}
              </div>
              <span className={styles.stepLabel}>Sede</span>
            </div>
            <div className={styles.stepLine} />
            <div className={`${styles.step} ${pasoActivo >= 2 ? styles.stepActive : ""}`}>
              <div className={styles.stepIcon}>
                {pasoActivo > 2 ? <CheckCircle2 size={18} /> : <Stethoscope size={18} />}
              </div>
              <span className={styles.stepLabel}>Procedimiento</span>
            </div>
            <div className={styles.stepLine} />
            <div className={`${styles.step} ${pasoActivo >= 3 ? styles.stepActive : ""}`}>
              <div className={styles.stepIcon}>
                <Calendar size={18} />
              </div>
              <span className={styles.stepLabel}>Fecha y hora</span>
            </div>
          </div>

          {isLoading ? (
            <SedeListSkeleton />
          ) : (
            <>
              <div className={styles.section}>
                <div className={styles.sectionHeader}>
                  <MapPin size={18} className={styles.sectionIcon} aria-hidden="true" />
                  <h2 className={styles.sectionTitle}>1. Seleccioná una sede</h2>
                </div>
                <p className={styles.sectionDescription}>
                  Elegí el centro médico donde querés atenderte.
                </p>
                <SedeList
                  sedes={sedesData}
                  value={sedeSeleccionada}
                  onChange={(event) => setSedeSeleccionada(event.target.value)}
                />
              </div>

              {sedeSeleccionada && (
                <div className={styles.section}>
                  <div className={styles.sectionHeader}>
                    <Stethoscope size={18} className={styles.sectionIcon} aria-hidden="true" />
                    <h2 className={styles.sectionTitle}>2. Buscá un procedimiento</h2>
                  </div>
                  <p className={styles.sectionDescription}>
                    Escribí el nombre del procedimiento o consulta que necesitás.
                  </p>
                  <ProcedureSearch
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    suggestions={suggestions}
                    isLoading={isSearching}
                    onSelectProcedure={handleSelectProcedure}
                  />
                </div>
              )}

              {procedimientoSeleccionado && (
                <div className={styles.section}>
                  <div className={styles.sectionHeader}>
                    <Calendar size={18} className={styles.sectionIcon} aria-hidden="true" />
                    <h2 className={styles.sectionTitle}>3. Elegí fecha y horario</h2>
                  </div>
                  <p className={styles.sectionDescription}>
                    Seleccioná un día disponible y elegí el turno con el médico.
                  </p>
                  <DatePicker value={fechaSeleccionada} onChange={handleDateChange} />
                </div>
              )}
            </>
          )}
        </main>
      </Container>

      <TimeSlotsModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        fecha={fechaSeleccionada}
        slots={timeSlots}
        isLoading={isLoadingSlots}
        onSelectSlot={handleSelectSlot}
        sede={sedeNombre}
        procedimiento={procedimientoSeleccionado?.name}
        slot={slotSeleccionado}
        onReset={handleReset}
        onContinue={handleContinue}
      />
    </PageLayout>
  );
}
