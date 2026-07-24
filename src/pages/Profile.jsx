import { useUser } from "../context/UserContext";

const Profile = () => {
  // Req 5: mostramos el email del usuario autenticado y un botón de logout.
  const { email, logout } = useUser();

  return (
    <div className="container my-5" style={{ maxWidth: "400px" }}>
      <h2 className="mb-4">Perfil de usuario</h2>

      <div className="card p-4 shadow-sm">
        <p className="mb-3">
          <strong>Email:</strong> {email}
        </p>
        {/* Al cerrar sesión, la ruta protegida redirige automáticamente a /login. */}
        <button className="btn btn-dark w-100" onClick={logout}>
          Cerrar sesión
        </button>
      </div>
    </div>
  );
};

export default Profile;
