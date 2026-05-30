import {Link} from "react-router-dom"
import Container from "./Container";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
            <div>
              <Link to={"/pepe"} className={styles.brand}>
                    Sweet Medical
                </Link>
            </div>
            <div>
                <p>Center</p>
            </div>
            <div>
                <p>Right</p>
            </div>
        </div>
      </Container>
    </header>
  );
}