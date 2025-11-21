const enlaceAPI = "https://dragonball-api.com/api/characters";

async function obtenerTodosLosPersonajes() {
  let pagina = 1;
  let todosLosPersonajes = [];

  try {
    while (true) {
      const respuesta = await fetch(`${enlaceAPI}?page=${pagina}&limit=20`);
      const datos = await respuesta.json();

      todosLosPersonajes = todosLosPersonajes.concat(datos.items);

      if (!datos.links.next) break;

      pagina++;
    }

    mostrarPersonajes(todosLosPersonajes);
  } catch (error) {
    console.error("Error al obtener los personajes:", error);
  }
}

function mostrarPersonajes(personajes) {
  const contenedor = document.getElementById("contenedor-personajes");
  contenedor.innerHTML = "";

  personajes.forEach(personaje => {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjetapersonaje");

    tarjeta.innerHTML = `
      <img src="${personaje.image}" alt="${personaje.name}">
      <h3>${personaje.name}</h3>
      <h2>${personaje.race} ${personaje.gender}</h2>
      <h5>Base KI:</h5> <h4>${personaje.ki}</h4>
      <h5>Total KI:</h5> <h4>${personaje.maxKi}</h4>
      <h5>Afiliación:</h5> <h4>${personaje.affiliation}</h4>
    `;

    tarjeta.addEventListener("click", () => {
      window.location.href = `html/descripcion.html?id=${personaje.id}`;
    });

    contenedor.appendChild(tarjeta);
  });
}

obtenerTodosLosPersonajes();






