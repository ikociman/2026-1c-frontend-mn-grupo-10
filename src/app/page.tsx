import styles from "./page.module.css";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";

export default function Home() {
  return (
    <main className={styles.main}>
      <Container>
        <Card>
          <p className={styles.label}>Button preview</p>
          <h1 className={styles.title}>Base theme and components</h1>
          <p className={styles.description}>
            Global colors, typography, and button variants built with CSS variables.
          </p>

          <div className={styles.actions}>
            <Button variant="primary">Primary button</Button>
            <Button variant="secondary">Secondary button</Button>
          </div>
        </Card>
      </Container>
    </main>
  );
}
