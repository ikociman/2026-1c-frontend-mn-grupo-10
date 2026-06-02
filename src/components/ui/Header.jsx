import { Link, NavLink } from "react-router-dom";
import Container from "./Container";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
          <div>
            <Link to="/" className={styles.brand}>
              Sweet Medical
            </Link>
          </div>
          <div>
            <nav className={styles.nav} aria-label="Navegación principal">
              <NavLink to="/" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}>
                Home
              </NavLink>
              <NavLink to="/availabilities" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}>
                Disponibilidades
              </NavLink>
            </nav>
          </div>
          <div className={styles.rightSide}>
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