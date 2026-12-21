"use strict";

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function updateTimerDisplay() {
  const timer = $("timer");
  setText("timer", `⏱ ${remaining} s`);
  timer.classList.toggle("timer-warning", remaining <= 15 && remaining > 5);
  timer.classList.toggle("timer-danger", remaining <= 5);
}

function startTimer() {
  stopTimer();

  remaining = 60;
  updateTimerDisplay();

  timerId = setInterval(() => {
    remaining--;
    updateTimerDisplay();

    if (remaining <= 0) {
      stopTimer();
      submitGuess(true);
    }
  }, 1000);
}
