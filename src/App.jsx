import { BrowserRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import InicioPage from "./pages/inicio/InicioPage.jsx";
import NotificacionesPage from "./pages/notificaciones/NotificacionesPage.jsx";
import ConsultaPage from "./pages/consultas/ConsultaPage.jsx";
import DisponibilidadesPage from "./pages/disponibilidades/DisponibilidadesPage.jsx";
import AgendaPage from "./pages/agenda/AgendaPage.jsx";
import TurnosPage from "./pages/turnos/TurnosPage.jsx";
import TurnoNuevoPage from "./pages/turnos/nuevo/TurnoNuevoPage.jsx";
import TurnoConfirmacionPage from "./pages/turnos/nuevo/confirmacion/TurnoConfirmacionPage.jsx";
import TurnosConfirmadosPage from "./pages/turnos/confirmados/TurnosConfirmadosPage.jsx";
import SesionNuevaPage from "./pages/sesion/nueva/SesionNuevaPage.jsx";
import { AuthProvider } from "./contexts/AuthContext";
import RoleRoute from "./components/routing/RoleRoute";
import { useGlobalArrowNavigation } from "./hooks/useGlobalArrowNavigation.js";
import { ROLES } from "./constants/roles";
import { Toaster } from 'react-hot-toast';

const queryClient = new QueryClient();

function AppRoutes() {
  useGlobalArrowNavigation();

  return (
    <>
    <Toaster position="top-center" />
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>
      <Routes>
        <Route path="/" element={<InicioPage />} />
        <Route path="/sesion/nueva" element={<SesionNuevaPage />} />
        <Route
          path="/disponibilidades"
          element={
            <RoleRoute allowedRole={ROLES.Doctor}>
              <DisponibilidadesPage />
            </RoleRoute>
          }
        />
        <Route
          path="/agenda"
          element={
            <RoleRoute allowedRole={ROLES.Doctor}>
              <AgendaPage />
            </RoleRoute>
          }
        />
        <Route path="/notificaciones" element={<NotificacionesPage />} />
        <Route
          path="/consultas/:id"
          element={
            <RoleRoute allowedRole={ROLES.Doctor}>
              <ConsultaPage />
            </RoleRoute>
          }
        />
        <Route
          path="/turnos"
          element={
            <RoleRoute allowedRole={ROLES.Patient}>
              <TurnosPage />
            </RoleRoute>
          }
        />
        <Route
          path="/turnos/nuevo"
          element={
            <RoleRoute allowedRole={ROLES.Patient}>
              <TurnoNuevoPage />
            </RoleRoute>
          }
        />
        <Route
          path="/turnos/nuevo/confirmacion"
          element={
            <RoleRoute allowedRole={ROLES.Patient}>
              <TurnoConfirmacionPage />
            </RoleRoute>
          }
        />
        <Route
          path="/turnos/confirmados"
          element={
            <RoleRoute allowedRole={ROLES.Patient}>
              <TurnosConfirmadosPage />
            </RoleRoute>
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
