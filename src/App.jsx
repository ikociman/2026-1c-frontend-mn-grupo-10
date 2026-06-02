import { Routes, Route } from "react-router-dom";
import { Header, Footer } from "./components/ui";
import SchedulerPage from "./components/scheduler/SchedulerPage";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<div style={{ padding: "2rem" }}><h1>Home</h1></div>} />
        <Route path="/scheduler" element={<SchedulerPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
