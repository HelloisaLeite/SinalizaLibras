import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Recursos from "./pages/Recursos.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/recursos" element={<Recursos />} />
    </Routes>
  );
}


export default App;