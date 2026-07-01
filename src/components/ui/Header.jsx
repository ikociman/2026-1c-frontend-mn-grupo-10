import toast from "react-hot-toast";
import { useId, useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Bell, User, LogOut } from "lucide-react"; // Importamos LogOut nuevamente
import { useAuth } from "../../contexts/useAuth";
import { getNotifications } from "../../services/notificationsService";
import Container from "./Container";
import Button from "./Button";
import styles from "./Header.module.css";

const navLinkClass = ({ isActive }) =>
  `${styles.navLink}${isActive ? ` ${styles.navLinkActive}` : ""}`;

export default function Header() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

const { isAuthenticated, isDoctor, isPatient, logout } = useAuth();
  // Estados para el dropdown
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const userMenuId = useId();
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(false);

  // Cerrar el dropdown al hacer clic fuera de él
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!isDropdownOpen) return undefined;

    function handleEscape(event) {
      if (event.key === "Escape") setIsDropdownOpen(false);
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isDropdownOpen]);

  useEffect(() => {
    if (!isAuthenticated) return undefined;

    let cancelled = false;
    const fetchUnreadStatus = async () => {
      try {
        const data = await getNotifications("UNREAD");
        if (!cancelled) setHasUnreadNotifications(data.length > 0);
      } catch {
        if (!cancelled) setHasUnreadNotifications(false);
      }
    };

    fetchUnreadStatus();
    return () => { cancelled = true; };
  }, [isAuthenticated]);

  const goHome = (event) => {
    event.preventDefault();
    if (pathname !== "/") navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

const handleLogout = () => {
    setIsDropdownOpen(false);
    logout();
    toast.success("¡Sesión cerrada correctamente!");
    navigate("/");
  };

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
          <Link to="/" className={styles.brand} onClick={goHome}>
            Sweet Medical
          </Link>

            <nav className={styles.nav} aria-label="Navegación principal">
            <NavLink to="/" end className={navLinkClass}>Home</NavLink>
            {isPatient && (
              <>
                <NavLink to="/turnos/nuevo" end className={navLinkClass}>Agendar turno</NavLink>
                <NavLink to="/turnos" end className={navLinkClass}>Mis turnos</NavLink>
                <NavLink to="/turnos/nuevo/confirmacion" className={navLinkClass}>Turnos seleccionados</NavLink>
              </>
            )}
            {isDoctor && (
              <>
                <NavLink to="/disponibilidades" className={navLinkClass}>Disponibilidades</NavLink>
                <NavLink to="/agenda" className={navLinkClass}>Agenda médica</NavLink>
              </>
            )}
          </nav>

          <div className={styles.rightSide}>
            {isAuthenticated ? (
              <>
                <Link
                  to="/notificaciones"
                  className={styles.iconButton}
                  aria-label={hasUnreadNotifications ? "Notificaciones, hay notificaciones sin leer" : "Notificaciones"}
                >
                  <Bell size={20} aria-hidden="true" />
                  {hasUnreadNotifications && <span className={styles.badge} aria-hidden="true" />}
                </Link>

                {/* Contenedor relativo para el Dropdown */}
                <div className={styles.profileMenu} ref={dropdownRef}>
                  <button
                    type="button"
                    className={styles.iconButton}
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    aria-expanded={isDropdownOpen}
                    aria-haspopup="menu"
                    aria-controls={isDropdownOpen ? userMenuId : undefined}
                    aria-label="Abrir menú de usuario"
                  >
                    <User size={20} aria-hidden="true" />
                  </button>

                  {/* Menú Desplegable */}
                  {isDropdownOpen && (
                    <div id={userMenuId} className={styles.dropdown} role="menu" aria-label="Menú de usuario">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className={`${styles.dropdownItem} ${styles.logoutItem}`}
                        role="menuitem"
                      >
                        <LogOut size={16} aria-hidden="true" />
                        Cerrar sesión
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Button variant="secondary" className={styles.loginButton} onClick={() => navigate("/sesion/nueva")}>
                Iniciar sesión
              </Button>
            )}
          </div>
        </div>
      </Container>
    </header>
  );
}
