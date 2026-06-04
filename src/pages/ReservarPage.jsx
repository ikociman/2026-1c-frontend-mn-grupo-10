import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Stethoscope, Calendar, CheckCircle2 } from 'lucide-react';
import {Footer, Header, Container} from "../components/ui/index.jsx";
import styles from './ReservarPage.module.css';
import SedeList from "../components/ui/SedeList.jsx";
import SedeListSkeleton from "../components/ui/SedeListSkeleton.jsx";
import ProcedureSearch from "../components/ui/ProcedureSearch.jsx";
import DatePicker from "../components/ui/DatePicker.jsx";
import TimeSlotsModal from "../components/ui/TimeSlotsModal.jsx";
import { sedes, procedimientos, mockTimeSlots } from "../mocks/reservaData.js";

const ReservarPage = () => {
    const navigate = useNavigate();
    const [sedesData, setSedesData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [sedeSeleccionada, setSedeSeleccionada] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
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
            
            // TODO: reemplazar con axios.get('/api/sedes')
            await new Promise(resolve => setTimeout(resolve, 500));
            
            setSedesData(sedes);
            setIsLoading(false);
        };
        fetchSedes();
    }, []);

    // Resetear campos siguientes cuando cambia la sede
    useEffect(() => {
        if (sedeSeleccionada) {
            setSearchTerm('');
            setSuggestions([]);
            setProcedimientoSeleccionado(null);
            setFechaSeleccionada(null);
            setSlotSeleccionado(null);
        }
    }, [sedeSeleccionada]);

    // Resetear fecha y slot cuando cambia el procedimiento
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

        // TODO: reemplazar con axios.get('/api/procedimientos?search=' + searchTerm + '&sedeId=' + sedeSeleccionada)
        const timer = setTimeout(() => {
            const filtered = procedimientos.filter(proc =>
                proc.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setSuggestions(filtered);
            setIsSearching(false);
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm, sedeSeleccionada]);

    const handleSelectProcedure = (procedure) => {
        isManualSelectionRef.current = true;
        setSearchTerm(procedure.name);
        setSuggestions([]);
        setProcedimientoSeleccionado(procedure);
        // TODO: manejar selección de procedimiento
    };

    const handleDateChange = (date) => {
        setFechaSeleccionada(date);
        setIsModalOpen(true);
        setIsLoadingSlots(true);
        setSlotSeleccionado(null);

        // TODO: reemplazar con axios.get('/api/slots?sedeId=' + sedeSeleccionada + '&procedimientoId=' + procedimientoSeleccionado.id + '&fecha=' + date.toISOString())
        setTimeout(() => {
            // Filtrar slots por sede seleccionada
            const sedeNombre = sedesData.find(s => s.id === Number(sedeSeleccionada))?.nombre;
            const filteredSlots = mockTimeSlots.filter(slot => 
                slot.headquarter.name === sedeNombre &&
                slot.procedure.id === procedimientoSeleccionado.id
            );
            setTimeSlots(filteredSlots);
            setIsLoadingSlots(false);
        }, 500);
    };

    const handleSelectSlot = (slot) => {
        setSlotSeleccionado(slot);
        // TODO: manejar selección de slot
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleReset = () => {
        const reservasGuardadas = JSON.parse(localStorage.getItem('reservas') || '[]');
        reservasGuardadas.push(slotSeleccionado);
        localStorage.setItem('reservas', JSON.stringify(reservasGuardadas));

        setSedeSeleccionada('');
        setSearchTerm('');
        setSuggestions([]);
        setProcedimientoSeleccionado(null);
        setFechaSeleccionada(null);
        setSlotSeleccionado(null);
        setIsModalOpen(false);
    };

    const handleContinue = () => {
        const reservasGuardadas = JSON.parse(localStorage.getItem('reservas') || '[]');
        reservasGuardadas.push(slotSeleccionado);
        localStorage.setItem('reservas', JSON.stringify(reservasGuardadas));

        setIsModalOpen(false);
        navigate('/cart');
    };

    const sedeNombre = sedesData.find(s => s.id === Number(sedeSeleccionada))?.nombre || '';

    const getPasoActivo = () => {
        if (!sedeSeleccionada) return 1;
        if (!procedimientoSeleccionado) return 2;
        return 3;
    };

    const pasoActivo = getPasoActivo();

    return (
        <div className={styles.appContainer}>
            <Header />
            <Container>
                <main className={styles.content}>
                    <div className={styles.pageHeader}>
                        <div>
                            <h2 className={styles.pageTitle}>Reservar turno</h2>
                            <p className={styles.pageDescription}>
                                Seleccioná una sede, un procedimiento y elegí el horario que más te convenga.
                            </p>
                        </div>
                    </div>

                    <div className={styles.stepper}>
                        <div className={`${styles.step} ${pasoActivo >= 1 ? styles.stepActive : ''}`}>
                            <div className={styles.stepIcon}>
                                {pasoActivo > 1 ? <CheckCircle2 size={18} /> : <MapPin size={18} />}
                            </div>
                            <span className={styles.stepLabel}>Sede</span>
                        </div>
                        <div className={styles.stepLine}></div>
                        <div className={`${styles.step} ${pasoActivo >= 2 ? styles.stepActive : ''}`}>
                            <div className={styles.stepIcon}>
                                {pasoActivo > 2 ? <CheckCircle2 size={18} /> : <Stethoscope size={18} />}
                            </div>
                            <span className={styles.stepLabel}>Procedimiento</span>
                        </div>
                        <div className={styles.stepLine}></div>
                        <div className={`${styles.step} ${pasoActivo >= 3 ? styles.stepActive : ''}`}>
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
                                    <MapPin size={18} className={styles.sectionIcon} />
                                    <h3 className={styles.sectionTitle}>1. Seleccioná una sede</h3>
                                </div>
                                <p className={styles.sectionDescription}>
                                    Elegí el centro médico donde querés atender-te.
                                </p>
                                <SedeList 
                                    sedes={sedesData} 
                                    value={sedeSeleccionada}
                                    onChange={(e) => setSedeSeleccionada(e.target.value)}
                                />
                            </div>

                            {sedeSeleccionada && (
                                <div className={styles.section}>
                                    <div className={styles.sectionHeader}>
                                        <Stethoscope size={18} className={styles.sectionIcon} />
                                        <h3 className={styles.sectionTitle}>2. Buscá un procedimiento</h3>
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
                                        <Calendar size={18} className={styles.sectionIcon} />
                                        <h3 className={styles.sectionTitle}>3. Elegí fecha y horario</h3>
                                    </div>
                                    <p className={styles.sectionDescription}>
                                        Seleccioná un día disponible y elegí el turno con el médico.
                                    </p>
                                    <DatePicker 
                                        value={fechaSeleccionada}
                                        onChange={handleDateChange}
                                    />
                                </div>
                            )}
                        </>
                    )}
                </main>
            </Container>
            <Footer />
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
        </div>
    );
};

export default ReservarPage;