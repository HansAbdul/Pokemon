const id = new URLSearchParams(window.location.search).get("id");
const back = document.getElementById("back");
const image = document.getElementById("image");
const stats = document.getElementById("stats");

async function load() {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const pokemon = await res.json();
    document.getElementById("Name").textContent = pokemon.name;
    image.src = pokemon.sprites.front_default;
    stats.textContent = "HP: " + pokemon.stats[0].base_stat + "\n" +
                        "Attack: " + pokemon.stats[1].base_stat + "\n" +
                        "Defence: " + pokemon.stats[2].base_stat + "\n" +
                        "Speed: " + pokemon.stats[5].base_stat + "\n" +
                        "Special Attack: " + pokemon.stats[3].base_stat + "\n" +
                        "Special Defence: " + pokemon.stats[4].base_stat;
}

load();

back.addEventListener("click", () => {
    window.history.back();
});