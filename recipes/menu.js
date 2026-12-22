(function () {
  "use strict";
  const labels = {it:"📖 Ricettario", en:"📖 Recipe Book", fr:"📖 Livre de recettes", es:"📖 Recetario", de:"📖 Rezeptbuch"};
  function install() {
    const grid = document.querySelector("#setup .grid");
    if (!grid) return;
    let button = document.getElementById("recipeBookButton");
    if (!button) {
      button = document.createElement("button");
      button.id = "recipeBookButton";
      button.type = "button";
      button.addEventListener("click", () => { location.href = "./recipes/index.html"; });
      grid.append(button);
    }
    const selected = document.getElementById("languageSelect")?.value;
    const label = document.getElementById("recipeBookButtonLabel");
    const text = labels[selected] || labels.it;
    if (label) label.textContent = text.replace(/^\S+\s+/u, "");
    else button.textContent = text;
  }
  document.addEventListener("dishup:languagechange", install);
  document.getElementById("languageSelect")?.addEventListener("change", install);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install);
  else install();
  window.addEventListener("pageshow", install);
})();
