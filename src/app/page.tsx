import styles from "./page.module.css";
import Button from "@/components/ui/Button";

export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.card}>
        <p className={styles.label}>Button preview</p>
        <h1 className={styles.title}>Base theme and components</h1>
        <p className={styles.description}>
          Global colors, typography, and button variants built with CSS variables.
        </p>

        <div className={styles.actions}>
          <Button variant="primary" >Primary button</Button>
          <Button variant="secondary">Secondary button</Button>
        </div>
      </section>
    </main>
  );
}
