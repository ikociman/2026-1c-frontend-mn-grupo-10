import { Link } from "react-router-dom";
import { Bell, User } from "lucide-react";
import Container from "./Container";
import Button from "./Button";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
          {/* Lado Izquierdo */}
          <div className={styles.leftSide}>
            <Link to="/" className={styles.brand}>
              Sweet Medical
            </Link>
            <nav className={styles.nav}>
              <Link to="/search">Search Appointments</Link>
              <Link to="/appointments">My Appointments</Link>
              <Link to="/reservar">Resrevar Turno</Link>
            </nav>
          </div>

          {/* Lado Derecho */}
          <div className={styles.rightSide}>
            <button className={styles.iconButton} aria-label="Notifications">
              <Bell size={20} />
              <span className={styles.badge}></span>
            </button>
            <button className={styles.iconButton} aria-label="Profile">
              <User size={20} />
            </button>
            <Button variant="secondary" className={styles.switchBtn}>
              Switch to Doctor
            </Button>
          </div>
        </div>
      </Container>
    </header>
  );
}