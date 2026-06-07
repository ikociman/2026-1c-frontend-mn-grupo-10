import Container from "./Container";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.inner}>
          <div className={styles.info}>
            <p className={styles.brand}>Sweet Medical</p>
            <p>© 2024 Sweet Medical. Todos los derechos reservados.</p>
          </div>
          <nav className={styles.links} aria-label="Enlaces del pie de página">
            <a href="#contact">Contacto</a>
            <a href="#accessibility">Accesibilidad</a>
            <a href="#terms">Términos de servicio</a>
            <a href="#privacy">Política de privacidad</a>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
