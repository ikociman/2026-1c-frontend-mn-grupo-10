import { useState } from "react";
import Button from "@/components/ui/Button";
import { WEEK_DAYS } from "@/mocks/doctorAvailabilities";
import styles from "./AvailabilityForm.module.css";

const EMPTY_FORM = {
  weekDay: "MONDAY",
  startTime: "09:00",
  endTime: "13:00",
  headquarterId: "",
};

function apiTimeToInputValue(time) {
  if (!time) return "";
  return time.slice(0, 5);
}

function inputTimeToApiValue(time) {
  return `${time}:00`;
}

function getMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export default function AvailabilityForm({
  headquarters,
  initialValue,
  onSubmit,
  onCancel,
  validateAvailability,
  serverError,
  isLoading
}) {
  const [form, setForm] = useState(() => {
    if (!initialValue) {
      return { ...EMPTY_FORM, headquarterId: headquarters[0]?.id ?? "" };
    }

    return {
      weekDay: initialValue.weekDay,
      startTime: apiTimeToInputValue(initialValue.startTime),
      endTime: apiTimeToInputValue(initialValue.endTime),
      headquarterId: initialValue.headquarterId,
    };
  });
  const [error, setError] = useState("");
  const displayError = error || serverError;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.weekDay || !form.startTime || !form.endTime || !form.headquarterId) {
      setError("Completá todos los campos para guardar la disponibilidad.");
      return;
    }

    if (getMinutes(form.endTime) <= getMinutes(form.startTime)) {
      setError("La hora de fin debe ser posterior a la hora de inicio.");
      return;
    }

    const nextAvailability = {
      weekDay: form.weekDay,
      startTime: inputTimeToApiValue(form.startTime),
      endTime: inputTimeToApiValue(form.endTime),
      headquarterId: form.headquarterId,
    };

    const validationError = validateAvailability?.(nextAvailability);
    if (validationError) {
      setError(validationError);
      return;
    }

    onSubmit(nextAvailability);

    if (!initialValue) {
      setForm({ ...EMPTY_FORM, headquarterId: headquarters[0]?.id ?? "" });
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate aria-describedby={displayError ? "availability-form-error" : undefined}>
      <div className={styles.formHeader}>
        <h2>{initialValue ? "Editar disponibilidad" : "Nueva disponibilidad"}</h2>
        <p>Elegí una sede disponible para el doctor. El id se guarda internamente.</p>
      </div>

      <div className={styles.grid}>
        <label className={styles.field}>
          <span>Día</span>
          <select name="weekDay" value={form.weekDay} onChange={handleChange}>
            {WEEK_DAYS.map((day) => (
              <option key={day.value} value={day.value}>
                {day.label}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.field}>
          <span>Hora inicio</span>
          <input
            type="time"
            name="startTime"
            value={form.startTime}
            onChange={handleChange}
            disabled={isLoading}
          />
        </label>

        <label className={styles.field}>
          <span>Hora fin</span>
          <input
              type="time"
              name="endTime"
              value={form.endTime}
              onChange={handleChange}
              disabled={isLoading}
          />
        </label>

        <label className={`${styles.field} ${styles.fullField}`}>
          <span>Sede</span>
          <select name="headquarterId" value={form.headquarterId} onChange={handleChange}>
            {headquarters.map((headquarter) => (
              <option key={headquarter.id} value={headquarter.id}>
                {headquarter.name} - {headquarter.address}
              </option>
            ))}
          </select>
        </label>
      </div>

      {displayError && (
        <p id="availability-form-error" className={error ? styles.error : styles.serverError} role="alert">
          {displayError}
        </p>
      )}

      <div className={styles.actions}>
        {initialValue && (
          <Button
              type="button"
              variant="secondary"
              onClick={onCancel}
              disabled={isLoading}>
            Cancelar
          </Button>
        )}
        <Button
            type="submit"
            disabled={isLoading}
        >
          {isLoading ? "Guardar cambios" : "Agregar"}
        </Button>
      </div>
    </form>
  );
}
