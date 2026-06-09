import { Container } from "../ui";
import { NextAppointmentCard } from "../appointmentsHistory";
import ActionButtons from "./ActionButtons";
import Notifications from "./Notifications";
import styles from './DashboardSummary.module.css';

export default function DashboardSummary() {
  return (
    <section className={styles.section} aria-label="Resumen del panel">
      <Container>
        <div className={styles.grid}>
          <div className={styles.left}>
            <NextAppointmentCard />
            <ActionButtons />
          </div>
          <div className={styles.right}>
            <Notifications />
          </div>
        </div>
      </Container>
    </section>
  );
}
