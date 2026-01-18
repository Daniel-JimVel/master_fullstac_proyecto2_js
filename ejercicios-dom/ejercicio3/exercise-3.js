//3.1 Basandote en el array siguiente, crea una lista ul > li dinámicamente en el html que imprima cada uno de los paises.

const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];

const ul = document.createElement("ul");

for (const element of countries) {
    
     const li = document.createElement("li");

    li.textContent = element;

     ul.appendChild(li)

}

console.log(document.body.appendChild(ul));


//3.2 Elimina el elemento que tenga la clase .fn-remove-me.

const elemento = document.querySelector(".fn-remove-me");

elemento.remove();


//3.3 Utiliza el array para crear dinamicamente una lista ul > li de elementos en el div de html con el atributo data-function="printHere".

const cars = ['Mazda 6', 'Ford Fiesta', 'Audi A4', 'Toyota Corolla'];

const div = document.querySelector('[data-function="printHere"]');

const lista = document.createElement("ul");

for (const element of cars) {
    
    const coches = document.createElement("li");

    coches.textContent = element;
    
    lista.appendChild(coches);

}

div.appendChild(lista);


//3.4 Crea dinamicamente en el html una serie de divs que contenga un elemento h4 para el titulo y otro elemento img para la imagen.


const countries2 = [
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

for (const element of countries2) {

  const divFotos = document.createElement('div');

  divFotos.innerHTML =
  `
    <h4>${element.title}</h4>
    <img src="${element.imgUrl}" alt="${element.title}">
  `;
  
  document.body.appendChild(divFotos);
}


//3.5 Basandote en el ejercicio anterior. Crea un botón que elimine el último elemento de la serie de divs.



const button = document.createElement("button");

button.textContent = "Eliminar";

document.body.appendChild(button);

button.addEventListener("click", () => {

  const ultDiv = document.body.lastElementChild;

  if (ultDiv) {

    ultDiv.remove();

  }

});


//3.6 Basandote en el ejercicio anterior. Crea un botón para cada uno de los divs que elimine ese mismo elemento del html.

const divs = document.querySelectorAll("body > div");

for (const element of divs) {

  const button = document.createElement("button");

  button.textContent = "Eliminar Imagen";

  button.addEventListener("click", () => {

    element.remove();

  });

  element.appendChild(button);

}