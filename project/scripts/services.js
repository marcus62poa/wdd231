import { getServices, createCard } from "./data.js";
const container = document.querySelector("#services");
const status = document.querySelector("#status");
const query = document.querySelector("#query");
const category = document.querySelector("#category");
const format = document.querySelector("#format");
const onlyFavorites = document.querySelector("#favorites");
const dialog = document.querySelector("#details");
const params = new URLSearchParams(location.search);
let favorites = [];
try { favorites = JSON.parse(localStorage.getItem("fosster-favorites") || "[]"); } catch (error) { favorites = []; }
let services = [];
function render() {
    container.replaceChildren();
    const filtered = services.filter(service =>
        `${service.title} ${service.category}`.toLowerCase().includes(query.value.toLowerCase()) &&
        (category.value === "All" || service.category === category.value) &&
        (format.value === "All" || service.format === format.value) &&
        (!onlyFavorites.checked || favorites.includes(service.id)));
    status.textContent = `${filtered.length} services found`;
    filtered.forEach(service => {
        const card = createCard(service);
        const details = document.createElement("button");
        details.textContent = "View Details";
        details.addEventListener("click", () => {
            document.querySelector("#detail-title").textContent = service.title;
            document.querySelector("#detail-text").textContent = service.description;
            dialog.showModal();
        });
        const save = document.createElement("button");
        const saved = favorites.includes(service.id);
        save.textContent = saved ? "Remove Favorite" : "Save Favorite";
        save.setAttribute("aria-pressed", String(saved));
        save.addEventListener("click", () => {
            favorites = favorites.includes(service.id) ? favorites.filter(id => id !== service.id) : [...favorites, service.id];
            try { localStorage.setItem("fosster-favorites", JSON.stringify(favorites)); } catch (error) { console.error(error); }
            render();
        });
        card.append(details, save);
        container.append(card);
    });
}
try {
    services = await getServices();
    [...new Set(services.map(service => service.category))].sort().forEach(name => category.add(new Option(name, name)));
    query.value = params.get("q") || "";
    category.value = [...category.options].some(option => option.value === params.get("category")) ? params.get("category") : "All";
    query.addEventListener("input", render);
    [category, format, onlyFavorites].forEach(element => element.addEventListener("change", render));
    render();
} catch (error) { status.textContent = "Unable to load services."; }
