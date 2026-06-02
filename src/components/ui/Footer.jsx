import styles from "./Footer.module.css";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.inner}>
          <div>
            <p className={styles.brand}>Sweet Medical</p>
            <p className={styles.copy}>Copyright 2024 Sweet Medical. All rights reserved.</p>
          </div>

          <nav className={styles.links} aria-label="Enlaces legales">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Contact Support</a>
          </nav>
        </div>
      </Container>
    </footer>
  );
}