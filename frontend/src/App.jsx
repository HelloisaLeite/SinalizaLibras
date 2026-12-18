
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Recursos from "./pages/Recursos.jsx";
import Entrar from "./pages/Entrar.jsx";
import Cadastro from "./pages/Cadastro.jsx";
import Apresentacao from "./pages/Apresentacao.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
  return (
    <Routes>
      {/* Páginas públicas */}
      <Route path="/" element={<Home />} />
      <Route path="/recursos" element={<Recursos />} />
      <Route path="/entrar" element={<Entrar />} />
      <Route path="/cadastrar" element={<Cadastro />} />

      {/* Página protegida */}
      <Route element={<ProtectedRoute />}>
        <Route
          path="/apresentacao"
          element={<Apresentacao />}
        />
      </Route>
    </Routes>
  );
}

export default App;
