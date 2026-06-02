import { Route, Routes } from "react-router-dom";
import { Footer, Header } from "./components/ui";
import HomePage from "./pages/HomePage";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
