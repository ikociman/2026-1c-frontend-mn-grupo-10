import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import Container from "../../components/ui/Container.jsx";
import styles from "./HomePage.module.css";

export default function HomePage() {
  return (
    <main className={styles.main}>
      <Container>
        <p>Text on surface</p>
        <Card className={styles.card}>
          <h1>Base theme and components</h1>
          <h2>h2 title</h2>
          <h3>h3 title</h3>
          <h4>h4 title</h4>
          <p>Global colors, typography, and button variants built with CSS variables.</p>

          <div className={styles.actions}>
            <Button variant="primary">Primary button</Button>
            <Button variant="secondary">Secondary button</Button>
          </div>
        </Card>
      </Container>
    </main>
  );
}

