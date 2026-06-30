import PageLayout from "../../components/layout/PageLayout.jsx";
import {
  DashboardSummary,
  Hero,
  SpecialtiesGrid,
} from "../../components/home/index.js";
import DoctorHomeSummary from "../../components/home/DoctorHomeSummary.jsx";
import { useAuth } from "../../contexts/useAuth";
import styles from "./Home.module.css";

export default function Home() {
  const { isPatient, isDoctor } = useAuth();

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

        {!isPatient && !isDoctor && (<> <SpecialtiesGrid /> </>)}
      </main>
    </PageLayout>
  );
}
