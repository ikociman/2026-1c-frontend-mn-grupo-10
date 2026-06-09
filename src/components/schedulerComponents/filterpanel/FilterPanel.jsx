import React from "react";
import Button from "../../ui/Button.jsx"; // Ajustá la ruta según tu estructura
import styles from "./FilterPanel.module.css";

export default function FilterPanel({ draftFilters, setDraftFilters, onApply, onClear }) {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setDraftFilters((current) => ({ ...current, [name]: value }));
    };

    return (
        <section className={styles.panel}>
            <div className={styles.filters}>
                <label className={styles.field}>
                    <span className={styles.fieldLabel}>Buscar Paciente / DNI</span>
                    <input
                        name="search"
                        type="text"
                        placeholder="Ej: Juan Perez o 30.123.456"
                        value={draftFilters.search}
                        onChange={handleChange}
                    />
                </label>

                <label className={styles.field}>
                    <span className={styles.fieldLabel}>Sede</span>
                    <select name="sede" value={draftFilters.sede} onChange={handleChange}>
                        <option value="Todas las sedes">Todas las sedes</option>
                        <option value="Palermo">Palermo</option>
                        <option value="Caballito">Caballito</option>
                    </select>
                </label>

                <label className={styles.field}>
                    <span className={styles.fieldLabel}>Estado</span>
                    <select name="status" value={draftFilters.status} onChange={handleChange}>
                        <option value="Todos">Todos</option>
                        <option value="En espera">En espera</option>
                        <option value="En consulta">En consulta</option>
                        <option value="Realizado">Realizado</option>
                        <option value="Cancelado">Cancelado</option>
                    </select>
                </label>

                <label className={styles.field}>
                    <span className={styles.fieldLabel}>Fecha</span>
                    <input name="date" type="date" value={draftFilters.date} onChange={handleChange} />
                </label>

                <div className={styles.filterButtonWrap}>
                    <Button type="button" className={styles.filterButton} onClick={onApply}>
                        Filtrar
                    </Button>
                    <Button type="button" variant="secondary" className={styles.clearButton} onClick={onClear}>
                        Limpiar filtros
                    </Button>
                </div>
            </div>
        </section>
    );
}