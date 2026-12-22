"use strict";

const $ = id => document.getElementById(id);

/* ===================================================
   HELPERS
   =================================================== */

function setText(id, text) {
  if ($(id)) $(id).textContent = text;
}

function show(id, visible) {
  if ($(id)) {
    $(id).classList.toggle("hidden", !visible);
    if (id === "setup") {
      document.body?.classList.toggle("dishup-menu", visible);
      const panel = $("languagePanel");
      const slot = $(visible ? "menuLanguageSlot" : "gameLanguageSlot");
      if (panel && slot && panel.parentElement !== slot) slot.prepend(panel);
      // A tall menu may have been scrolled before the player starts.
      if (!visible) {
        if (typeof window.requestAnimationFrame === "function") {
          window.requestAnimationFrame(() => window.scrollTo(0, 0));
        } else {
          window.scrollTo(0, 0);
        }
      }
    }
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function century(year) {
  return Math.ceil(year / 100);
}

function roman(number) {
  const values = [
    [10, "X"], [9, "IX"], [5, "V"],
    [4, "IV"], [1, "I"]
  ];

  let result = "";

  for (const [value, symbol] of values) {
    while (number >= value) {
      result += symbol;
      number -= value;
    }
  }

  return result;
}

function shuffle(items) {
  const array = [...items];

  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }

  return array;
}
