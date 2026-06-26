import { BrowserRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Home from "./pages/homePage/Home.jsx";
import NotificationsPage from "./pages/NotificationsPage";
import ConsultationPage from "./pages/ConsultationPage";
import AvailabilitiesPage from "./pages/AvailabilitiesPage";
import SchedulerPage from "./pages/scheduler/SchedulerPage.jsx";
import AppointmentsHistoryPage from "./pages/AppointmentsHistoryPage";
import AppointmentConfirmationPage from "./pages/AppointmentConfirmationPage";
import ReservaConfirmadaPage from "./pages/ReservaConfirmadaPage";
import ReservarPage from "./pages/ReservarPage";
import LoginPage from "./pages/LoginPage";
import { AuthProvider } from "./contexts/AuthContext";
import RoleRoute from "./components/routing/RoleRoute";
import { useGlobalArrowNavigation } from "./hooks/useGlobalArrowNavigation.js";

const queryClient = new QueryClient();

function AppRoutes() {
  useGlobalArrowNavigation();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/availabilities"
          element={
            <RoleRoute allowedRole="doctor">
              <AvailabilitiesPage />
            </RoleRoute>
          }
        />
        <Route
          path="/scheduler"
          element={
            <RoleRoute allowedRole="doctor">
              <SchedulerPage />
            </RoleRoute>
          }
        />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route
          path="/consultation/:id"
          element={
            <RoleRoute allowedRole="doctor">
              <ConsultationPage />
            </RoleRoute>
          }
        />
        <Route
          path="/appointments"
          element={
            <RoleRoute allowedRole="patient">
              <AppointmentsHistoryPage />
            </RoleRoute>
          }
        />
        <Route
          path="/reservar"
          element={
            <RoleRoute allowedRole="patient">
              <ReservarPage />
            </RoleRoute>
          }
        />
        <Route
          path="/confirmar-reserva"
          element={
            <RoleRoute allowedRole="patient">
              <AppointmentConfirmationPage />
            </RoleRoute>
          }
        />
        <Route
          path="/reserva-confirmada"
          element={
            <RoleRoute allowedRole="patient">
              <ReservaConfirmadaPage />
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
