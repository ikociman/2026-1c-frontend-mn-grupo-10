import { useEffect, useReducer, useRef } from "react";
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
import { getSlots } from "../services/slotsService";
import { useSearchWithDebounce } from "../hooks/useSearchWithDebounce";
import { bookingReducer, bookingInitialState } from "../hooks/bookingReducer";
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
  const pendingSearchRef = useRef(searchParams.get("busqueda")?.trim() || "");
  const [state, dispatch] = useReducer(bookingReducer, bookingInitialState);

  const { mode, sede, procedimiento, doctor, fecha, slot, sedes, procedures, doctors, isModalOpen, timeSlots, isLoadingSlots, isLoadingSedes } = state;

  const isProcedureMode = mode === "procedure";
  const searchItems = isProcedureMode ? procedures : doctors;
  const searchField = isProcedureMode ? "name" : "name";

  const search = useSearchWithDebounce(searchItems, searchField);

  useEffect(() => {
    getHeadquarters().then((data) => dispatch({ type: "SET_SEDES", payload: data }));
  }, []);

  useEffect(() => {
    if (mode === "doctor") {
      getDoctors().then((data) => dispatch({ type: "SET_DOCTORS", payload: data }));
    }
  }, [mode]);

  useEffect(() => {
    if (isProcedureMode ? sede : doctor) {
      getProcedures().then((data) => dispatch({ type: "SET_PROCEDURES", payload: data }));
    }
  }, [isProcedureMode, sede, doctor]);

  useEffect(() => {
    if (!sede) return;
    const pending = pendingSearchRef.current;
    if (pending) {
      pendingSearchRef.current = "";
      search.setSearchTerm(pending);
    }
  }, [sede]);

  const handleSelectSede = (sedeId) => {
    search.reset();
    dispatch({ type: "SET_SEDE", payload: sedeId });
  };

  const handleSelectProcedure = (procedure) => {
    search.selectItem(procedure);
    dispatch({ type: "SET_PROCEDIMIENTO", payload: procedure });
  };

  const handleSelectDoctor = (doctor) => {
    search.selectItem(doctor);
    dispatch({ type: "SET_DOCTOR", payload: doctor });
  };

  const handleSelectDoctorProcedimiento = (event) => {
    const proc = procedures.find((p) => p.code === event.target.value);
    dispatch({ type: "SET_DOCTOR_PROCEDIMIENTO", payload: proc || null });
  };

  const handleSelectDoctorSede = (sedeId) => {
    dispatch({ type: "SET_DOCTOR_SEDE", payload: sedeId });
  };

  const fetchSlots = async (procedureCode, date, headquarterId, doctorId) => {
    dispatch({ type: "SET_FECHA", payload: date });
    dispatch({ type: "OPEN_MODAL" });

    const dateStr = date.toISOString().split("T")[0];
    const data = await getSlots({ procedureCode, date: dateStr, headquarterId });

    const filteredSlots = doctorId ? data.filter((s) => s.doctor.id === doctorId) : data;
    dispatch({ type: "SET_TIME_SLOTS", payload: filteredSlots });
  };

  const handleDateChange = (date) => {
    fetchSlots(procedimiento.code, date, sede);
  };

  const handleDoctorDateChange = (date) => {
    fetchSlots(procedimiento?.code, date, sede, doctor.id);
  };

  const handleSelectSlot = (slot) => dispatch({ type: "SELECT_SLOT", payload: slot });
  const handleCloseModal = () => dispatch({ type: "CLOSE_MODAL" });
  const handleModeChange = (newMode) => dispatch({ type: "SET_MODE", payload: newMode });

  const handleReset = () => {
    saveReservation(slot);
    dispatch({ type: "RESET" });
  };

  const handleContinue = () => {
    saveReservation(slot);
    dispatch({ type: "CLOSE_MODAL" });
    navigate("/confirmar-reserva");
  };

  const availableSedes = doctor
    ? sedes.filter((s) => doctor.headquartersIds.includes(s.id))
    : sedes;

  const doctorProcedimientos = doctor
    ? procedures.filter((p) => doctor.proceduresCodes.includes(p.code))
    : [];

  const sedeNombre = sede === "any" ? "Cualquier Sede" : sedes.find((s) => s.id === sede)?.name || "";
  const procedimientoNombre = procedimiento?.name || "";
  const doctorId = doctor?.id;

  const getPasoActivo = () => {
    if (isProcedureMode) {
      if (!sede) return 1;
      if (!procedimiento) return 2;
      return 3;
    }
    if (!doctor) return 1;
    if (!procedimiento) return 2;
    if (!sede) return 3;
    return 4;
  };

  const pasoActivo = getPasoActivo();

  const stepConfig = isProcedureMode
    ? [
        { icon: MapPin, label: "Sede" },
        { icon: Stethoscope, label: "Procedimiento" },
        { icon: Calendar, label: "Fecha y hora" },
      ]
    : [
        { icon: UserCircle, label: "Doctor" },
        { icon: Stethoscope, label: "Procedimiento" },
        { icon: MapPin, label: "Sede" },
        { icon: Calendar, label: "Fecha" },
      ];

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

          <BookingModeSwitch mode={mode} onModeChange={handleModeChange} />

          <div className={styles.stepper} aria-label="Pasos de reserva">
            {stepConfig.map((step, index) => {
              const stepNum = index + 1;
              const Icon = step.icon;
              return (
                <div key={step.label} className={styles.stepWrapper}>
                  <div className={`${styles.step} ${pasoActivo >= stepNum ? styles.stepActive : ""}`}>
                    <div className={styles.stepIcon}>
                      {pasoActivo > stepNum ? <CheckCircle2 size={18} /> : <Icon size={18} />}
                    </div>
                    <span className={styles.stepLabel}>{step.label}</span>
                  </div>
                  {index < stepConfig.length - 1 && <div className={styles.stepLine} />}
                </div>
              );
            })}
          </div>

          {isLoadingSedes ? (
            <SedeListSkeleton />
          ) : isProcedureMode ? (
            <>
              <div className={styles.section}>
                <div className={styles.sectionHeader}>
                  <MapPin size={18} className={styles.sectionIcon} aria-hidden="true" />
                  <h2 className={styles.sectionTitle}>1. Seleccioná una sede</h2>
                </div>
                <SedeList sedes={sedes} value={sede} onChange={(e) => handleSelectSede(e.target.value)} />
              </div>

              {sede && (
                <div className={styles.section}>
                  <div className={styles.sectionHeader}>
                    <Stethoscope size={18} className={styles.sectionIcon} aria-hidden="true" />
                    <h2 className={styles.sectionTitle}>2. Buscá un procedimiento</h2>
                  </div>
                  <ProcedureSearch
                    searchTerm={search.searchTerm}
                    onSearchChange={search.setSearchTerm}
                    suggestions={search.suggestions}
                    isLoading={search.isSearching}
                    onSelectProcedure={handleSelectProcedure}
                  />
                </div>
              )}

              {procedimiento && (
                <div className={styles.section}>
                  <div className={styles.sectionHeader}>
                    <Calendar size={18} className={styles.sectionIcon} aria-hidden="true" />
                    <h2 className={styles.sectionTitle}>3. Elegí fecha y horario</h2>
                  </div>
                  <DatePicker value={fecha} onChange={handleDateChange} />
                </div>
              )}
            </>
          ) : (
            <>
              <div className={styles.section}>
                <div className={styles.sectionHeader}>
                  <UserCircle size={18} className={styles.sectionIcon} aria-hidden="true" />
                  <h2 className={styles.sectionTitle}>1. Buscá un doctor</h2>
                </div>
                <DoctorSearch
                  searchTerm={search.searchTerm}
                  onSearchChange={search.setSearchTerm}
                  suggestions={search.suggestions}
                  isLoading={search.isSearching}
                  onSelectDoctor={handleSelectDoctor}
                />
              </div>

              {doctor && (
                <div className={styles.section}>
                  <div className={styles.sectionHeader}>
                    <Stethoscope size={18} className={styles.sectionIcon} aria-hidden="true" />
                    <h2 className={styles.sectionTitle}>2. Seleccioná un procedimiento</h2>
                  </div>
                  <select className={styles.select} value={procedimiento?.code || ""} onChange={handleSelectDoctorProcedimiento}>
                    <option value="">Elegí un procedimiento...</option>
                    {doctorProcedimientos.map((proc) => (
                      <option key={proc.code} value={proc.code}>{proc.name}</option>
                    ))}
                  </select>
                </div>
              )}

              {doctor && procedimiento && (
                <div className={styles.section}>
                  <div className={styles.sectionHeader}>
                    <MapPin size={18} className={styles.sectionIcon} aria-hidden="true" />
                    <h2 className={styles.sectionTitle}>3. Seleccioná una sede</h2>
                  </div>
                  <SedeList sedes={availableSedes} value={sede} onChange={(e) => handleSelectDoctorSede(e.target.value)} />
                </div>
              )}

              {doctor && procedimiento && sede && (
                <div className={styles.section}>
                  <div className={styles.sectionHeader}>
                    <Calendar size={18} className={styles.sectionIcon} aria-hidden="true" />
                    <h2 className={styles.sectionTitle}>4. Elegí fecha</h2>
                  </div>
                  <DoctorDatePicker
                    value={fecha}
                    onChange={handleDoctorDateChange}
                    availabilities={doctor.availabilities}
                    headquarterId={sede}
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
        fecha={fecha}
        slots={timeSlots}
        isLoading={isLoadingSlots}
        onSelectSlot={handleSelectSlot}
        sede={sedeNombre}
        procedimiento={procedimientoNombre}
        doctor={doctor}
        slot={slot}
        onReset={handleReset}
        onContinue={handleContinue}
      />
    </PageLayout>
  );
}
