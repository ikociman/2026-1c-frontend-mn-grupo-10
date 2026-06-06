import { useState } from "react";
import Button from "../../components/ui/Button";
import styles from "./SchedulerPage.module.css";
// Reutilizamos clases como .field, .fieldLabel para mantener la consistencia

export default function RescheduleForm({ appointment, onConfirm, onCancel }) {
    const [date, setDate] = useState("");
    const [reason, setReason] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!date) {
            setError("Por favor, seleccioná una fecha válida.");
            return;
        }
        setError("");
        onConfirm({ date, reason });
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <p style={{ margin: 0, color: "#475569", fontSize: "0.95rem" }}>
                Reagendando turno para: <strong>{appointment.patient}</strong>
            </p>

            <label className={styles.field}>
                <span className={styles.fieldLabel}>Nueva Fecha</span>
                <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />
            </label>

            <label className={styles.field}>
                <span className={styles.fieldLabel}>Motivo del cambio</span>
                <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                >
                    <option value="">Seleccione un motivo...</option>
                    <option value="Superposición horaria">Superposición horaria</option>
                    <option value="Problema de transporte">Problema de transporte</option>
                    <option value="Solicitud del paciente">Solicitud del paciente</option>
                    <option value="Ausencia médica">Ausencia del profesional</option>
                    <option value="Otro">Otro motivo</option>
                </select>
            </label>

            {error && <p style={{ color: "#bf2626", margin: 0, fontSize: "0.85rem" }}>{error}</p>}

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", marginTop: "0.5rem" }}>
                <Button type="button" variant="secondary" onClick={onCancel}>
                    Cancelar
                </Button>
                <Button type="submit">
                    Confirmar Cambio
                </Button>
            </div>
        </form>
    );
}