import PageLayout from "../../components/layout/PageLayout.jsx";
import {
  DashboardSummary,
  Hero,
  SpecialtiesGrid,
} from "../../components/home/index.js";
import DoctorHomeSummary from "../../components/home/DoctorHomeSummary.jsx";
import { useUserRole } from "../../contexts/UserRoleContext.jsx";
import styles from "./Home.module.css";

export default function Home() {
  const { isPatient, isDoctor } = useUserRole();

  return (
    <PageLayout>
      <main id="main-content" className={styles.content}>
        <Hero />
        {isPatient && (
          <>
            <DashboardSummary />
            <SpecialtiesGrid />
          </>
        )}
        {isDoctor && <DoctorHomeSummary />}
      </main>
    </PageLayout>
  );
}
