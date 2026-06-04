import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NotificationsPage from './pages/NotificationsPage';
import ReservarPage from "./pages/ReservarPage.jsx";

function App() {
  return (
    // BrowserRouter es obligatorio porque usamos <Link> en el Header
    <BrowserRouter>
      <Routes>
        {/* Aquí puedes agregar más rutas en el futuro */}
        <Route path="/" element={<NotificationsPage />} />
        <Route path="/reservar" element={<ReservarPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;