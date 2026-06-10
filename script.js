const popup = document.getElementById("popup");
const overlay = document.getElementById("overlay");

const title = document.getElementById("popup-title");
const text = document.getElementById("popup-text");

const closeButton = document.getElementById("close");

document.querySelectorAll(".poly").forEach(poly => {
  poly.addEventListener("click", () => {
    title.textContent = poly.dataset.title;
    text.textContent = poly.dataset.info;

    popup.classList.remove("hidden");
    overlay.classList.remove("hidden");
  });
});

function closePopup() {
  popup.classList.add("hidden");
  overlay.classList.add("hidden");
}

closeButton.addEventListener("click", closePopup);
overlay.addEventListener("click", closePopup);

// Optional: allow closing with Escape
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closePopup();
  }
});