import React from "react";
import Button from "../../ui/Button.jsx";
import styles from "./AvailabilityForm.module.css";

export default function AvailabilityForm({ sedes, onSubmit, onCancel, initialValues }) {

    // Si viene un bloque para editar, separamos la hora (ej: "08:00 - 13:00") en inicio y fin
    const [defaultDesde, defaultHasta] = initialValues?.hora
        ? initialValues.hora.split(" - ")
        : ["", ""];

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
                {/* Usamos defaultValue para que React precargue el valor si estamos editando */}
                <select name="dia" className={styles.selectInput} defaultValue={initialValues?.dia || "Lunes"}>
                    <option value="Lunes">Lunes</option>
                    <option value="Martes">Martes</option>
                    <option value="Miércoles">Miércoles</option>
                    <option value="Jueves">Jueves</option>
                    <option value="Viernes">Viernes</option>
                </select>
            </div>

            <div className={styles.formGroup}>
                <span className={styles.label}>Clínica / Consultorio</span>
                <select name="lugar" required className={styles.selectInput} defaultValue={initialValues?.lugar || ""}>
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
                        <input
                            id="horaInicio"
                            name="horaInicio"
                            type="time"
                            required
                            className={styles.selectInput}
                            defaultValue={defaultDesde}
                        />
                    </div>
                    <span className={styles.rangeSeparator}>–</span>
                    <div className={styles.timeInputBox}>
                        <label htmlFor="horaFin" className={styles.subLabel}>Hasta</label>
                        <input
                            id="horaFin"
                            name="horaFin"
                            type="time"
                            required
                            className={styles.selectInput}
                            defaultValue={defaultHasta}
                        />
                    </div>
                </div>
            </div>

            <div className={styles.formGroup}>
                <span className={styles.label}>Modalidad</span>
                <select name="tipo" className={styles.selectInput} defaultValue={initialValues?.tipo || "Presencial"}>
                    <option value="Presencial">Presencial</option>
                    <option value="Virtual">Virtual</option>
                </select>
            </div>

            <div className={styles.actionsWrapper}>
                <Button type="button" variant="secondary" onClick={onCancel}>
                    Cancelar
                </Button>
                <Button type="submit">
                    {initialValues ? "Guardar cambios" : "Guardar disponibilidad"}
                </Button>
            </div>
        </form>
    );
}