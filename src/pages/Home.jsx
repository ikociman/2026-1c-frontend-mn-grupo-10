import {
  DashboardSummary,
  Hero,
  SpecialtiesGrid,
} from '../components/home';

export default function Home() {
  return (
    <main>
      <Hero />
      <DashboardSummary />
      <SpecialtiesGrid />
    </main>
  );
}
