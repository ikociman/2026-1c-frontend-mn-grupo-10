import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NotificationsPage from './pages/NotificationsPage';
import AppointmentConfirmationPage from './pages/AppointmentConfirmationPage';
import ReservaConfirmadaPage from './pages/ReservaConfirmadaPage';

function App() {
  return (
    // BrowserRouter es obligatorio porque usamos <Link> en el Header
    <BrowserRouter>
      <Routes>
        {/* Aquí puedes agregar más rutas en el futuro */}
        <Route path="/" element={<NotificationsPage />} />
        <Route path="/confirmar-reserva" element={<AppointmentConfirmationPage />} />
        <Route path="/reserva-confirmada" element={<ReservaConfirmadaPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;