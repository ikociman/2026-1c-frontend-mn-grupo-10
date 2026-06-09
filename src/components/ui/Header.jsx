import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Bell, User } from "lucide-react";
import { useUserRole } from "../../contexts/UserRoleContext";
import Container from "./Container";
import Button from "./Button";
import styles from "./Header.module.css";

const navLinkClass = ({ isActive }) =>
  `${styles.navLink}${isActive ? ` ${styles.navLinkActive}` : ""}`;

export default function Header() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { isDoctor, isPatient, toggleRole } = useUserRole();

  const goHome = (event) => {
    event.preventDefault();
    if (pathname !== "/") {
      navigate("/");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
          {/* Lado Izquierdo */}
          <div className={styles.leftSide}>
            <Link
              to="/"
              className={styles.brand}
              onClick={goHome}
              aria-label="Ir al inicio"
            >
              Sweet Medical
            </Link>

            <nav className={styles.nav} aria-label="Navegación principal">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
              {isPatient && (
                <>
                  <NavLink to="/reservar" className={navLinkClass}>
                    Reservar turno
                  </NavLink>
                  <NavLink to="/appointments" className={navLinkClass}>
                    Mis citas
                  </NavLink>
                </>
              )}
              {isDoctor && (
                <>
                  <NavLink to="/availabilities" className={navLinkClass}>
                    Disponibilidades
                  </NavLink>
                  <NavLink to="/scheduler" className={navLinkClass}>
                    Agenda médica
                  </NavLink>
                </>
              )}
            </nav>
          </div>

          <div
            className={styles.rightSide}
            role="toolbar"
            aria-label="Acciones de usuario"
          >
            <Link
              to="/notifications"
              className={styles.iconButton}
              aria-label="Ver notificaciones"
            >
              <Bell size={20} aria-hidden="true" />
              <span className={styles.badge} aria-hidden="true" />
            </Link>
            <button type="button" className={styles.iconButton} aria-label="Perfil">
              <User size={20} aria-hidden="true" />
            </button>
            <Button
              variant="secondary"
              className={styles.switchBtn}
              onClick={toggleRole}
            >
              {isDoctor ? "Cambiar a paciente" : "Cambiar a médico"}
            </Button>
          </div>
        </div>
      </Container>
    </header>
  );
}
