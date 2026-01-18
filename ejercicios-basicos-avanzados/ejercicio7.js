//Completa esta función para que, al recibir dos números por argumento, te devuelva por consola el más alto de los dos.

function greaterNumber(numberOne , numberTwo) {
  if(numberOne > numberTwo){
    console.log(numberOne + " es el más alto");
  }else if(numberTwo > numberOne){
    console.log(numberTwo + " es el más alto");
  }else{
    console.log("Ambos números son iguales");
  }
}

greaterNumber(7,7);