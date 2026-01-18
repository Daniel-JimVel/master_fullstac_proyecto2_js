//4.1 Añade un botón a tu html con el id btnToClick y en tu javascript añade el evento click que ejecute un console log con la información del evento del click.

const button = document.querySelector("#btnToClick");

const inputClick = document.querySelector(".click");

button.addEventListener("click", () => {

    const inputValueClick = inputClick.value;

    console.log(inputValueClick);

});


//4.2 Añade un evento 'focus' que ejecute un console.log con el valor del input.

const inputFocus = document.querySelector(".focus"); 

inputFocus.addEventListener("focus", () => {

    const inputValueFocus = inputFocus.value;

    console.log(inputValueFocus);

}); //este imagino que estará mal. No entiendo bien la función que tiene el evento focus.


//4.3 Añade un evento 'input' que ejecute un console.log con el valor del input.

const inputValue = document.querySelector(".value");

inputValue.addEventListener("input", (ev) => {

    console.log(ev.target.value);

});