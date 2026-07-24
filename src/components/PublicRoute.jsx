import { Navigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

// Envuelve rutas que solo tienen sentido sin sesión (login y register). Si el
// usuario ya está autenticado (token true), lo mandamos al home (req 5).
const PublicRoute = ({ children }) => {
  const { token } = useUser();

  if (token) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PublicRoute;
