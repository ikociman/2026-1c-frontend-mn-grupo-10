import { Link } from 'react-router-dom';
import Container from './Container';
import styles from './Footer.module.css';

const FOOTER_LINKS = [
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms of Service' },
  { to: '/help', label: 'Help Center' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.inner}>
          <div className={styles.brandBlock}>
            <span className={styles.brand}>Sweet Medical</span>
            <p className={styles.copyright}>© 2024 Sweet Medical</p>
            <p className={styles.tagline}>
              Cuidamos de tu salud con excelencia y calidez humana.
            </p>
          </div>

          <nav className={styles.links} aria-label="Legal">
            <ul className={styles.linkList}>
              {FOOTER_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className={styles.link}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
