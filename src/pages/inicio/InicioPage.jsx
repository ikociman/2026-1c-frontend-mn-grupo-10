import PageLayout from "@/components/layout/PageLayout.jsx";
import {
  DashboardSummary,
  Hero,
  SpecialtiesGrid,
} from "./components/index.js";
import DoctorHomeSummary from "./components/DoctorHomeSummary.jsx";
import { useAuth } from "@/contexts/useAuth";
import styles from "./InicioPage.module.css";

export default function InicioPage() {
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
