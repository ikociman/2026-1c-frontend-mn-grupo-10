import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import NotificationsPage from "./pages/NotificationsPage";
import AvailabilityPage from "./pages/assumaryAvailabilities/AvailabilityPage";
import { useGlobalArrowNavigation } from "./hooks/useGlobalArrowNavigation.js";
import SchedulerPage from "./pages/scheduler/SchedulerPage.jsx";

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
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/scheduler" element={<SchedulerPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
