
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function ProtectedRoute() {
  const { autenticado } = useAuth();

  if (!autenticado) {
    return <Navigate to="/entrar" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
