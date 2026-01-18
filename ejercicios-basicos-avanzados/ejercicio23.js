//Usa un bucle para crear 3 arrays de películas filtrados por categorías.

const movies = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
  { name: "Spirited Away", durationInMinutes: 80 },
  { name: "The Matrix", durationInMinutes: 136 },
  { name: "Amélie", durationInMinutes: 110 },
  { name: "Eternal Sunshine of the Spotless Mind", durationInMinutes: 108 },
];

const peliPequeña = [];
const peliMediana = [];
const peliGrande = [];

for (const element of movies) {
    if(element.durationInMinutes < 100){

        peliPequeña.push(element);

    }else if(element.durationInMinutes > 200){

        peliGrande.push(element);

    }else{

        peliMediana.push(element);

    }
}

console.log(peliPequeña);
console.log(peliMediana);
console.log(peliGrande);