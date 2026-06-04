import styles from './SedeList.module.css';

export default function SedeList({ sedes, value, onChange }) {
  return (
    <select
      className={styles.select}
      value={value}
      onChange={onChange}
    >
      <option value="">Seleccionar sede</option>
      {sedes.map((sede) => (
        <option key={sede.id} value={sede.id}>
          {sede.nombre}
        </option>
      ))}
    </select>
  );
}
