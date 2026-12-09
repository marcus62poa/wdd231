import { getServices, createCard } from "./data.js";
const featured = document.querySelector("#featured");
try {
    const services = await getServices();
    services.slice(0, 3).forEach(service => featured.append(createCard(service)));
} catch (error) {
    featured.textContent = "Services are currently unavailable.";
}
