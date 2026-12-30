"use strict";

function updateBanner() {
  if (phase === "menu") {
    show("scoreBanner", false);
    return;
  }

  show("scoreBanner", true);

  $("scoreBanner").innerHTML = players.map((name, index) => `
    <div class="${phase === "playing" && index === turn ? "active" : ""}">
      ${escapeHTML(name)}: ${scores[name]} pt
      ${phase === "playing" && index === turn ? "●" : ""}
    </div>
  `).join("");
}


function setMode(selected) {
  if (selected === "online") {
    setText("notice", t("unavailable"));
    return;
  }

  challenge = "world";
  mode = selected;
  setText("notice", "");

  show("partySetup", selected === "party");

  if (selected === "solo") start();
}

function start() {
  if (mode === "party") {
    players = [...new Set(
      $("names").value
        .split(",")
        .map(name => name.trim())
        .filter(Boolean)
        .slice(0, 8)
    )];

    if (!players.length) players = ["Player 1"];
  } else {
    players = [t("yourName")];
  }

  scores = Object.fromEntries(players.map(name => [name, 0]));
  const country = challenge === "world" ? null : challengeCountry;
  const poolMode = $("completeRounds").checked;
  const pool = poolMode
    ? eligibleDishes(country)
    : questionPool(country ? "region" : "country", country);
  if (pool.length < 5) {
    const notice = {
      it:"Servono almeno cinque piatti verificati per questa modalità.",
      en:"This mode requires at least five verified dishes.",
      fr:"Ce mode nécessite au moins cinq plats vérifiés.",
      es:"Este modo requiere al menos cinco platos verificados.",
      de:"Für diesen Modus sind mindestens fünf geprüfte Gerichte erforderlich."
    };
    setText("notice", notice[language] || notice.en);
    return;
  }
  setText("notice", "");
  setupOriginOptions();
  order = chooseRoundSet(pool,challenge === "world" ? null : challengeCountry);

  history = [];
  guesses = [];
  round = 0;
  turn = 0;
  phase = "playing";

  show("setup", false);
  show("finish", false);
  show("game", true);

  render();

  trackGameEvent("game_start", {
    game_mode: challenge !== "world" ? challenge : mode,
    player_count: players.length,
    total_rounds: order.length
  });
}

function returnToMenu() {
  if (phase === "playing" && !confirm(t("confirmExit"))) {
    return;
  }

  if (phase === "playing" || phase === "handoff" || phase === "results") {
    trackGameEvent("game_abandon", {
      game_mode: mode,
      completed_rounds: history.length
    });
  }

  stopTimer();
  photoRequest++;

  phase = "menu";
  mode = "solo";
  players = [];
  scores = {};
  order = [];
  history = [];
  guesses = [];
  round = 0;
  turn = 0;

  show("setup", true);
  show("game", false);
  show("finish", false);
  show("partySetup", false);
  show("scoreBanner", false);

  setText("notice", "");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
