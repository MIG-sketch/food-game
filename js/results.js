"use strict";

function renderRoundResults() {
  const item = history[history.length - 1];
  if (!item) return;

  const food = item.food;

  let html = `<h2>${escapeHTML(t("roundResults"))}</h2>`;

  for (const entry of item.entries) {
    const a = entry.answer;
    const r = entry.result;

    html += `
      <div class="summary">
        <h3>${escapeHTML(entry.player)} — +${r.pts} / ${r.maximum} pt</h3>
        <p>${escapeHTML(challenge !== "world" ? regionalText(2) : t("country"))}:
          ${escapeHTML(a.origin ? (challenge !== "world" ? a.origin : countryName(a.origin)) : "—")}
          (${escapeHTML(challenge !== "world" ? food.region : countryName(food.origin))}) — ${r.countryPoints} pt
        </p>
    `;
    if (food.questions.century) html += `
        <p>${escapeHTML(t("centuryShort"))}:
          ${roman(a.century)}
          (${food.centuries.map(n=>roman(n)).join(" / ")}) — ${r.centuryPoints} pt
        </p>
    `;

    for (const [key, labelKey] of roundSpecs(food)) {
      html += `
        <p>${escapeHTML(t(labelKey))}:
          ${a[key]} (${food[key]}) — ${r.values[key]} pt
        </p>
      `;
    }

    html += "</div>";
  }

  if (food.questions.century) html += `
    <p class="muted">
      <b>${escapeHTML(t("historicalNote"))}:</b>
      ${escapeHTML(t("historicalGeneric"))}
    </p>
    `;
  if(roundSpecs(food).length) html += `<small>${escapeHTML(t("approximate")+" · "+(food.reference||""))}</small>
  `;

  $("results").innerHTML = html;

  setText(
    "next",
    round === order.length - 1 ? t("finalNext") : t("next")
  );
}


/* ===================================================
   FINAL RESULTS
   =================================================== */

function renderFinalHistory() {
  const ranking = Object.entries(scores)
    .sort((a, b) => b[1] - a[1]);

  let html = `
    <h3>${escapeHTML(t("leaderboard"))}</h3>
    <div class="final-ranking">
  `;

  ranking.forEach(([name, score], index) => {
    html += `
      <div class="rank-row">
        <strong>${index + 1}° ${escapeHTML(name)}</strong>
        <strong>${score} / ${history.reduce((s,h)=>s+roundMaximum(h.food),0)} pt</strong>
      </div>
    `;
  });

  html += "</div>";
  html += `<h3>${escapeHTML(t("review"))}</h3>`;

  history.forEach((item, index) => {
    const food = item.food;

    html += `
      <details class="history-round">
        <summary>
          Round ${index + 1} · ${escapeHTML(food.name)}
          <span class="muted">${escapeHTML(t("showAnswers"))}</span>
        </summary>
    `;

    for (const entry of item.entries) {
      const a = entry.answer;
      const r = entry.result;

      const rows = [
        [challenge !== "world" ? regionalText(2) : t("country"), a.origin ? (challenge !== "world" ? a.origin : countryName(a.origin)) : "—", challenge !== "world" ? food.region : countryName(food.origin), r.countryPoints],
        ...(food.questions.century ? [[t("centuryShort"), roman(a.century), food.centuries.map(n=>roman(n)).join(" / "), r.centuryPoints]] : []),
        ...roundSpecs(food).map(([key, labelKey]) => [
          t(labelKey), a[key], food[key], r.values[key]
        ])
      ];

      html += `
        <div class="history-player">
          <h4>${escapeHTML(entry.player)} · +${r.pts} / ${r.maximum} pt</h4>
          <div class="history-scroll">
            <table>
              <thead>
                <tr>
                  <th>${escapeHTML(t("category"))}</th>
                  <th>${escapeHTML(t("answer"))}</th>
                  <th>${escapeHTML(t("correct"))}</th>
                  <th>${escapeHTML(t("points"))}</th>
                </tr>
              </thead>
              <tbody>
      `;

      rows.forEach(row => {
        html += `
          <tr>
            <td>${escapeHTML(row[0])}</td>
            <td>${escapeHTML(row[1])}</td>
            <td>${escapeHTML(row[2])}</td>
            <td>+${row[3]}</td>
          </tr>
        `;
      });

      html += "</tbody></table></div></div>";
    }

    html += "</details>";
  });

  return html;
}
