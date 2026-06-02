import { Link, useLocation } from "react-router-dom";
import Container from "./Container";
import styles from "./Header.module.css";

export default function Header() {
  const location = useLocation();

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
          <div className={styles.leftSide}>
            <Link to="/" className={styles.brand}>
              Sweet Medical
            </Link>

            <nav className={styles.nav} aria-label="Navegacion principal">
              <Link
                to="/"
                className={`${styles.navLink} ${location.pathname === "/" ? styles.navLinkActive : ""}`}
              >
                Search Appointments
              </Link>
              <Link
                to="/scheduler"
                className={`${styles.navLink} ${location.pathname === "/scheduler" ? styles.navLinkActive : ""}`}
              >
                My Appointments
              </Link>
            </nav>
          </div>

          <div className={styles.rightSide}>
            <button type="button" className={styles.switchRole}>
              Switch to Patient
            </button>

            <button type="button" className={styles.iconButton} aria-label="Notificaciones">
              <span aria-hidden="true">🔔</span>
            </button>

            <button type="button" className={styles.iconButton} aria-label="Perfil">
              <span aria-hidden="true">👤</span>
            </button>
          </div>
        </div>
      </Container>
    </header>
  );
}