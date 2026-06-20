import { useState } from "react";
import Button from "../../ui/Button.jsx";
import styles from "./RescheduleForm.module.css";

export default function RescheduleForm({ appointment, onConfirm, onCancel }) {
    const [date, setDate] = useState(appointment?.date ?? "");
    const [time, setTime] = useState(appointment?.time ?? "");
    const [reason, setReason] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!date) {
            setError("Por favor, selecciona una fecha válida.");
            return;
        }
        if (!time) {
            setError("Por favor, selecciona una hora válida.");
            return;
        }
        setError("");
        onConfirm({ date, time, reason });
    };

    return (
        <form onSubmit={handleSubmit} className={styles.formContainer}>
            <p className={styles.infoText}>
                Reagendando turno para: <strong>{appointment.patient}</strong>
            </p>

            <label className={styles.field}>
                <span className={styles.fieldLabel}>Nueva Fecha</span>
                <input
                    type="date"
                    required
                    value={date}
                    className={styles.input}
                    onChange={(e) => setDate(e.target.value)}
                />
            </label>

            <label className={styles.field}>
                <span className={styles.fieldLabel}>Nueva Hora</span>
                <input
                    type="time"
                    required
                    value={time}
                    className={styles.input}
                    onChange={(e) => setTime(e.target.value)}
                />
            </label>

            <label className={styles.field}>
                <span className={styles.fieldLabel}>Motivo del cambio</span>
                <select
                    value={reason}
                    className={styles.select}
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

            {error && <p className={styles.errorMessage}>{error}</p>}

            <div className={styles.actionsWrapper}>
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