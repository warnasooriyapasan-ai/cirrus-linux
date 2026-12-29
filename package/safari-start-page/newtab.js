const DEFAULT_FAVORITES = [
  { name: "YouTube", url: "https://www.youtube.com" },
  { name: "Google", url: "https://www.google.com" },
  { name: "ChatGPT", url: "https://chatgpt.com" },
  { name: "Gemini", url: "https://gemini.google.com" },
  { name: "GitHub", url: "https://github.com" },
  { name: "Telegram", url: "https://web.telegram.org" },
  { name: "Zoom", url: "https://zoom.us/join" }
];

const PALETTE = [
  "#0a84ff", "#5e5ce6", "#bf5af2", "#ff375f",
  "#ff9f0a", "#30d158", "#64d2ff", "#ff6482"
];

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

let favorites = loadJSON("safari_start_favorites", DEFAULT_FAVORITES);
let prefs = loadJSON("safari_start_prefs", {
  showSearch: true,
  showFavorites: true,
  bg: "mesh"
});

const grid = document.getElementById("favorites-grid");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const favSection = document.getElementById("favorites-section");
const customizeBtn = document.getElementById("customize-btn");
const customizePanel = document.getElementById("customize-panel");
const optSearch = document.getElementById("opt-search");
const optFavorites = document.getElementById("opt-favorites");
const addBtn = document.getElementById("add-btn");
const addDialog = document.getElementById("add-dialog");
const addForm = document.getElementById("add-form");
const cancelAdd = document.getElementById("cancel-add");
const favName = document.getElementById("fav-name");
const favUrl = document.getElementById("fav-url");

function savePrefs() {
  localStorage.setItem("safari_start_prefs", JSON.stringify(prefs));
}

function saveFavorites() {
  localStorage.setItem("safari_start_favorites", JSON.stringify(favorites));
}

function colorFor(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash * 31 + text.charCodeAt(i)) | 0;
  }
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

function normalizeUrl(input) {
  const trimmed = input.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return "https://" + trimmed;
}

function looksLikeUrl(q) {
  if (/\s/.test(q)) return false;
  if (/^https?:\/\//i.test(q)) return true;
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(q);
}

function applyPrefs() {
  document.body.dataset.bg = prefs.bg || "mesh";
  searchForm.classList.toggle("hidden", !prefs.showSearch);
  favSection.classList.toggle("hidden", !prefs.showFavorites);
  optSearch.checked = prefs.showSearch;
  optFavorites.checked = prefs.showFavorites;
  document.querySelectorAll(".swatch").forEach((el) => {
    el.classList.toggle("active", el.dataset.bg === prefs.bg);
  });
}

function renderFavorites() {
  grid.innerHTML = "";
  favorites.forEach((fav, idx) => {
    const a = document.createElement("a");
    a.className = "fav-card";
    a.href = fav.url;

    const tile = document.createElement("div");
    tile.className = "fav-tile";

    let host = "";
    try { host = new URL(fav.url).hostname; } catch {}

    const img = document.createElement("img");
    img.alt = fav.name;
    img.src = host ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64` : "";
    img.onerror = () => {
      img.remove();
      const mono = document.createElement("div");
      mono.className = "fav-monogram";
      mono.style.background = colorFor(fav.name);
      mono.textContent = (fav.name[0] || "?").toUpperCase();
      tile.appendChild(mono);
    };
    tile.appendChild(img);

    const label = document.createElement("span");
    label.className = "fav-label";
    label.textContent = fav.name;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "fav-remove";
    remove.title = "Remove";
    remove.textContent = "×";
    remove.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      favorites.splice(idx, 1);
      saveFavorites();
      renderFavorites();
    });

    a.append(tile, label, remove);
    grid.appendChild(a);
  });
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = searchInput.value.trim();
  if (!q) return;
  if (looksLikeUrl(q)) {
    window.location.href = normalizeUrl(q);
  } else {
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(q)}`;
  }
});

customizeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  customizePanel.classList.toggle("hidden");
});

document.addEventListener("click", (e) => {
  if (!customizePanel.contains(e.target) && e.target !== customizeBtn) {
    customizePanel.classList.add("hidden");
  }
});

optSearch.addEventListener("change", () => {
  prefs.showSearch = optSearch.checked;
  savePrefs();
  applyPrefs();
});

optFavorites.addEventListener("change", () => {
  prefs.showFavorites = optFavorites.checked;
  savePrefs();
  applyPrefs();
});

document.querySelectorAll(".swatch").forEach((el) => {
  el.addEventListener("click", () => {
    prefs.bg = el.dataset.bg;
    savePrefs();
    applyPrefs();
  });
});

addBtn.addEventListener("click", () => {
  favName.value = "";
  favUrl.value = "";
  addDialog.showModal();
  favName.focus();
});

cancelAdd.addEventListener("click", () => addDialog.close());

addForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = favName.value.trim();
  const url = normalizeUrl(favUrl.value);
  if (!name || !url) return;
  favorites.push({ name, url });
  saveFavorites();
  renderFavorites();
  addDialog.close();
});

applyPrefs();
renderFavorites();
