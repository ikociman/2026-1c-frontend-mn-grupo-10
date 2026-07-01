import toast from 'react-hot-toast';
import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout.jsx";
import Button from "@/components/ui/Button";
import { useAuth } from "@/contexts/useAuth";
import { login } from "@/services/authService";
import styles from "./SesionNuevaPage.module.css";

export default function SesionNuevaPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { setAccessToken } = useAuth();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const loginData = await login(email, password);
      setAccessToken(loginData.token);
      toast.success("¡Inicio de sesión exitoso!");
      navigate(searchParams.get("redirect") || "/", { replace: true });
    } catch (err) {
      if (err?.response?.data.status == 401){
        setError("No se pudo iniciar sesión. El mail o la contraseña son incorrectos.");
      }
      else {
        setError("Ocurrio un problema con el servidor.");
      }

      toast.error("No se pudo iniciar sesión");

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageLayout>
      <main id="main-content" className={styles.page}>
        <section className={styles.card} aria-labelledby="login-title">
          <div className={styles.header}>
            <h1 id="login-title">Iniciar sesión</h1>
            <p>Ingresá a Sweet Medical.</p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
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
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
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
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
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

            {error && <p className={styles.errorMessage}>{error}</p>}

            <Button type="submit" className={styles.submitButton} disabled={isSubmitting}>
              {isSubmitting ? "Ingresando..." : "Ingresar"}
            </Button>
          </form>
        </section>
      </main>
    </PageLayout>
  );
}
