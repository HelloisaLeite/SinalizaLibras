import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Recursos from "./pages/Recursos.jsx";
import Cadastro from "./pages/Cadastro.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/recursos" element={<Recursos />} />
      <Route path="/cadastrar" element={<Cadastro />} />
    </Routes>
  );
}


export default App;