const select = document.querySelector("#character-list");
const image = document.querySelector(".character-image");

let characters = [];

fetch("https://thronesapi.com/api/v2/Characters")
  .then(response => response.json())
  .then(data => {
    characters = data;
    renderSelect(characters);
  })
  .catch(error => {
    console.error("Error al obtener los personajes:", error);
  });

function renderSelect(characters) {
  characters.forEach(character => {
    const option = document.createElement("option");
    option.value = character.id;
    option.textContent = character.fullName;
    select.appendChild(option);
  });
}

select.addEventListener("change", () => {
    const selectedId = parseInt(select.value);
    const selectedCharacter = characters.find(character => character.id === selectedId);

  if (selectedCharacter) {
    image.src = selectedCharacter.imageUrl;
    image.alt = selectedCharacter.fullName;
  }
});

//He sido incapaz de hacer este ejercicio solo. He necesitado muchísima ayuda.
