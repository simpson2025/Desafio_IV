Hola profe tuve un problema en el que me quedé atorado como 2 días haha  
En el nuevo componente `Pizza.jsx`, al momento de renderizar la página quedaba en blanco.  
El problema era que al utilizar `map`:


{laPizza.ingredients.map((ides) => (
  <li key={ides}>{ides}</li>
))}

map necesitaba un arreglo [], pero como todavía no existía (porque yo había inicializado el useState con un objeto vacío {}), entonces se bloqueaba.

La solución fue inicializar el estado con ingredients como un arreglo vacío [].

¿Es este el método correcto?