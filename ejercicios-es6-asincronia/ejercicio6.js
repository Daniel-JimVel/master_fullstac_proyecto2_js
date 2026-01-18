//6.1 Dado el siguiente array, haz una suma de todos las notas de los examenes de los alumnos usando la función .reduce().

const exams = [
    {name: 'Yuyu Cabeza Crack', score: 5},
    {name: 'Maria Aranda Jimenez', score: 1},
    {name: 'Cristóbal Martínez Lorenzo', score: 6},
    {name: 'Mercedez Regrera Brito', score: 7},
    {name: 'Pamela Anderson', score: 3},
    {name: 'Enrique Perez Lijó', score: 6},
    {name: 'Pedro Benitez Pacheco', score: 8},
    {name: 'Ayumi Hamasaki', score: 4},
    {name: 'Robert Kiyosaki', score: 2},
    {name: 'Keanu Reeves', score: 10}
];

const total = exams.reduce((acc, nota) => acc + nota.score, 0);


//6.2 Dado el mismo array, haz una suma de todas las notas de los examenes de los alumnos que esten aprobados usando la función .reduce().

const aprobados = exams.filter((nota) => nota.score >= 5);

const totalAprobados = aprobados.reduce((acc, nota) => acc + nota.score, 0);


//6.3 Dado el mismo array, haz la media de las notas de todos los examenes .reduce().

const media = total / exams.length; //he utilizado la constante del ejercicio 6.1 para no repetir.

console.log(media);