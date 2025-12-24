import styleCard from "./CardPiza.module.css";

const Card = ({ img, name, ingredients, price,descripcion }) => {
  const dinerin= Number(price).toLocaleString("es-CL");
  return (
    <>
      <div className={styleCard.carta}>
        <div className={styleCard.imageWrapper}>
          <img src={img} alt="" />
        </div>

        <div className={styleCard.cuerpo}>
          <h1> {name} </h1>
          <ul>
            {ingredients.map((ides)=>(
              <li key={ides}>{ides}</li>
            ))}
          </ul>

          <p>{descripcion}</p>
        </div>

        <div>
          <p>${dinerin}</p>
          <div className={styleCard.botones}>
          <button>ver mas</button>
          <button>añadir</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;




// * ou 

// const Card = (props) => {
//   const dinerin = Number(props.price).toLocaleString("es-CL");
//   return (
//     <div className={styleCard.carta}>
//       <div className={styleCard.imageWrapper}>
//         <img src={props.img} alt={props.name} />
//       </div>
//       <div className={styleCard.cuerpo}>
//         <h2>{props.name}</h2>
//         <p>{props.ingredients}</p>
//       </div>
//       <div>
//         <p>${dinerin}</p>
//         <div className={styleCard.botones}>
//           <button>ver mas</button>
//           <button>añadir</button>
//         </div>
//       </div>
//     </div>
//   );
// };
