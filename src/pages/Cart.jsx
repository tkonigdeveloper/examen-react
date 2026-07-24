import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";
import { formatPrice } from "../utils/formatPrice";

const API_URL = "http://localhost:5000/api";

const Cart = () => {
  const { cart, increaseQuantity, removeFromCart, total } = useCart();
  const { token } = useUser();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Req 7: envía el carrito al backend (POST /api/checkouts) con el token JWT
  // en el header Authorization.
  const handleCheckout = async () => {
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const res = await fetch(`${API_URL}/checkouts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ cart }),
      });

      if (!res.ok) {
        throw new Error("No se pudo procesar la compra");
      }

      // Req 8: mensaje de éxito tras completar la compra.
      setMessage("¡Compra realizada con éxito! 🎉");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-4" style={{ maxWidth: "600px" }}>
      <h4 className="mb-4">Detalles del pedido:</h4>

      {cart.length === 0 ? (
        <p className="text-muted">Tu carrito está vacío.</p>
      ) : (
        cart.map((pizza) => (
          <div
            key={pizza.id}
            className="d-flex align-items-center justify-content-between mb-3"
          >
            <div className="d-flex align-items-center gap-3">
              <img
                src={pizza.img}
                alt={pizza.name}
                style={{
                  width: "50px",
                  height: "50px",
                  objectFit: "cover",
                  borderRadius: "4px",
                }}
              />
              <span className="fw-semibold">{pizza.name}</span>
            </div>

            <div className="d-flex align-items-center gap-2">
              <span>${formatPrice(pizza.price)}</span>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => removeFromCart(pizza.id)}
              >
                -
              </button>
              <span className="fw-bold">{pizza.quantity}</span>
              <button
                className="btn btn-sm btn-outline-primary"
                onClick={() => increaseQuantity(pizza.id)}
              >
                +
              </button>
            </div>
          </div>
        ))
      )}

      <hr />
      <h4 className="my-4">Total: ${formatPrice(total)}</h4>

      {/* Req 8: feedback de la compra. */}
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Sin sesión (token null) el pago queda deshabilitado. */}
      <button
        className="btn btn-dark"
        onClick={handleCheckout}
        disabled={cart.length === 0 || !token || loading}
      >
        {loading ? "Procesando..." : "Pagar"}
      </button>
    </div>
  );
};

export default Cart;
