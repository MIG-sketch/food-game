"use strict";

/* ===================================================
   INITIALIZATION
   =================================================== */

function initialize() {
  $("cityInput").addEventListener("input", renderDiscovery);

  $("origin").addEventListener("change", function () {
    if (mapFailed) selectCountry(this.value);
  });

  phase = "menu";
  challenge = "world";

  show("setup", true);
  show("game", false);
  show("finish", false);
  show("partySetup", false);
  show("scoreBanner", false);

  updateLanguage();
}

window.addEventListener("pageshow", () => {
  if (document.getElementById("languageSelect")) updateLanguage();
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialize);
} else {
  initialize();
}
