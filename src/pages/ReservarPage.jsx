import { useState, useEffect, useRef } from 'react';
import {Footer, Header, Container} from "../components/ui/index.jsx";
import styles from './ReservarPage.module.css';
import SedeList from "../components/ui/SedeList.jsx";
import SedeListSkeleton from "../components/ui/SedeListSkeleton.jsx";
import ProcedureSearch from "../components/ui/ProcedureSearch.jsx";
import DatePicker from "../components/ui/DatePicker.jsx";
import TimeSlotsModal from "../components/ui/TimeSlotsModal.jsx";

const sedes = [
    { id: 1, nombre: 'Sede Centro' },
    { id: 2, nombre: 'Sede Palermo' },
    { id: 3, nombre: 'Sede Belgrano' },
];

const procedimientos = [
    { id: 1, nombre: 'Consulta Cardiológica' },
    { id: 2, nombre: 'Consulta Dermatológica' },
    { id: 3, nombre: 'Ecografía Abdominal' },
    { id: 4, nombre: 'Electrocardiograma' },
    { id: 5, nombre: 'Análisis de Sangre' },
    { id: 6, nombre: 'Radiografía de Tórax' },
    { id: 7, nombre: 'Resonancia Magnética' },
    { id: 8, nombre: 'Tomografía Computada' },
];

const mockTimeSlots = [
    { id: 1, hora: '08:00' },
    { id: 2, hora: '08:30' },
    { id: 3, hora: '09:00' },
    { id: 4, hora: '09:30' },
    { id: 5, hora: '10:00' },
    { id: 6, hora: '10:30' },
    { id: 7, hora: '11:00' },
    { id: 8, hora: '11:30' },
    { id: 9, hora: '14:00' },
    { id: 10, hora: '14:30' },
    { id: 11, hora: '15:00' },
    { id: 12, hora: '15:30' },
    { id: 13, hora: '16:00' },
    { id: 14, hora: '16:30' },
    { id: 15, hora: '17:00' },
];

const ReservarPage = () => {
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
                proc.nombre.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setSuggestions(filtered);
            setIsSearching(false);
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm, sedeSeleccionada]);

    const handleSelectProcedure = (procedure) => {
        isManualSelectionRef.current = true;
        setSearchTerm(procedure.nombre);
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
            setTimeSlots(mockTimeSlots);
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
        setSedeSeleccionada('');
        setSearchTerm('');
        setSuggestions([]);
        setProcedimientoSeleccionado(null);
        setFechaSeleccionada(null);
        setSlotSeleccionado(null);
        setIsModalOpen(false);
    };

    const handleContinue = () => {
        // TODO: navegar a la siguiente pantalla o confirmar reserva
        setIsModalOpen(false);
    };

    const sedeNombre = sedesData.find(s => s.id === Number(sedeSeleccionada))?.nombre || '';

    return (
        <div className={styles.appContainer}>
            <Header />
            <Container>
                <main className={styles.content}>
                    <h2>Reservar</h2>
                    {isLoading ? (
                        <SedeListSkeleton />
                    ) : (
                        <>
                            <SedeList 
                                sedes={sedesData} 
                                value={sedeSeleccionada}
                                onChange={(e) => setSedeSeleccionada(e.target.value)}
                            />
                            {sedeSeleccionada && (
                                <ProcedureSearch 
                                    searchTerm={searchTerm}
                                    onSearchChange={setSearchTerm}
                                    suggestions={suggestions}
                                    isLoading={isSearching}
                                    onSelectProcedure={handleSelectProcedure}
                                />
                            )}
                            {procedimientoSeleccionado && (
                                <DatePicker 
                                    value={fechaSeleccionada}
                                    onChange={handleDateChange}
                                />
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
                procedimiento={procedimientoSeleccionado?.nombre}
                slot={slotSeleccionado}
                onReset={handleReset}
                onContinue={handleContinue}
            />
        </div>
    );
};

export default ReservarPage;