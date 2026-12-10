const sideNav = document.getElementById("sideNav");
const menuOpen = document.getElementById("menuOpen");
const menuClose = document.getElementById("menuClose");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");
const photoInput = document.getElementById("photoInput");
const albumContainer = document.getElementById("albums");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

function setMenu(open) {
    sideNav.classList.toggle("open", open);
    sideNav.setAttribute("aria-hidden", String(!open));
    menuOpen.setAttribute("aria-expanded", String(open));
}

menuOpen.addEventListener("click", () => setMenu(true));
menuClose.addEventListener("click", () => setMenu(false));

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
    setMenu(false);
    closeLightbox();
    }
});

sideNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenu(false));
});

document.getElementById("moreButton").addEventListener("click", () => {
    window.alert("That's all for now!");
});

function filterPhotos() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const photos = albumContainer.querySelectorAll(".album");
    let visibleCount = 0;

    photos.forEach(photo => {
    const name = photo.querySelector("p").textContent.toLocaleLowerCase();
    const matches = name.includes(query);
    photo.hidden = !matches;
    if (matches) visibleCount++;
    });

    noResults.style.display = visibleCount ? "none" : "block";
}

searchForm.addEventListener("submit", event => {
    event.preventDefault();
    filterPhotos();
});

searchInput.addEventListener("input", filterPhotos);

photoInput.addEventListener("change", function () {
    const selectedPhotos = Array.from(photoInput.files);

    selectedPhotos.forEach(file => {
    if (!file.type.startsWith("image/")) return;

    const photoUrl = URL.createObjectURL(file);
    const photoCard = document.createElement("article");
    photoCard.className = "album user-photo";

    const photoLink = document.createElement("a");
    photoLink.href = photoUrl;

    const photo = document.createElement("img");
    photo.src = photoUrl;
    photo.alt = file.name;
    photo.loading = "lazy";

    const photoName = document.createElement("p");
    photoName.textContent = file.name;

    photoLink.appendChild(photo);
    photoLink.appendChild(photoName);
    photoCard.appendChild(photoLink);
    albumContainer.prepend(photoCard);
    });

    // Allow the same file to be selected again later.
    photoInput.value = "";
    filterPhotos();
});

function openLightbox(image) {
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt || "Expanded gallery image";
    lightbox.classList.add("open");
    lightboxClose.focus();
}

function closeLightbox() {
    lightbox.classList.remove("open");
    lightboxImage.src = "";
}

// Event delegation also works for photos added after the page loads.
albumContainer.addEventListener("click", event => {
    const image = event.target.closest("img");
    if (!image) return;

    event.preventDefault();
    openLightbox(image);
});

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
});