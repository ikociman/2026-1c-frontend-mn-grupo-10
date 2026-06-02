import { Navigate, Route, Routes } from "react-router-dom";
import { Footer, Header } from "./components/ui";
import SchedulerPage from "./components/scheduler/SchedulerPage";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/scheduler" replace />} />
        <Route path="/scheduler" element={<SchedulerPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
