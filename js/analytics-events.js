"use strict";

/* ===================================================
   ANALYTICS — ANONYMOUS GAME EVENTS
   =================================================== */

function trackGameEvent(eventName, details = {}) {
  if (typeof window.gtag !== "function") return;
  try {
    window.gtag("event", eventName, details);
  } catch (error) {
    console.warn("Analytics event unavailable", error);
  }
}
