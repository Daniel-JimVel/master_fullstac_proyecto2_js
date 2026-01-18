//Dado el siguiente array:
const aldeanos = ["Fibrilio", "Narciso", "Vacarena", "Tendo", "Nendo"];

//1. Saca a "Tendo" por consola atacando su posición.

console.log(aldeanos[3]);


//Coloca en el último lugar de este array a "Cervasio".

aldeanos.push("Cervasio");


//Cambia el primer elemento de este array por "Bambina".

aldeanos.unshift("Bambina");


//Dale la vuelta a este array.

aldeanos.reverse();


//Cambia a "Narciso" por "Canela" haciendo uso de un método de array.

aldeanos.splice(1,1, "Candela");


//4.6 - Imprime por consola el último elemento de este array sin atacar a la posición explicitamente

console.log(aldeanos[aldeanos.length - 1]) //He tenido que pedir ayuda porque no sabía cómo hacerlo.