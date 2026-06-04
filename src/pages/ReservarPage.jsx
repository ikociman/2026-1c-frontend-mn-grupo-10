import { useState, useEffect, useRef } from 'react';
import {Footer, Header, Container} from "../components/ui/index.jsx";
import styles from './ReservarPage.module.css';
import SedeList from "../components/ui/SedeList.jsx";
import SedeListSkeleton from "../components/ui/SedeListSkeleton.jsx";
import ProcedureSearch from "../components/ui/ProcedureSearch.jsx";
import DatePicker from "../components/ui/DatePicker.jsx";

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

    useEffect(() => {
        const fetchSedes = async () => {
            setIsLoading(true);
            
            // TODO: reemplazar con axios.get('/api/sedes')
            await new Promise(resolve => setTimeout(resolve, 1500));
            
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
        }, 2000);

        return () => clearTimeout(timer);
    }, [searchTerm, sedeSeleccionada]);

    const handleSelectProcedure = (procedure) => {
        isManualSelectionRef.current = true;
        setSearchTerm(procedure.nombre);
        setSuggestions([]);
        setProcedimientoSeleccionado(procedure);
        // TODO: manejar selección de procedimiento
    };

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
                                    onChange={setFechaSeleccionada}
                                />
                            )}
                        </>
                    )}
                </main>
            </Container>
            <Footer />
        </div>
    );
};

export default ReservarPage;