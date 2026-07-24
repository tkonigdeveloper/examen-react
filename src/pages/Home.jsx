import Header from "../components/Header";
import CardPizza from "../components/CardPizza";
import { usePizzas } from "../context/PizzaContext";

const Home = () => {
  const { pizzas, loading } = usePizzas();

  return (
    <div>
      <Header />

      <div className="container my-4">
        {loading ? (
          <p className="text-center">Cargando pizzas...</p>
        ) : (
          <div className="row g-4">
            {pizzas.map((pizza) => (
              <div key={pizza.id} className="col-md-4">
                <CardPizza
                  id={pizza.id}
                  name={pizza.name}
                  price={pizza.price}
                  ingredients={pizza.ingredients}
                  img={pizza.img}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
