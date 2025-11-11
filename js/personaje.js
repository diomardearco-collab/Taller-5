

const API_URL = "https://dragonball-api.com/api/characters";

document.addEventListener("DOMContentLoaded", async () => {
  const id = new URLSearchParams(window.location.search).get("id");

  const detail = document.getElementById("characterDetail");
  const planet = document.getElementById("originPlanet");
  const transformations = document.getElementById("transformations");

  if (!id) {
    detail.innerHTML = "<p class='error'>ID no válido</p>";
    return;
  }

  try {
    detail.innerHTML = "<p class='loading'>Cargando personaje...</p>";
    const res = await fetch(`${API_URL}/${id}`);
    const data = await res.json();

    const img = data.image || data.imageUrl || data.image_url;
    detail.innerHTML = `
      <div class="character-header">
        <div class="character-img">
          <img src="${img}" alt="${data.name}">
        </div>
        <div class="character-info">
          <h1>${data.name}</h1>
          <ul class="info-list">
            <li><strong>Raza:</strong> ${data.race || "Desconocida"}</li>
            <li><strong>Género:</strong> ${data.gender || "N/A"}</li>
            <li><strong>Ki:</strong> ${data.ki || "N/A"}</li>
            <li><strong>Afiliación:</strong> ${data.affiliation || "N/A"}</li>
          </ul>
          <p>${data.description || "Sin descripción disponible."}</p>
        </div>
      </div>
    `;

    
    const p = data.originPlanet || {};
    planet.innerHTML = `
      <h2>Planeta de origen</h2>
      <div class="planet-card">
        ${p.image ? `<img src="${p.image}" alt="${p.name}">` : ""}
        <div>
          <h3>${p.name || "Desconocido"}</h3>
          <p>${p.description || "Sin descripción disponible."}</p>
        </div>
      </div>
    `;

   
    const trans = data.transformations || [];
    if (trans.length > 0) {
      transformations.innerHTML = `
        <h2>Transformaciones</h2>
        <div class="transformations-grid">
          ${trans.map(t => `
            <div class="transformation-card">
              <img src="${t.image}" alt="${t.name}">
              <h4>${t.name}</h4>
              <p>${t.ki ? `Ki: ${t.ki}` : ""}</p>
            </div>
          `).join("")}
        </div>
      `;
    } else {
      transformations.innerHTML = "<h2>Transformaciones</h2><p>No registradas.</p>";
    }

  } catch (error) {
    console.error(error);
    detail.innerHTML = "<p class='error'>Error al cargar el personaje.</p>";
  }
});
