import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NotificationsPage from './pages/NotificationsPage';
import ConsultationPage from './pages/ConsultationPage';

function App() {
  return (
    // BrowserRouter es obligatorio porque usamos <Link> en el Header
    <BrowserRouter>
      <Routes>
        {/* Aquí puedes agregar más rutas en el futuro */}
        <Route path="/notification" element={<NotificationsPage />} />
        <Route path="/consultation/:id" element={<ConsultationPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;