const parametros = new URLSearchParams(window.location.search);
const id = parametros.get("id");

async function mostrarDetalle() {
  try {
    const respuesta = await fetch(`https://dragonball-api.com/api/characters/${id}`);
    const personaje = await respuesta.json();

    const contenedor = document.getElementById("detallepersonaje");

    contenedor.innerHTML = `
      <section class="tarjeta-detalle">
        <img src="${personaje.image}" alt="${personaje.name}" class="imagen-detalle">
        <div>
          <h3>${personaje.name}</h3>
          <p>${personaje.race} - ${personaje.gender} ${personaje.affiliation}</p>
          <p>Base KI: ${personaje.ki}</p>
          <p>Total KI: ${personaje.maxKi}</p>
          <p class="descripcion">${personaje.description}</p>
        </div>
      </section>

      ${personaje.originPlanet ? crearSeccionPlaneta(personaje.originPlanet) : ""}
      ${personaje.transformations?.length ? crearSeccionTransformaciones(personaje.transformations) : ""}
    `;
  } catch (error) {
    console.error("Error al cargar el personaje:", error);
  }
}

function crearSeccionPlaneta(planeta) {
  return `
    <section class="planeta">
      <h3>Planeta de origen</h3>
      <div class="tarjetaplaneta">
        <img src="${planeta.image}" alt="${planeta.name}">
        <div>
          <h4>${planeta.name}</h4>
          <p class="${planeta.isDestroyed ? "texto-destruido" : "texto-vivo"}">
            ${planeta.isDestroyed ? "PLANETA DESTRUIDO" : "PLANETA EXISTENTE"}
          </p>
          <p>${planeta.description}</p>
        </div>
      </div>
    </section>
  `;
}

function crearSeccionTransformaciones(transformaciones) {
  return `
    <section class="transformaciones">
      <h3>Transformaciones</h3>
      <div class="lista-transformaciones">
        ${transformaciones.map(t => `
          <div class="transformacion">
            <img src="${t.image}" alt="${t.name}">
            <p>${t.name}</p>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

mostrarDetalle();





