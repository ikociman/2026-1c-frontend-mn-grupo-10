import {useEffect, useState } from "react";
import Button from "../../ui/Button.jsx"; // Ajustá la ruta según tu estructura
import styles from "./FilterPanel.module.css";
import { getHeadquarters } from "../../../services/headquartersService.js";

export default function FilterPanel({ draftFilters, setDraftFilters, onApply, onClear }) {
     const [headquartersList, setHeadquartersList] = useState([]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setDraftFilters((current) => ({ ...current, [name]: value }));
    };

      useEffect(() => {
        const fetchHeadqurters = async () => {
          try {
            const data = await getHeadquarters();
            setHeadquartersList(data);
          } catch (err) {
            console.error("Error al traer las sedes:", err);          }
        };
    
        fetchHeadqurters();
      }, []);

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
                        <option value="Todas las sedes">Todas</option>
                        {headquartersList.map((sede) => (
                            <option key={sede.id || sede.name} value={sede.name}>
                                {sede.name} {sede.address ? `- ${sede.address}` : ""}
                            </option>
                        ))}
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
