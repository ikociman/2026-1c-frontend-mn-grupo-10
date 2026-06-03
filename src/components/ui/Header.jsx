import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../../constants/navigation';
import { GlobeIcon } from '../icons/Icons';
import Container from './Container';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
          <NavLink to="/" className={styles.brand}>
            Sweet Medical
          </NavLink>

          <nav className={styles.nav} aria-label="Principal">
            <ul className={styles.navList}>
              {NAV_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      [styles.navLink, isActive && styles.navLinkActive]
                        .filter(Boolean)
                        .join(' ')
                    }
                    end={to === '/'}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <button type="button" className={styles.profileBtn} aria-label="Perfil">
            <GlobeIcon />
          </button>
        </div>
      </Container>
    </header>
  );
}
