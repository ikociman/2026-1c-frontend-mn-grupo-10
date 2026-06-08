import React from "react";
import Button from "../ui/Button.jsx";
import styles from "./AvailabilityForm.module.css";

export default function AvailabilityForm({ sedes, onSubmit, onCancel }) {
    const handleLocalSubmit = (e) => {
        e.preventDefault();
        const elements = e.target.elements;
        const horaInicio = elements.horaInicio.value;
        const horaFin = elements.horaFin.value;

        if (horaInicio >= horaFin) {
            alert("La hora de inicio debe ser anterior a la hora de fin.");
            return;
        }

        const payload = {
            dia: elements.dia.value,
            lugar: elements.lugar.value,
            hora: `${horaInicio} - ${horaFin}`,
            tipo: elements.tipo.value,
        };

        onSubmit(payload);
    };

    return (
        <form onSubmit={handleLocalSubmit}>
            <div className={styles.formGroup}>
                <span className={styles.label}>Día de la semana</span>
                <select name="dia" className={styles.selectInput}>
                    <option value="Lunes">Lunes</option>
                    <option value="Martes">Martes</option>
                    <option value="Miércoles">Miércoles</option>
                    <option value="Jueves">Jueves</option>
                    <option value="Viernes">Viernes</option>
                </select>
            </div>

            <div className={styles.formGroup}>
                <span className={styles.label}>Clínica / Consultorio</span>
                <select name="lugar" required className={styles.selectInput}>
                    <option value="">Seleccione una sede...</option>
                    {sedes.map((sede) => (
                        <option key={sede.id} value={sede.nombre}>
                            {sede.nombre}
                        </option>
                    ))}
                </select>
            </div>

            <div className={styles.formGroup}>
                <span className={styles.label}>Rango Horario</span>
                <div className={styles.timeRangeWrapper}>
                    <div className={styles.timeInputBox}>
                        <label htmlFor="horaInicio" className={styles.subLabel}>Desde</label>
                        <input id="horaInicio" name="horaInicio" type="time" required className={styles.selectInput} />
                    </div>
                    <span className={styles.rangeSeparator}>–</span>
                    <div className={styles.timeInputBox}>
                        <label htmlFor="horaFin" className={styles.subLabel}>Hasta</label>
                        <input id="horaFin" name="horaFin" type="time" required className={styles.selectInput} />
                    </div>
                </div>
            </div>

            <div className={styles.formGroup}>
                <span className={styles.label}>Modalidad</span>
                <select name="tipo" className={styles.selectInput}>
                    <option value="Presencial">Presencial</option>
                    <option value="Virtual">Virtual</option>
                </select>
            </div>

            <div className={styles.actionsWrapper}>
                <Button type="button" variant="secondary" onClick={onCancel}>
                    Cancelar
                </Button>
                <Button type="submit">
                    Guardar disponibilidad
                </Button>
            </div>
        </form>
    );
}