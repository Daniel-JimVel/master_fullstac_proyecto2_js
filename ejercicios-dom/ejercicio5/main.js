
const albums = [
  {
    album: "De Mysteriis Dom Sathanas",
    artist: "Mayhem",
    cover: "https://m.media-amazon.com/images/I/51x9KCJl8TL._UF894,1000_QL80_.jpg",
    link: "https://www.youtube.com/watch?v=q5TiZO6Na_M&list=PLkROH3Eqs0T8v-6RSvl0vBXhMPLG6A8Za"
  },
  {
    album: "Reign of Blood",
    artist: "Slayer",
    cover: "https://m.media-amazon.com/images/I/717f1A4BTGL._UF1000,1000_QL80_.jpg",
    link: "https://www.youtube.com/watch?v=TnRZhLRv6eM&list=PLrjHhI-SHZhhwZJBxV15dVN-uLJYwdTv8"

  },
  {
    album: "Ride the Lightning",
    artist: "Metallica",
    cover: "https://m.media-amazon.com/images/I/71cr-UivXLL.jpg",
    link: "https://www.youtube.com/watch?v=ZnCFWlso-UQ&list=PL_Dm-xhk4f3HgEyYE9bC1YQsdHTMKmseP"

  },
  {
    album: "Painkiller",
    artist: "Judas Priest",
    cover: "https://m.media-amazon.com/images/I/81XNEZ7MtJL.jpg",
    link: "https://www.youtube.com/watch?v=4s1gBIVOTtk&list=PLDUEjoBVMbh-3YT15Q4arh6DHjl1SpVPe"
  },
  {
    album: "Iron Fist",
    artist: "Motörhead",
    cover: "https://m.media-amazon.com/images/I/71zhf-wt3wL.jpg",
    link: "https://www.youtube.com/watch?v=mw838YDXFmM&list=PLpmCBi1Xu_M9l8S5mD6Oyyvv52jDtCC21"
  }
];

const albumContainer = document.querySelector("#grupos");

for (const element of albums) {

  const li = document.createElement("li");

  li.innerHTML =
  `
    <a href="${element.link}" target="_blank">

      <img src="${element.cover}" alt="Carátula ${element.album}">

    </a>

    <figcaption>${element.album}</figcaption>

    <h2>Álbum de: ${element.artist}</h2>
  `;

  albumContainer.appendChild(li);
}

const header = document.querySelector("header");

const logotipo = document.createElement("img");

logotipo.src = "recursos/Título.png";

logotipo.alt = "logo de la cabecera de la web";

header.appendChild(logotipo);