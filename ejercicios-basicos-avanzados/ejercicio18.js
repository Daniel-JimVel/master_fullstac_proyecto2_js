//Usa un bucle for para recorrer todos los destinos del array y elimina los elementos que tengan el id 11 y el id 40.

const placesToTravel = [
  { id: 5, name: "Japan" },
  { id: 11, name: "Venecia" },
  { id: 23, name: "Murcia" },
  { id: 40, name: "Santander" },
  { id: 44, name: "Filipinas" },
  { id: 59, name: "Madagascar" },
];

for (let i = placesToTravel.length - 1; i >= 0; i--){

    if(placesToTravel[i].id === 11 || placesToTravel[i].id === 40){
        placesToTravel.splice(i, 1);
    }
}

console.log(placesToTravel)

//El razonamiento de hacer el condicional dentro del for y el condicional en sí lo tenía bien. Pero lo que no sabía era el let i = placesToTravel.length - 1; i >= 0; i-- del bucle.
