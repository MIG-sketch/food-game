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
    if (id === "setup") document.body?.classList.toggle("dishup-menu", visible);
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
