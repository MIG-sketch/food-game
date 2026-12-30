"use strict";

/* ===================================================
   LANGUAGE SWITCHING
   =================================================== */

function updateLanguage() {
  document.documentElement.lang = language;
  $("languageSelect").value = language;
  document.dispatchEvent(new CustomEvent("dishup:languagechange", { detail: { language } }));

  setText("languageLabel", t("language"));
  setText("setupTitle", {it:"Menu di gioco",en:"Game menu",fr:"Menu du jeu",es:"Menú de juego",de:"Spielmenü"}[language] || t("choose"));
  setText("homeButtonLabel", language === "de" ? "Menü" : "Menu");
  setText("soloButtonLabel", t("solo").replace(/^\S+\s+/u, ""));
  setText("partyButtonLabel", {it:"Party",en:"Party Mode",fr:"Mode groupe",es:"Modo fiesta",de:"Party-Modus"}[language] || "Party");
  setText("onlineButtonLabel", t("online").replace(/^\S+\s+/u, ""));
  setText("countryButtonLabel", regionalText(0));
  updateCountrySelectorLanguage();
  setText("playersLabel", t("players"));
  setText("startButton", t("start"));
  setText("instructions", t("instructions"));
  setText("fallbackLabel", t("origin"));
  setText("submit", t("submit"));

  setupOriginOptions();
  updateMapLabels();

  if (phase === "playing") {
    renderControls(order[round]);
    setText(
      "status",
      `Round ${round + 1}/${order.length} · ${t("turn")} ${players[turn]}`
    );
  }

  if (phase === "handoff") {
    renderHandoff();
  }

  if (phase === "results") {
    setText(
      "status",
      `Round ${round + 1}/${order.length} · ${t("results")}`
    );
    renderRoundResults();
  }

  if (phase === "finished") {
    renderFinal();
  }

  if ($("notice").textContent.trim()) {
    setText("notice", t("unavailable"));
  }

  if (!$("photoCredit").classList.contains("hidden")) {
    renderPhotoCredit();
  }
}

function setLanguage(value) {
  if (!LANGS.includes(value)) return;

  language = value;

  try {
    localStorage.setItem("foodgame-language", language);
  } catch (e) {}

  updateLanguage();
}
