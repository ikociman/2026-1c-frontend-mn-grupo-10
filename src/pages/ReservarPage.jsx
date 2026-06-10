import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Calendar, CheckCircle2, MapPin, Stethoscope, UserCircle } from "lucide-react";
import {
  BookingModeSwitch,
  DatePicker,
  DoctorDatePicker,
  DoctorSearch,
  ProcedureSearch,
  SedeList,
  SedeListSkeleton,
  TimeSlotsModal,
} from "../components/appointmentBooking";
import PageLayout from "../components/layout/PageLayout";
import Container from "../components/ui/Container";
import { getHeadquarters } from "../services/headquartersService";
import { getProcedures } from "../services/proceduresService";
import { getDoctors } from "../services/doctorsService";
import styles from "./ReservarPage.module.css";
import { getSlots } from "../services/slotsService";

const RESERVAS_KEY = "reservas";

function saveReservation(slot) {
  const stored = JSON.parse(localStorage.getItem(RESERVAS_KEY) || "[]");
  stored.push(slot);
  localStorage.setItem(RESERVAS_KEY, JSON.stringify(stored));
}

export default function ReservarPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const pendingSearchRef = useRef(searchParams.get("busqueda")?.trim() || "");
  const [specialtyHint, setSpecialtyHint] = useState(pendingSearchRef.current);
  const [sedesData, setSedesData] = useState([]);
  const [proceduresData, setProceduresData] = useState([]);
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
  const [bookingMode, setBookingMode] = useState('procedure');
  const [doctorsData, setDoctorsData] = useState([]);
  const [doctorSearchTerm, setDoctorSearchTerm] = useState("");
  const [doctorSuggestions, setDoctorSuggestions] = useState([]);
  const [isDoctorSearching, setIsDoctorSearching] = useState(false);
  const isDoctorManualSelectionRef = useRef(false);
  const [doctorSeleccionado, setDoctorSeleccionado] = useState(null);
  const [doctorProcedimientoSeleccionado, setDoctorProcedimientoSeleccionado] = useState(null);
  const [doctorSedeSeleccionada, setDoctorSedeSeleccionada] = useState("");
  const [doctorFechaSeleccionada, setDoctorFechaSeleccionada] = useState(null);

    useEffect(() => {
        const loadSedes = async () => {
            setIsLoading(true);
            const data = await getHeadquarters();
            setSedesData(data);
            setIsLoading(false);
        };
        loadSedes();
    }, []);

  useEffect(() => {
    if (bookingMode !== 'doctor') return;

    const loadDoctors = async () => {
      const data = await getDoctors();
      setDoctorsData(data);
    };
    loadDoctors();
  }, [bookingMode]);

  useEffect(() => {
    if (!doctorSeleccionado) return;

    const loadProcedures = async () => {
      const data = await getProcedures();
      setProceduresData(data);
    };
    loadProcedures();
  }, [doctorSeleccionado]);

  useEffect(() => {
    if (!sedeSeleccionada) return;

    const loadProcedures = async () => {
      const data = await getProcedures();
      setProceduresData(data);
    };
    loadProcedures();
  }, [sedeSeleccionada]);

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
    if (procedimientoSeleccionado) {
      setFechaSeleccionada(null);
      setSlotSeleccionado(null);
    }
  }, [procedimientoSeleccionado]);

  useEffect(() => {
    if (isManualSelectionRef.current) {
      isManualSelectionRef.current = false;
      return;
    }

    if (searchTerm.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    setIsSearching(true);

    const timer = setTimeout(() => {
      const filtered = proceduresData.filter((proc) =>
        proc.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setSuggestions(filtered);
      setIsSearching(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, sedeSeleccionada, proceduresData]);

  useEffect(() => {
    if (isDoctorManualSelectionRef.current) {
      isDoctorManualSelectionRef.current = false;
      return;
    }

    if (doctorSearchTerm.trim().length < 2) {
      setDoctorSuggestions([]);
      return;
    }

    setIsDoctorSearching(true);

    const timer = setTimeout(() => {
      const filtered = doctorsData.filter((doc) =>
        doc.name.toLowerCase().includes(doctorSearchTerm.toLowerCase()),
      );
      setDoctorSuggestions(filtered);
      setIsDoctorSearching(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [doctorSearchTerm, doctorsData]);

  const handleSelectProcedure = (procedure) => {
    isManualSelectionRef.current = true;
    setSearchTerm(procedure.name);
    setSuggestions([]);
    setProcedimientoSeleccionado(procedure);
  };

  const handleSelectDoctor = (doctor) => {
    isDoctorManualSelectionRef.current = true;
    setDoctorSearchTerm(doctor.name);
    setDoctorSuggestions([]);
    setDoctorSeleccionado(doctor);
    setDoctorProcedimientoSeleccionado(null);
    setDoctorSedeSeleccionada("");
    setDoctorFechaSeleccionada(null);
  };

  const handleDoctorProcedimientoChange = (event) => {
    setDoctorProcedimientoSeleccionado(event.target.value);
    setDoctorSedeSeleccionada("");
    setDoctorFechaSeleccionada(null);
  };

  const handleDoctorSedeChange = (event) => {
    setDoctorSedeSeleccionada(event.target.value);
    setDoctorFechaSeleccionada(null);
  };

  const handleDoctorDateChange = async (date) => {
    setDoctorFechaSeleccionada(date);
    setIsModalOpen(true);
    setIsLoadingSlots(true);
    setSlotSeleccionado(null);

    const dateStr = date.toISOString().split("T")[0];
    const data = await getSlots({
      procedureCode: doctorProcedimientoSeleccionado,
      date: dateStr,
      headquarterId: doctorSedeSeleccionada,
    });

    const filteredSlots = data.filter((slot) => slot.doctor.id === doctorSeleccionado.id);
    setTimeSlots(filteredSlots);
    setIsLoadingSlots(false);
  };

  const handleDateChange = async (date) => {
    setFechaSeleccionada(date);
    setIsModalOpen(true);
    setIsLoadingSlots(true);
    setSlotSeleccionado(null);

    const dateStr = date.toISOString().split("T")[0]; // "2026-06-10"
    const data = await getSlots({
      procedureCode: procedimientoSeleccionado.code,
      date: dateStr,
      headquarterId: sedeSeleccionada,
    });

    setTimeSlots(data);
    setIsLoadingSlots(false);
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
    setDoctorSearchTerm("");
    setDoctorSuggestions([]);
    setDoctorSeleccionado(null);
    setDoctorProcedimientoSeleccionado(null);
    setDoctorSedeSeleccionada("");
    setDoctorFechaSeleccionada(null);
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

  const sedeNombre = sedeSeleccionada === "any"
    ? "Cualquier Sede"
    : sedesData.find((s) => s.id === sedeSeleccionada)?.name || "";

  const doctorSedes = doctorSeleccionado
    ? sedesData.filter((s) => doctorSeleccionado.headquartersIds.includes(s.id))
    : [];

  const doctorProcedimientos = doctorSeleccionado && proceduresData.length > 0
    ? proceduresData.filter((p) => doctorSeleccionado.proceduresCodes.includes(p.code))
    : [];

  const doctorSedeNombre = doctorSedeSeleccionada === "any"
    ? "Cualquier Sede"
    : doctorSedes.find((s) => s.id === doctorSedeSeleccionada)?.name || "";

  const doctorProcedimientoNombre = doctorProcedimientos.find((p) => p.code === doctorProcedimientoSeleccionado)?.name || "";

  const getPasoActivo = () => {
    if (!sedeSeleccionada) return 1;
    if (!procedimientoSeleccionado) return 2;
    return 3;
  };

  const pasoActivo = getPasoActivo();

  const getPasoActivoDoctor = () => {
    if (!doctorSeleccionado) return 1;
    if (!doctorProcedimientoSeleccionado) return 2;
    if (!doctorSedeSeleccionada) return 3;
    return 4;
  };

  const pasoActivoDoctor = getPasoActivoDoctor();

  const handleModeChange = (newMode) => {
    setBookingMode(newMode);
    resetBookingForm();
  };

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

          <BookingModeSwitch mode={bookingMode} onModeChange={handleModeChange} />

          {specialtyHint && !sedeSeleccionada && (
            <p className={styles.specialtyHint} role="status">
              Elegí una sede para buscar turnos de <strong>{specialtyHint}</strong>.
            </p>
          )}

          {bookingMode === 'procedure' && (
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
          )}

          {isLoading ? (
            <SedeListSkeleton />
          ) : bookingMode === 'procedure' ? (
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
          ) : (
            <>
              <div className={styles.stepper} aria-label="Pasos de reserva por doctor">
                <div className={`${styles.step} ${pasoActivoDoctor >= 1 ? styles.stepActive : ""}`}>
                  <div className={styles.stepIcon}>
                    {pasoActivoDoctor > 1 ? <CheckCircle2 size={18} /> : <UserCircle size={18} />}
                  </div>
                  <span className={styles.stepLabel}>Doctor</span>
                </div>
                <div className={styles.stepLine} />
                <div className={`${styles.step} ${pasoActivoDoctor >= 2 ? styles.stepActive : ""}`}>
                  <div className={styles.stepIcon}>
                    {pasoActivoDoctor > 2 ? <CheckCircle2 size={18} /> : <Stethoscope size={18} />}
                  </div>
                  <span className={styles.stepLabel}>Procedimiento</span>
                </div>
                <div className={styles.stepLine} />
                <div className={`${styles.step} ${pasoActivoDoctor >= 3 ? styles.stepActive : ""}`}>
                  <div className={styles.stepIcon}>
                    {pasoActivoDoctor > 3 ? <CheckCircle2 size={18} /> : <MapPin size={18} />}
                  </div>
                  <span className={styles.stepLabel}>Sede</span>
                </div>
                <div className={styles.stepLine} />
                <div className={`${styles.step} ${pasoActivoDoctor >= 4 ? styles.stepActive : ""}`}>
                  <div className={styles.stepIcon}>
                    <Calendar size={18} />
                  </div>
                  <span className={styles.stepLabel}>Fecha</span>
                </div>
              </div>

              <div className={styles.section}>
                <div className={styles.sectionHeader}>
                  <UserCircle size={18} className={styles.sectionIcon} aria-hidden="true" />
                  <h2 className={styles.sectionTitle}>1. Buscá un doctor</h2>
                </div>
                <p className={styles.sectionDescription}>
                  Escribí el nombre del doctor al que querés consultar.
                </p>
                <DoctorSearch
                  searchTerm={doctorSearchTerm}
                  onSearchChange={setDoctorSearchTerm}
                  suggestions={doctorSuggestions}
                  isLoading={isDoctorSearching}
                  onSelectDoctor={handleSelectDoctor}
                />
              </div>

              {doctorSeleccionado && (
                <div className={styles.section}>
                  <div className={styles.sectionHeader}>
                    <Stethoscope size={18} className={styles.sectionIcon} aria-hidden="true" />
                    <h2 className={styles.sectionTitle}>2. Seleccioná un procedimiento</h2>
                  </div>
                  <p className={styles.sectionDescription}>
                    Elegí el procedimiento que querés realizar con el doctor.
                  </p>
                  <select
                    className={styles.select}
                    value={doctorProcedimientoSeleccionado}
                    onChange={handleDoctorProcedimientoChange}
                  >
                    <option value="">Elegí un procedimiento...</option>
                    {doctorProcedimientos.map((proc) => (
                      <option key={proc.code} value={proc.code}>
                        {proc.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {doctorSeleccionado && doctorProcedimientoSeleccionado && (
                <div className={styles.section}>
                  <div className={styles.sectionHeader}>
                    <MapPin size={18} className={styles.sectionIcon} aria-hidden="true" />
                    <h2 className={styles.sectionTitle}>3. Seleccioná una sede</h2>
                  </div>
                  <p className={styles.sectionDescription}>
                    Elegí el centro médico donde atiende el doctor.
                  </p>
                  <SedeList
                    sedes={doctorSedes}
                    value={doctorSedeSeleccionada}
                    onChange={handleDoctorSedeChange}
                  />
                </div>
              )}

              {doctorSeleccionado && doctorProcedimientoSeleccionado && doctorSedeSeleccionada && (
                <div className={styles.section}>
                  <div className={styles.sectionHeader}>
                    <Calendar size={18} className={styles.sectionIcon} aria-hidden="true" />
                    <h2 className={styles.sectionTitle}>4. Elegí fecha</h2>
                  </div>
                  <p className={styles.sectionDescription}>
                    Seleccioná un día disponible para la consulta.
                  </p>
                  <DoctorDatePicker
                    value={doctorFechaSeleccionada}
                    onChange={handleDoctorDateChange}
                    availabilities={doctorSeleccionado.availabilities}
                    headquarterId={doctorSedeSeleccionada}
                  />
                </div>
              )}
            </>
          )}
        </main>
      </Container>

      <TimeSlotsModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        fecha={bookingMode === 'doctor' ? doctorFechaSeleccionada : fechaSeleccionada}
        slots={timeSlots}
        isLoading={isLoadingSlots}
        onSelectSlot={handleSelectSlot}
        sede={bookingMode === 'doctor' ? doctorSedeNombre : sedeNombre}
        procedimiento={bookingMode === 'doctor' ? doctorProcedimientoNombre : procedimientoSeleccionado?.name}
        doctor={doctorSeleccionado}
        slot={slotSeleccionado}
        onReset={handleReset}
        onContinue={handleContinue}
      />
    </PageLayout>
  );
}
