import { useQuery } from "@tanstack/react-query";
import Button from "../../ui/Button.jsx"; // Ajustá la ruta según tu estructura
import styles from "./FilterPanel.module.css";
import { getHeadquarters } from "../../../services/headquartersService.js";

export default function FilterPanel({ draftFilters, setDraftFilters, onApply, onClear }) {
    const { data: headquartersList = [], isError: hasHeadquartersError, isLoading: isLoadingHeadquarters } = useQuery({
        queryKey: ["headquarters"],
        queryFn: getHeadquarters,
    });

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
                    <select
                        name="headquarterId"
                        value={draftFilters.headquarterId}
                        onChange={handleChange}
                        disabled={isLoadingHeadquarters || hasHeadquartersError}
                    >
                        <option value="">
                            {isLoadingHeadquarters ? "Cargando sedes..." : "Todas"}
                        </option>
                        {headquartersList.map((sede) => (
                            <option key={sede.id || sede.name} value={sede.id}>
                                {sede.name} {sede.address ? `- ${sede.address}` : ""}
                            </option>
                        ))}
                    </select>
                    {isLoadingHeadquarters && <span className={styles.helperText}>Consultando sedes...</span>}
                    {hasHeadquartersError && <span className={styles.errorText}>No se pudieron cargar las sedes.</span>}
                </label>

                <label className={styles.field}>
                    <span className={styles.fieldLabel}>Estado</span>
                    <select name="state" value={draftFilters.state} onChange={handleChange}>
                        <option value="">Todos</option>
                        <option value="RESERVED">En espera</option>
                        <option value="CONFIRMED">En consulta</option>
                        <option value="DONE">Realizado</option>
                        <option value="CANCELED">Cancelado</option>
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
