const form = document.querySelector(".offer-form");
const photos = document.querySelector("#photos");
const preview = document.querySelector("#photo-preview");
const status = document.querySelector("#photo-status");
let urls = [];
function validPhotos() {
    const files = [...photos.files];
    return files.length <= 3 && files.every(file => ["image/jpeg", "image/png", "image/webp"].includes(file.type) && file.size <= 5 * 1024 * 1024);
}
photos.addEventListener("change", () => {
    urls.forEach(url => URL.revokeObjectURL(url));
    urls = [];
    preview.replaceChildren();
    photos.setCustomValidity(validPhotos() ? "" : "Choose up to 3 supported images, maximum 5 MB each.");
    if (!validPhotos()) { photos.reportValidity(); return; }
    [...photos.files].forEach(file => {
        const image = document.createElement("img");
        const url = URL.createObjectURL(file);
        urls.push(url);
        image.src = url;
        image.alt = "Selected service photo";
        preview.append(image);
    });
});
async function resizePhoto(file) {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 640 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    return canvas.toDataURL("image/webp", 0.65);
}
form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!validPhotos()) return;
    const button = form.querySelector("button[type=submit]");
    button.disabled = true;
    try {
        const images = await Promise.all([...photos.files].map(resizePhoto));
        sessionStorage.setItem("fosster-photos", JSON.stringify(images));
        form.submit();
    } catch (error) {
        status.textContent = "Photos could not be saved. Try smaller images or remove them.";
        button.disabled = false;
    }
});
