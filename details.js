const id = new URLSearchParams(window.location.search).get("id");
const back = document.getElementById("back");
const image = document.getElementById("image");
const stats = document.getElementById("stats");

async function load() {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const pokemon = await res.json();
    document.getElementById("Name").textContent = pokemon.name;
    image.src = pokemon.sprites.front_default;

    const typesDiv = document.getElementById("types");
    typesDiv.innerHTML = "";
    pokemon.types.forEach(t => {
        const tag = document.createElement("span");
        tag.className = `type-tag type-${t.type.name}`;
        tag.textContent = t.type.name;
        typesDiv.appendChild(tag);
    });

    const abilitiesDiv = document.getElementById("abilities");
    abilitiesDiv.innerHTML = "";
    pokemon.abilities.filter(a => !a.is_hidden).forEach(a => {
        const box = document.createElement("div");
        box.className = "ability";
        box.textContent = a.ability.name.replace("-", " ");
        abilitiesDiv.appendChild(box);
    });

    stats.innerHTML = "";
    pokemon.stats.forEach(s => {
        const row = document.createElement("div");
        row.className = "stat-row";

        const label = document.createElement("span");
        label.className = "stat-name";
        label.textContent = `${s.stat.name}: ${s.base_stat}`;
        row.appendChild(label);
        stats.appendChild(row);

        const bar = document.createElement("div");  
        bar.className = "stat-bar";

        const barfill = document.createElement("div");
        barfill.className = "stat-fill";
        barfill.style.width = `${(s.base_stat / 255) * 100}%`;

        bar.appendChild(barfill);
        row.appendChild(bar);
       
    }); 

    const speciesResponse = await fetch(pokemon.species.url);
    const speciesData = await speciesResponse.json();

    const description = speciesData.flavor_text_entries.find(
        entry => entry.language.name === "en"
    );

    document.getElementById("description").textContent = description?.flavor_text ?? "No description available.";
}

load();

back.addEventListener("click", () => {
    window.history.back();
});