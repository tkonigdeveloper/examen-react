import { Navigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

// Envuelve rutas que exigen sesión iniciada. Si el token es false, redirige
// a /login. Se usa en /profile (req 5).
const ProtectedRoute = ({ children }) => {
  const { token } = useUser();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
