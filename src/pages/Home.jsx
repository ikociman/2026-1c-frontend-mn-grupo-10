import PageLayout from "../components/layout/PageLayout";
import {
  DashboardSummary,
  Hero,
  SpecialtiesGrid,
} from "../components/home";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <PageLayout>
      <main id="main-content" className={styles.content}>
        <Hero />
        <DashboardSummary />
        <SpecialtiesGrid />
      </main>
    </PageLayout>
  );
}
