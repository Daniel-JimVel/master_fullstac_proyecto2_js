const image = document.querySelector(".random-image");

const randomPokemon = Math.floor(Math.random() * 151) + 1;

const url = `https://pokeapi.co/api/v2/pokemon/${randomPokemon}`;

fetch(url)
  .then(res => res.json())
  .then(data => {
    const pokemonImage = data.sprites.other["official-artwork"].front_default;
    image.src = pokemonImage;
    image.alt = data.name;
  })
  .catch(error => {console.error("Error al obtener el Pokémon: ", error);});

  //Para este he necesitado ayuda pero he acabado entendiéndolo
