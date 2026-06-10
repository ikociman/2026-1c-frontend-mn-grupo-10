import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/homePage/Home.jsx";
import NotificationsPage from "./pages/NotificationsPage";
import ConsultationPage from "./pages/ConsultationPage";
import AvailabilityPage from "./pages/assumaryAvailabilities/AvailabilityPage";
import SchedulerPage from "./pages/scheduler/SchedulerPage.jsx";
import AppointmentsHistoryPage from "./pages/AppointmentsHistoryPage";
import AppointmentConfirmationPage from "./pages/AppointmentConfirmationPage";
import ReservaConfirmadaPage from "./pages/ReservaConfirmadaPage";
import ReservarPage from "./pages/ReservarPage";
import { UserRoleProvider } from "./contexts/UserRoleContext";
import RoleRoute from "./components/routing/RoleRoute";
import { useGlobalArrowNavigation } from "./hooks/useGlobalArrowNavigation.js";

function AppRoutes() {
  useGlobalArrowNavigation();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/availabilities"
          element={
            <RoleRoute allowedRole="doctor">
              <AvailabilityPage />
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
    <BrowserRouter>
      <UserRoleProvider>
        <AppRoutes />
      </UserRoleProvider>
    </BrowserRouter>
  );
}

export default App;
