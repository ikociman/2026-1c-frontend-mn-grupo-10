import PageLayout from "../components/layout/PageLayout";
import {
  DashboardSummary,
  Hero,
  SpecialtiesGrid,
} from "../components/home";
import DoctorHomeSummary from "../components/home/DoctorHomeSummary";
import { useUserRole } from "../contexts/UserRoleContext";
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
