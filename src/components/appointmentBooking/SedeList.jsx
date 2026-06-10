import styles from './SedeList.module.css';

export default function SedeList({ sedes, value, onChange }) {
  return (
    <select
      className={styles.select}
      value={value}
      onChange={onChange}
    >
      <option value="">Elegí un centro médico...</option>
      <option value="any">Todas las Sedes</option>
      {sedes.map((sede) => (
        <option key={sede.id} value={sede.id}>
          {sede.name}
        </option>
      ))}
    </select>
  );
}
