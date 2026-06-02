import { Route, Routes } from "react-router-dom";
import { Footer, Header } from "./components/ui";
import HomePage from "./pages/homePage/HomePage";
import AvailabilityPage from "./pages/assumaryAvailabilities/AvailabilityPage";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/availabilities" element={<AvailabilityPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
