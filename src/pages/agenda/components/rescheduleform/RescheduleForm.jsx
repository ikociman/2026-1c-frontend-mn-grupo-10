import { useState } from "react";
import Button from "@/components/ui/Button.jsx";
import styles from "./RescheduleForm.module.css";

export default function RescheduleForm({ 
    appointment,
    onConfirm,
    onCancel,
    serverError = "",
    isSubmitting = false
}) {
    const initialDate = appointment?.dateHour ? appointment.dateHour.split("T")[0] : "";
    const initialTime = appointment?.dateHour ? appointment.dateHour.split("T")[1].substring(0, 5) : "";

    const [date, setDate] = useState(initialDate);
    const [time, setTime] = useState(initialTime);
    const [reason, setReason] = useState("");
    const [validationError, setValidationError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!date) {
            setValidationError("Por favor, selecciona una fecha válida.");
            return;
        }
        if (!time) {
            setValidationError("Por favor, selecciona una hora válida.");
            return;
        }
        setValidationError("");
        onConfirm({ date, time, reason });
    };

    // Prioriza el error de validación local; si no hay, muestra el que vino del backend
    const displayError = validationError || serverError;

    return (
        <form onSubmit={handleSubmit} className={styles.formContainer} aria-describedby={displayError ? "reschedule-error" : undefined}>
            <p className={styles.infoText}>
                {/* 2. Corrección principal: acceder a .name */}
                Reagendando turno para: <strong>{appointment?.patient?.name}</strong>
            </p>

            <label className={styles.field}>
                <span className={styles.fieldLabel}>Nueva Fecha</span>
                <input
                    type="date"
                    required
                    value={date}
                    className={styles.input}
                    onChange={(e) => setDate(e.target.value)}
                    disabled={isSubmitting}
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
                    disabled={isSubmitting}
                />
            </label>

            <label className={styles.field}>
                <span className={styles.fieldLabel}>Motivo del cambio</span>
                <select
                    value={reason}
                    className={styles.select}
                    onChange={(e) => setReason(e.target.value)}
                    disabled={isSubmitting}
                >
                    <option value="">Seleccione un motivo...</option>
                    <option value="Superposición horaria">Superposición horaria</option>
                    <option value="Problema de transporte">Problema de transporte</option>
                    <option value="Solicitud del paciente">Solicitud del paciente</option>
                    <option value="Ausencia médica">Ausencia del profesional</option>
                    <option value="Otro">Otro motivo</option>
                </select>
            </label>

            {displayError && <p id="reschedule-error" className={styles.errorMessage} role="alert">{displayError}</p>}

            <div className={styles.actionsWrapper}>
                <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
                    Cancelar
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Guardando..." : "Confirmar Cambio"}
                </Button>
            </div>
        </form>
    );
}
