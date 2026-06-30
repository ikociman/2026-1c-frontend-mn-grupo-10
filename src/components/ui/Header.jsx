import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Bell, User, LogOut } from "lucide-react";
import { useAuth } from "../../contexts/useAuth";
import Container from "./Container";
import Button from "./Button";
import styles from "./Header.module.css";

const navLinkClass = ({ isActive }) =>
  `${styles.navLink}${isActive ? ` ${styles.navLinkActive}` : ""}`;

export default function Header() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { isAuthenticated, isDoctor, isPatient } = useAuth();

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
                <NavLink to="/confirmar-reserva" className={navLinkClass}>
                  Carrito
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

          <div
            className={styles.rightSide}
            role="toolbar"
            aria-label="Acciones de usuario"
          >
            {isAuthenticated ? (
              <>
                <Link
                  to="/notifications"
                  className={styles.iconButton}
                  aria-label="Ver notificaciones"
                >
                  <Bell size={20} aria-hidden="true" />
                  <span className={styles.badge} aria-hidden="true" />
                </Link>
                <Link to="/login" className={styles.iconButton} aria-label="Perfil">
                  <User size={20} aria-hidden="true" />
                </Link>
                <Link 
                  to="/" 
                  onClick={() => {
                    localStorage.removeItem("access_token"); 
                    setIsAuthenticated(false);
                  }} 
                  className={styles.iconButton} aria-label="Cerrar Sesion">
                  <LogOut size={20} aria-hidden="true" />
                </Link>
              </>
            ) : (
              <Button
                variant="secondary"
                className={styles.loginButton}
                onClick={() => navigate("/login")}
              >
                Iniciar sesión
              </Button>
            )}
          </div>
        </div>
      </Container>
    </header>
  );
}
