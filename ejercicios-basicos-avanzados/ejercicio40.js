//1. Crea una función llamada findArrayIndex que reciba como parametros un array de textos y un texto y devuelve la posición del array cuando el valor del array sea igual al valor del texto que enviaste como parámetro.

const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

function findArrayIndex(array, text) {
    
    for (let i = 0; i < array.length; i++){

        if(array[i] === text){

            return i;

        }

    }


}

console.log(findArrayIndex(mainCharacters, "Anakin"));


//2. Usando la función anterior benefíciate de poder conocer el indice del array para crear una función llamada removeItem que, pasándole un array y un texto como parámetros (los mismos parámetros que en el anterior ejercicio), llame a la función anteriormente creada findArrayIndex y obtén el indice para posteriormente usar la función de javascript .splice() para eliminar el elemento del array.

function removeItem(array, text){

    let borrar = findArrayIndex(array, text);

    array.splice(borrar);

    return array;

}

console.log(removeItem(mainCharacters, "Anakin"));


//Para este ejercicio he necesitado ayuda (no de la IA). No entiendo la lógica de hacerlo así pudiendo hacerlo con un indexOF y con un splice. Aunque al final he entendido la lógica del ejercicio.