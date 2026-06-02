import Container from "./Container";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.inner}>
          <div className={styles.info}>
            <h5>Sweet Medical</h5>
            <p>© 2024 Sweet Medical. All rights reserved.</p>
          </div>
          <div className={styles.links}>
            <a href="#contact">Contact Info</a>
            <a href="#accessibility">Accessibility Statement</a>
            <a href="#terms">Terms of Service</a>
            <a href="#privacy">Privacy Policy</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}