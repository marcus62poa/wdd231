const params = new URLSearchParams(location.search);
const info = document.querySelector("#application-info");
const fields = { provider: "Display name", service: "Service title", category: "Category", format: "Format", price: "Price (USD)", description: "Description" };
Object.entries(fields).forEach(([key, label]) => {
    const term = document.createElement("dt");
    const value = document.createElement("dd");
    term.textContent = label;
    value.textContent = params.get(key) || "Not provided";
    info.append(term, value);
});

if (params.has("service")) {
    try {
        const photos = JSON.parse(sessionStorage.getItem("fosster-photos") || "[]");
        photos.forEach((source, index) => {
            const image = document.createElement("img");
            image.src = source;
            image.alt = `Submitted service photo ${index + 1}`;
            document.querySelector("#submitted-photos").append(image);
        });
    } catch (error) { console.error(error); }
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const container = document.querySelector(".confetti-container");
        const colors = ["#003366", "#2e7d32", "#eab308", "#d32f2f", "#7b1fa2"];
        for (let i = 0; i < 70; i++) {
            const piece = document.createElement("span");
            piece.className = "confetti";
            piece.style.left = `${Math.random() * 100}%`;
            piece.style.backgroundColor = colors[i % colors.length];
            piece.style.animationDelay = `${Math.random()}s`;
            piece.addEventListener("animationend", () => piece.remove());
            container.append(piece);
        }
    }
}
