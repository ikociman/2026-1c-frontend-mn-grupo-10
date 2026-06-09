import { Link } from "react-router-dom";
import { CalendarIcon, GlobeIcon } from "../icons/Icons";
import { Card, Container } from "../ui";
import styles from "./DoctorHomeSummary.module.css";

const DOCTOR_ACTIONS = [
  {
    to: "/scheduler",
    label: "Agenda médica",
    icon: CalendarIcon,
  },
  {
    to: "/availabilities",
    label: "Disponibilidades",
    icon: GlobeIcon,
  },
];

export default function DoctorHomeSummary() {
  return (
    <section className={styles.section} aria-label="Panel del médico">
      <Container>
        <div className={styles.grid} role="list">
          {DOCTOR_ACTIONS.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} className={styles.action} role="listitem">
              <Card className={styles.card}>
                <Icon className={styles.icon} width={20} height={20} />
                <span className={styles.label}>{label}</span>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
