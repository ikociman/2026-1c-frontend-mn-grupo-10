import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import NotificationsPage from "./pages/NotificationsPage";
import ConsultationPage from "./pages/ConsultationPage";
import AvailabilityPage from "./pages/assumaryAvailabilities/AvailabilityPage";
import SchedulerPage from "./pages/scheduler/SchedulerPage.jsx";
import { useGlobalArrowNavigation } from "./hooks/useGlobalArrowNavigation.js";

function App() {
  useGlobalArrowNavigation();

  return (
    <BrowserRouter>
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/availabilities" element={<AvailabilityPage />} />
        <Route path="/scheduler" element={<SchedulerPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/consultation/:id" element={<ConsultationPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
