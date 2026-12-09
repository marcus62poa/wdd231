export async function getServices() {
    try {
        const response = await fetch("data/services.json");
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error(error);
        throw error;
    }
}
export function createCard(service) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `<h3>${service.title}</h3><p>${service.provider}</p><p>Category: ${service.category}</p><p>Format: ${service.format}</p><p>Price: $${service.price} USD</p>`;
    const image = document.createElement("img");
    image.src = service.image;
    image.alt = service.title;
    image.width = 400;
    image.height = 250;
    image.loading = "lazy";
    image.className = "service-photo";
    image.addEventListener("error", () => image.remove());
    card.prepend(image);
    return card;
}
