//2.1 Inserta dinamicamente en un html un div vacio con javascript.

const nuevoDiv1 = document.createElement("div");


//2.2 Inserta dinamicamente en un html un div que contenga una p con javascript.

const nuevoDiv2 = document.createElement("div");

const p = document.createElement("p");

nuevoDiv2.appendChild(p);

document.body.appendChild(nuevoDiv2)


//2.3 Inserta dinamicamente en un html un div que contenga 6 p utilizando un loop con javascript.

const nuevoDiv3 = document.createElement("div");

for (i=0; i < 6; i++) {
    
    nuevoDiv3.appendChild(p); //estoy utilizando la const p del ejercicio 2.2 para no tener que crear una nueva.

}

document.body.appendChild(nuevoDiv3)


//2.4 Inserta dinamicamente con javascript en un html una p con el texto 'Soy dinámico!'.

const pDinamica = document.createElement("p");

p.textContent = "Soy dinámico!";

document.body.appendChild(pDinamica);


//2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.

const h2 = document.querySelector(".fn-insert-here");

h2.textContent = "Wubba Lubba dub dub";


//2.6 Basandote en el siguiente array crea una lista ul > li con los textos del array.

const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];

const ul = document.createElement("ul");

for (const element of apps) {

    const li = document.createElement("li");

    li.textContent = element;

    ul.appendChild(li);
    
}

document.body.appendChild(ul);


//2.7 Elimina todos los nodos que tengan la clase .fn-remove-me.

const nodos = document.querySelectorAll(".fn-remove-me");

for (const element of nodos) {
    
    element.remove();
}


//2.8 Inserta una p con el texto 'Voy en medio!' entre los dos div. Recuerda que no solo puedes insertar elementos con .appendChild.

const divs = document.querySelectorAll('div');

const pEnmedio = document.createElement('p');

p.textContent = 'Voy en medio!';

divs[1].parentNode.insertBefore(pEnmedio, divs[1]); //para este he tenido que pedir ayuda a la IA porque no sabía hacerlo.


//2.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase .fn-insert-here.

const divText = document.querySelectorAll(".fn-insert-here");

for (const element of divText) {

  const pDentro = document.createElement("p");

  pDentro.textContent = "Voy dentro!";

  element.appendChild(pDentro);
}




