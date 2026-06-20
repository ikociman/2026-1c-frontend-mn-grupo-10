import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import PageLayout from "../components/layout/PageLayout.jsx";
import Button from "../components/ui/Button";
import styles from "./LoginPage.module.css";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <PageLayout>
      <main id="main-content" className={styles.page}>
        <section className={styles.card} aria-labelledby="login-title">
          <div className={styles.header}>
            <h1 id="login-title">Iniciar sesión</h1>
            <p>Ingresá a Sweet Medical.</p>
          </div>

          <form className={styles.form}>
            <label className={styles.field} htmlFor="email">
              <span>Email</span>
              <div className={styles.inputWrapper}>
                <Mail size={18} aria-hidden="true" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="tu@email.com"
                  autoComplete="email"
                />
              </div>
            </label>

            <label className={styles.field} htmlFor="password">
              <span>Contraseña</span>
              <div className={styles.inputWrapper}>
                <LockKeyhole size={18} aria-hidden="true" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Contraseña"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className={styles.passwordToggle}
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                  {showPassword ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>
            </label>

            <Button type="button" className={styles.submitButton}>
              Ingresar
            </Button>
          </form>
        </section>
      </main>
    </PageLayout>
  );
}
