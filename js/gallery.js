// =====================================================
// gallery.js — Gallery page
// 1. Show gallery tiles with a category filter
// 2. Lightbox: open a tile full screen, next / previous / close
// =====================================================

const galleryGrid = document.getElementById("galleryGrid");
const filterButtons = document.querySelectorAll(".chip");
const lightbox = document.getElementById("lightbox");

let visibleItems = [];  // items currently shown (after filtering)
let currentIndex = 0;   // which item is open in the lightbox

// ---------- 1. Show tiles ----------
function showGallery(category) {
  // keep only the items that match the chosen category
  visibleItems = GALLERY.filter(function (item) {
    return category === "all" || item.tag === category;
  });

  let html = "";
  visibleItems.forEach(function (item, index) {
    html += `
      <button class="g-item" onclick="openLightbox(${index})">
        <div class="g-art" style="background:${item.bg}">${item.icon}</div>
        <div class="g-cap">${item.title}<small>Spectra ${item.year}</small></div>
      </button>
    `;
  });

  galleryGrid.innerHTML = html;
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (b) {
      b.classList.remove("active");
    });
    button.classList.add("active");
    showGallery(button.dataset.category);
  });
});

showGallery("all");

// ---------- 2. Lightbox ----------
function showItem() {
  const item = visibleItems[currentIndex];
  const art = document.getElementById("lbArt");
  art.style.background = item.bg;
  art.textContent = item.icon;
  document.getElementById("lbTitle").textContent = item.title;
  document.getElementById("lbInfo").textContent = "Spectra " + item.year;
  document.getElementById("lbCount").textContent = (currentIndex + 1) + " / " + visibleItems.length;
}

function openLightbox(index) {
  currentIndex = index;
  showItem();
  lightbox.classList.add("open");
}

function closeLightbox() {
  lightbox.classList.remove("open");
}

function nextItem() {
  currentIndex++;
  if (currentIndex >= visibleItems.length) {
    currentIndex = 0; // go back to the first one
  }
  showItem();
}

function prevItem() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = visibleItems.length - 1; // go to the last one
  }
  showItem();
}

document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbNext").addEventListener("click", nextItem);
document.getElementById("lbPrev").addEventListener("click", prevItem);

// Keyboard: Esc closes, arrow keys move
document.addEventListener("keydown", function (e) {
  if (!lightbox.classList.contains("open")) {
    return;
  }
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") nextItem();
  if (e.key === "ArrowLeft") prevItem();
});
