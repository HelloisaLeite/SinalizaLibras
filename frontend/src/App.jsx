
import { Routes, Route } from "react-router-dom";

import Apresentacao from "./pages/Apresentacao.jsx";
import Home from "./pages/Home.jsx";
import Recursos from "./pages/Recursos.jsx";
import Cadastro from "./pages/Cadastro.jsx";
import Entrar from "./pages/Entrar.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Apresentacao />} />

      <Route path="/entrar" element={<Entrar />} />
      <Route path="/cadastrar" element={<Cadastro />} />
      <Route path="/recursos" element={<Recursos />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/inicio" element={<Home />} />
      </Route>
    </Routes>
  );
}

export default App;
