

const API_URL = "https://dragonball-api.com/api/characters";

document.addEventListener("DOMContentLoaded", async () => {
  const grid = document.getElementById("charactersGrid");
  grid.innerHTML = "<p class='loading'>Cargando personajes...</p>";

  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    const characters = data.items || data.characters || data;

    
    const filtered = [];
    for (let c of characters) {
      filtered.push(c);
      if (c.name.toLowerCase().includes("gohan")) break; 
    }

   
    grid.innerHTML = "";

    
    filtered.forEach((c) => {
      const img = c.image || c.imageUrl || c.image_url;

      const card = document.createElement("article");
      card.classList.add("character-card");

      card.innerHTML = `
        <div class="card-image">
          <img src="${img}" alt="${c.name}" onerror="this.src='https://via.placeholder.com/200x250?text=No+Image'">
        </div>
        <div class="card-body">
          <h2>${c.name}</h2>
          ${c.race ? `<p><strong>Raza:</strong> ${c.race}</p>` : ""}
          ${c.ki ? `<p><strong>Ki:</strong> ${c.ki}</p>` : ""}
          <button class="details-btn">Ver detalles</button>
        </div>
      `;

      card.addEventListener("click", () => {
        window.location.href = "./html/personaje.html?id=" + c.id;

      });

      grid.appendChild(card);
    });
  } catch (error) {
    console.error(error);
    grid.innerHTML = "<p class='error'>No se pudieron cargar los personajes.</p>";
  }
});
