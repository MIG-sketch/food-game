"use strict";

/* ===================================================
   GAME SCREEN
   =================================================== */

function renderControls(food) {
  const active = roundSpecs(food);
  const oldCentury = $("century")?.value;
  const values = Object.fromEntries(active.map(([k,,max])=>[k,$(k)?.value ?? Math.floor(max/2)]));
  let html = active.length ? "<small>"+escapeHTML((food.reference||"").split(" · ")[0])+" · 100 g</small>" : "";
  if (food.questions.century) {
    html += '<label>'+escapeHTML(t("century"))+': <select id="century">'+centuryOptions(oldCentury || undefined)+'</select></label>';
  }
  for(const [key,label,max] of active){
    html += '<label>'+escapeHTML(t(label))+': <output id="out_'+key+'">'+values[key]+'</output><br>'+
      '<input type="range" id="'+key+'" min="0" max="'+max+'" step="1" value="'+values[key]+'"></label>';
  }
  $("sliders").innerHTML=html;
  show("sliders",!!html);
  for(const [key] of active) $(key).oninput=event=>setText("out_"+key,event.target.value);
}

function render() {
  phase = "playing";
  submitted = false;

  const food = order[round];

  setText(
    "status",
    `Round ${round + 1}/${order.length} · ${t("turn")} ${players[turn]}`
  );

  setText("food", food.emoji);
  setText("dish", food.name);
  setText("submit", t("submit"));

  updateBanner();
  showDishPhoto(food);

  $("sliders").replaceChildren();
  renderControls(food);

  $("results").innerHTML = "";

  show("handoff", false);
  show("submit", true);
  show("next", false);

  show("food", true);
  show("dish", true);
  show("timer", true);

  resetCountryMap();
  startTimer();
}

function submitGuess(timedOut = false) {
  if (submitted || phase !== "playing") return;

  if (!selectedCountry && !timedOut) {
    alert(challenge !== "world" ? regionalText(3) : t("selectCountry"));
    return;
  }

  submitted = true;
  stopTimer();

  const answer = {
    origin: selectedCountry,
    century: $("century") ? Number($("century").value) : null
  };

  for (const [key] of roundSpecs(order[round])) {
    answer[key] = Number($(key).value);
  }

  guesses.push({
    playerIndex: turn,
    answer,
    timedOut
  });

  phase = "handoff";

  show("submit", false);
  show("timer", false);
  show("food", false);
  show("dish", false);
  show("sliders", false);
  show("mapAnswer", false);
  show("originFallback", false);
  show("handoff", true);

  renderHandoff();
}

function renderHandoff() {
  if (guesses.length < players.length) {
    const next = players[turn + 1];

    setText("handoffTitle", t("saved"));
    setText("handoffText", t("passDevice", { name: next }));
    setText("handoffButton", t("startTurn", { name: next }));
  } else {
    setText("handoffTitle", t("allAnswered"));
    setText("handoffText", t("revealInfo"));
    setText("handoffButton", t("reveal"));
  }
}

function beginNextPlayer() {
  if (phase !== "handoff") return;

  if (guesses.length === players.length) {
    revealRound();
  } else {
    turn++;
    render();
  }
}


function revealRound() {
  stopTimer();

  phase = "results";
  const food = order[round];

  const entries = guesses.map(guess => {
    const player = players[guess.playerIndex];
    const result = scoreAnswer(guess.answer, food);

    scores[player] += result.pts;

    return {
      player,
      answer: { ...guess.answer },
      timedOut: guess.timedOut,
      result
    };
  });

  history.push({ food, entries });

  show("handoff", false);
  show("results", true);
  show("next", true);
  show("mapAnswer", false);
  show("originFallback", false);
  show("food", true);
  show("dish", true);

  setText("food", food.emoji);
  setText("dish", food.name);

  showDishPhoto(food);

  setText(
    "status",
    `Round ${round + 1}/${order.length} · ${t("results")}`
  );

  renderRoundResults();
  updateBanner();
}

function advance() {
  if (phase !== "results") return;

  stopTimer();

  round++;
  turn = 0;
  guesses = [];

  if (round >= order.length) {
    phase = "finished";

    show("game", false);
    show("finish", true);

    renderFinal();
    updateBanner();

    trackGameEvent("game_complete", {
      game_mode: mode,
      player_count: players.length,
      total_rounds: order.length
    });
    return;
  }

  render();
}
