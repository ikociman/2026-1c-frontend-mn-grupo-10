import Header from "../ui/Header";
import Footer from "../ui/Footer";
import styles from "./PageLayout.module.css";

export default function PageLayout({ children }) {
  return (
    <div className={styles.appContainer}>
      <Header />
        <div className={styles.contentContainer}>
            {children}
        </div>
      <Footer />
    </div>
  );
}
