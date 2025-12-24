import { pizzaCart as items } from "../data/pizzas";
import { useState } from "react";
import style from "../assets/css/Cart.module.css";

function Cart() {
  const [pizzaCart, setPizzaCart] = useState(items);

  function add(id) {
    setPizzaCart((prevpizzaCart) => {
      return prevpizzaCart.map((elemento) => {
        if (elemento.id === id) {
          return { ...elemento, count: elemento.count + 1 };
        }
        return elemento;
      });
    });
  }

  function restar(id) {
    setPizzaCart((prevpizzaCart) => {
      return prevpizzaCart
        .map((elemento) => {
          if (elemento.id === id) {
            const next = Math.max(0, elemento.count - 1);
            return { ...elemento, count: next };
          }
          return elemento;
        })
        .filter((elemento) => elemento.count > 0);
    });
  }

  const total = pizzaCart.reduce((sum, elemento) => sum + elemento.price * elemento.count, 0);

  return (
    <div className={style.cart}>
      <h1>Detalles del pedido</h1>
      <ul>
        {pizzaCart.map((pizzaC) => (
          <li key={pizzaC.id}>
            <img src={pizzaC.img} alt={pizzaC.name} />
            <span>{pizzaC.name}</span>
            <span>${pizzaC.price.toLocaleString("es-CL")}</span>

            <button onClick={() => restar(pizzaC.id)}>-</button>
            <span>{pizzaC.count}</span>
            <button onClick={() => add(pizzaC.id)}>+</button>
          </li>
        ))}
      </ul>

      <p>Total: ${total.toLocaleString("es-CL")}</p>
      <button className={style.boutton}>Pagar</button>
    </div>
  );
}

export default Cart;
