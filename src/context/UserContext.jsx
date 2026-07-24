import { createContext, useContext, useEffect, useState } from "react";

const UserContext = createContext();

const API_URL = "http://localhost:5000/api";

export const UserProvider = ({ children }) => {
  // Token JWT y email del usuario. Se inicializan desde localStorage para que
  // la sesión sobreviva a un refresh del navegador.
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [email, setEmail] = useState(() => localStorage.getItem("email") || "");

  // Mantiene localStorage sincronizado con el estado del token.
  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  // Mantiene localStorage sincronizado con el estado del email.
  useEffect(() => {
    if (email) localStorage.setItem("email", email);
    else localStorage.removeItem("email");
  }, [email]);

  // Helper para consumir las rutas de auth que devuelven { email, token }.
  // Se usa tanto para login como para register porque comparten body y respuesta.
  const authRequest = async (path, credentials) => {
    const res = await fetch(`${API_URL}/auth/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    const data = await res.json();

    if (!res.ok) {
      // El backend responde { error: "..." } en los casos de fallo.
      throw new Error(data.error || "Error de autenticación");
    }

    setToken(data.token);
    setEmail(data.email);
    return data;
  };

  // Req 1: login contra POST /api/auth/login.
  const login = (credentials) => authRequest("login", credentials);

  // Req 1: register contra POST /api/auth/register.
  const register = (credentials) => authRequest("register", credentials);

  // Req 2: logout limpia token y email (y, por los effects, también localStorage).
  const logout = () => {
    setToken(null);
    setEmail("");
  };

  // Req 3: obtiene el perfil del usuario autenticado desde GET /api/auth/me,
  // enviando el token en el header Authorization.
  const getProfile = async () => {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) {
      // Token inválido o expirado: cerramos sesión para dejar un estado coherente.
      logout();
      throw new Error("No se pudo obtener el perfil");
    }

    const data = await res.json();
    setEmail(data.email);
    return data;
  };

  // Al montar, si ya hay token guardado, refrescamos el perfil desde el backend
  // para validar la sesión. El setState ocurre tras el await (no es síncrono).
  useEffect(() => {
    const stored = localStorage.getItem("token");
    if (!stored) return;

    (async () => {
      try {
        const res = await fetch(`${API_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${stored}` },
        });
        if (!res.ok) throw new Error("Sesión inválida");
        const data = await res.json();
        setEmail(data.email);
      } catch {
        // Token vencido/ inválido: limpiamos la sesión.
        setToken(null);
        setEmail("");
      }
    })();
  }, []);

  return (
    <UserContext.Provider
      value={{ token, email, login, register, logout, getProfile }}
    >
      {children}
    </UserContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useUser = () => useContext(UserContext);
