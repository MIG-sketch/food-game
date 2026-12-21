"use strict";

/* ===================================================
   GAME STATE
   =================================================== */

let mode = "solo";
let challenge = "world";
let challengeCountry = "Italia";
const regionalLabels = {
 it: ["Modalità nazione", "Seleziona una regione sulla mappa", "Regione", "Seleziona una regione!", "Italia — Sfida regionale"],
 en: ["Country Challenge", "Select a region on the map", "Region", "Select a region!", "Italy — Regional Challenge"],
 fr: ["Défi national", "Sélectionnez une région sur la carte", "Région", "Sélectionnez une région !", "Italie — Défi régional"],
 es: ["Desafío nacional", "Selecciona una región en el mapa", "Región", "¡Selecciona una región!", "Italia — Desafío regional"],
 de: ["Länder-Challenge", "Wähle eine Region auf der Karte", "Region", "Wähle eine Region!", "Italien — Regionen-Challenge"]
};
const regionalText = (i) => regionalLabels[language][i];
function openCountrySelector() {
  updateCountrySelectorLanguage();
  const dialog = document.getElementById("countrySelector");
  if (dialog && !dialog.open) dialog.showModal();
}
function closeCountrySelector() {
  const dialog = document.getElementById("countrySelector");
  if (dialog && dialog.open) dialog.close();
}
function selectCountryChallenge(country) {
  if (!["italy","france","spain","japan","mexico","india"].includes(country)) return;
  closeCountrySelector();
  challengeCountry = ({italy:"Italia",france:"Francia",spain:"Spagna",japan:"Giappone",mexico:"Messico",india:"India"})[country];
  challenge = country;
  mode = "solo";
  start();
}
function updateCountrySelectorLanguage() {
  const labels = {
    it:["Scegli una nazione", "Seleziona una nazione e indovina la regione di origine."],
    en:["Choose a country", "Select a country and guess the region of origin."],
    fr:["Choisissez un pays", "Choisissez un pays et devinez la région d'origine."],
    es:["Elige un país", "Selecciona un país y adivina la región de origen."],
    de:["Wähle ein Land", "Wähle ein Land und errate die Herkunftsregion."]
  };
  const copy = labels[language] || labels.en;
  setText("countrySelectorTitle",copy[0]);
  setText("countrySelectorHint",copy[1]);
}

let players = [];
let scores = {};
let order = [];
let history = [];
let guesses = [];

let round = 0;
let turn = 0;
let remaining = 60;
let timerId = null;
let submitted = false;
let phase = "menu";
