import { useState, useEffect } from 'react';
import {Footer, Header, Container} from "../components/ui/index.jsx";
import styles from './ReservarPage.module.css';
import SedeList from "../components/ui/SedeList.jsx";
import SedeListSkeleton from "../components/ui/SedeListSkeleton.jsx";

const sedes = [
    { id: 1, nombre: 'Sede Centro' },
    { id: 2, nombre: 'Sede Palermo' },
    { id: 3, nombre: 'Sede Belgrano' },
];

const ReservarPage = () => {
    const [sedesData, setSedesData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchSedes = async () => {
            setIsLoading(true);
            
            // TODO: reemplazar con axios.get('/api/sedes')
            // Simulo un tiempo para ver como funciona
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            setSedesData(sedes);
            setIsLoading(false);
        };
        fetchSedes();
    }, []);

    return (
        <div className={styles.appContainer}>
            <Header />
            <Container>
                <main className={styles.content}>
                    <h2>Reservar</h2>
                    {isLoading ? <SedeListSkeleton /> : <SedeList sedes={sedesData} />}
                </main>
            </Container>
            <Footer />
        </div>
    );
};

export default ReservarPage;