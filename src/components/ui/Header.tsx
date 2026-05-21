import Container from "@/components/ui/Container";
import styles from "./Header.module.css";
import Link from "next/link";

export default function Header() {
  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
            <div>
                <Link href={"/"} className={styles.brand}>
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