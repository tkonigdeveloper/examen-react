import { createContext, useContext, useEffect, useState } from "react";
import { pizzas as localPizzas } from "../data/pizzas";

const PizzaContext = createContext();

const API_URL = "http://localhost:5000/api/pizzas";

export const PizzaProvider = ({ children }) => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);

  // Centraliza el fetch de las pizzas (req 6 opcional). Si el backend no está
  // disponible, cae a la data local para que la app siga siendo usable.
  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Respuesta no OK");
        return res.json();
      })
      .then((data) => setPizzas(data))
      .catch(() => setPizzas(localPizzas))
      .finally(() => setLoading(false));
  }, []);

  // Busca una pizza puntual por id (la página de detalle la usa).
  const getPizzaById = (id) =>
    pizzas.find((pizza) => String(pizza.id) === String(id));

  return (
    <PizzaContext.Provider value={{ pizzas, loading, getPizzaById }}>
      {children}
    </PizzaContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const usePizzas = () => useContext(PizzaContext);
