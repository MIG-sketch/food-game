"use strict";

/* DISHUP! — local photograph archive.
   The game makes no Wikipedia/Commons photo requests. */
let photoRequest = 0;
let currentPhotoCredit = null;

function loadPhotoManifest() {
  return DishupPhotoArchive.load();
}

function renderPhotoCredit() {
  const box = $("photoCredit");
  if (!box || !currentPhotoCredit) return;
  const entry = currentPhotoCredit;
  const link = (label, href) => {
    const a = document.createElement("a");
    a.textContent = label;
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  };
  box.textContent = t("photo") + " · " + (entry.attribution || entry.author || "CC0") + " · ";
  box.append(link(entry.license, entry.licenseUrl), " · ",
    link("Wikimedia Commons", entry.source), " · ",
    link({it:"Crediti",en:"Credits",fr:"Crédits",es:"Créditos",de:"Bildnachweise"}[language] || "Credits",
      DishupPhotoArchive.creditsURL));
}

async function showDishPhoto(food) {
  const request = ++photoRequest;
  const img = $("dishPhoto");
  currentPhotoCredit = null;
  img.style.display = "none";
  img.removeAttribute("src");
  $("food").style.display = "block";
  show("photoCredit", false);

  try {
    await loadPhotoManifest();
    if (request !== photoRequest) return;
    const entry = DishupPhotoArchive.entry(food.name);
    const url = DishupPhotoArchive.url(entry);
    if (!url) return;
    await new Promise((resolve, reject) => {
      const probe = new Image();
      probe.onload = resolve;
      probe.onerror = reject;
      probe.src = url;
    });
    if (request !== photoRequest) return;

    img.src = url;
    img.alt = food.name;
    img.style.display = "block";
    $("food").style.display = "none";
    currentPhotoCredit = entry;
    renderPhotoCredit();
    show("photoCredit", true);
  } catch (error) {
    if (request !== photoRequest) return;
    // Keep the existing emoji placeholder if an image is unavailable.
    img.style.display = "none";
    $("food").style.display = "block";
    show("photoCredit", false);
  }
}
