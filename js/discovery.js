"use strict";

/* ===================================================
   RESTAURANT DISCOVERY
   =================================================== */

function renderDiscovery() {
  const city = $("cityInput").value.trim();

  setText("discoverTitle", t("discover"));
  setText("discoverIntro", t("discoverIntro"));
  setText("discoverNote", t("discoverNote"));
  setText("cityLabel", t("city"));

  $("cityInput").placeholder = t("cityPlaceholder");

  $("dishLinks").innerHTML = history.map(item => {
    const food = item.food;

    const query = [food.name, "restaurant", city]
      .filter(Boolean)
      .join(" ");

    const url =
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(query);

    return `
      <a
        class="dish-link"
        href="${escapeHTML(url)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        ${food.emoji} ${escapeHTML(food.name)} ↗
      </a>
    `;
  }).join("");
}

function renderFinal() {
  setText("finishTitle", t("gameOver"));
  setText("newGameButton", t("newGame"));

  $("leaderboard").innerHTML = renderFinalHistory();
  renderDiscovery();
}
