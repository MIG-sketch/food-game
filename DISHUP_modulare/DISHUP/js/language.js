"use strict";

/* ===================================================
   LANGUAGE SWITCHING
   =================================================== */

function updateLanguage() {
  document.documentElement.lang = language;
  $("languageSelect").value = language;
  document.dispatchEvent(new CustomEvent("dishup:languagechange", { detail: { language } }));

  setText("languageLabel", t("language"));
  setText("setupTitle", t("choose"));
  setText("soloButton", t("solo"));
  setText("partyButton", t("party"));
  setText("onlineButton", t("online"));
  setText("countryButton", "🗺️ " + regionalText(0));
  updateCountrySelectorLanguage();
  setText("playersLabel", t("players"));
  setText("startButton", t("start"));
  setText("instructions", t("instructions"));
  setText("fallbackLabel", t("origin"));
  setText("submit", t("submit"));

  setupOriginOptions();
  updateMapLabels();

  if (phase === "playing") {
    // Preserve all current slider and century values.
    const current = {};

    for (const [key] of specs) {
      if ($(key)) current[key] = $(key).value;
    }

    const oldCentury = $("century")?.value;

    // Rebuild only the answer controls.
    let html = `
      <label>
        ${escapeHTML(t("century"))}:
        <select id="century">${centuryOptions(oldCentury || defaultCentury)}</select>
      </label>
    `;

    for (const [key, labelKey, max] of specs) {
      const value = current[key] ?? Math.floor(max / 2);

      html += `
        <label>
          ${escapeHTML(t(labelKey))}:
          <output id="out_${key}">${value}</output>
          <br>
          <input type="range"
            id="${key}"
            min="0"
            max="${max}"
            step="1"
            value="${value}">
        </label>
      `;
    }

    $("sliders").innerHTML = html;

    $("century").value = oldCentury || String(defaultCentury);

    for (const [key] of specs) {
      $(key).addEventListener("input", event => {
        setText(`out_${key}`, event.target.value);
      });
    }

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
    setText("photoCredit", t("photo"));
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
