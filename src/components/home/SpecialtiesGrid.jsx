import { SPECIALTIES } from '../../constants/specialties';
import { Container } from '../ui';
import SpecialtyCard from './SpecialtyCard';
import styles from './SpecialtiesGrid.module.css';

export default function SpecialtiesGrid() {
  return (
    <section className={styles.section} aria-labelledby="specialties-heading">
      <Container>
        <h2 id="specialties-heading" className={styles.heading}>
          Especialidades Médicas
        </h2>
        <div className={styles.grid} role="list" aria-label="Lista de especialidades médicas">
          {SPECIALTIES.map((specialty) => (
            <SpecialtyCard key={specialty.id} {...specialty} />
          ))}
        </div>
      </Container>
    </section>
  );
}
