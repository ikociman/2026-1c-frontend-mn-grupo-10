import styles from "../page.module.css";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function Home() {
    return (
        <main className={styles.main}>
            <Container>
                <Card>
                    <h1>¿Qué procedimiento necesitas realizar?</h1>
                    <p>
                        Selecciona una especialidad médica o busca el procedimiento específico para comenzar a agendar tu cita.
                    </p>
                    <Input
                    type="text"
                    placeholder="Ej: Consulta General, Radiografía, Dermatología..."
                    />
                    <div className={styles.actions}>
                        <Button variant="primary">Primary button</Button>
                        <Button variant="secondary">Secondary button</Button>
                    </div>

                </Card>
            </Container>
        </main>
    );
}
