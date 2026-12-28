import { createRoot } from "react-dom/client";
import Pizza from "./Pizza";

const App = () => {
  return (
    <div>
      <h1>Papa Gino's - Order Now!</h1>
      <Pizza
        name="Pepperoni"
        description="Pepperoni, cheese, and other stuff"
        image={"/public/pizzas/pepperoni.webp"}
      ></Pizza>
      <Pizza
        name="Hawaiian"
        description="Pineapple, Ham, and other stuff"
        image={"/public/pizzas/pepperoni.webp"}
      ></Pizza>
      <Pizza
        name="Hawaiian Chicken BBQ"
        description="Pineapple, chicken, and BBQ"
        image={"/public/pizzas/pepperoni.webp"}
      ></Pizza>
    </div>
  );
};

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
