import { Link } from "react-router-dom";
import { CalendarIcon, GlobeIcon } from "@/components/icons/Icons";
import { Card, Container } from "@/components/ui";
import Notifications from "./Notifications";
import styles from "./DoctorHomeSummary.module.css";

const DOCTOR_ACTIONS = [
  {
    to: "/agenda",
    label: "Agenda médica",
    icon: CalendarIcon,
  },
  {
    to: "/disponibilidades",
    label: "Disponibilidades",
    icon: GlobeIcon,
  },
];

export default function DoctorHomeSummary() {
  return (
    <section className={styles.section} aria-label="Panel del médico">
      <Container>
        <div className={styles.layout}>
          <div className={styles.left}>
            <div className={styles.grid} role="list" aria-label="Acciones del médico">
              {DOCTOR_ACTIONS.map(({ to, label, icon: Icon }) => (
                <Link key={to} to={to} className={styles.action} role="listitem">
                  <Card className={styles.card}>
                    <Icon className={styles.icon} width={20} height={20} />
                    <span className={styles.label}>{label}</span>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
          <div className={styles.right}>
            <Notifications />
          </div>
        </div>
      </Container>
    </section>
  );
}
