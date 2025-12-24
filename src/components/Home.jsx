import Header from "./Header";
import Card from "./CardPiza";
import styleHome from "./Home.module.css";
import { useEffect, useState } from "react";

function Home() {

  const [pizzas, setPizzas] = useState([]);

  async function getPizzas() {
    const res = await fetch("http://localhost:5000/api/pizzas");
    const data = await res.json();
    setPizzas (data)
  }

  useEffect(() => {
    getPizzas()
  }, []);

  return (
    <>
      <Header />
      <div className={styleHome.cards}>
        {pizzas.map((pizza) => (
          <div key={pizza.id} className={styleHome.row}>
            <Card
              img={pizza.img}
              ingredients={pizza.ingredients}
              descripcion={pizza.desc}
              name={pizza.name}
              price={pizza.price}
            />
          </div>
        ))}
      </div>
    </>
  );
}

export default Home;
