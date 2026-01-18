//Crea una función que reciba por parámetro un array y el valor que desea comprobar que existe dentro de dicho array. Esta función comprueba si existe el elemento, y en caso de que exista nos devuelve un true y la posición de dicho elemento y por la contra un false.

const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];

function nameFinder(nameList) {
  const nombre = "Bruce";

  for (const integrantes of nameList) {
    if (nameList.includes(nombre)){
        
        console.log(nombre + " está en el array");           

    }else{
        console.log(nombre + " no está en el array");
    }
        break;
  }

}

nameFinder(names);