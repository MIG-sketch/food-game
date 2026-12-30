"use strict";
/* One source of truth for both the game and the recipe book.
   Resolve the archive relative to this script, independent of page depth. */
const DishupPhotoArchive = (() => {
  const scriptURL = document.currentScript?.src;
  const root = new URL("../images/", scriptURL || new URL("js/photo-archive.js", document.baseURI).href);
  let entries = Object.create(null);
  let pending;
  function valid(entry) {
    if (!entry || !/^dishes\/[a-z0-9-]+\.(jpg|png|webp)$/i.test(entry.path || "")) return false;
    if (!/^https:\/\/commons\.wikimedia\.org\//.test(entry.source || "")) return false;
    return /^https:\/\/creativecommons\.org\//.test(entry.licenseUrl || "") ||
      (entry.licenseUrl === entry.source &&
      ["Public domain — author release", "Free use with attribution (author permission)"].includes(entry.license));
  }
  function load() {
    if (!pending) pending = fetch(new URL("manifest.json",root).href,{cache:"no-cache"})
      .then(response => {
        if (!response.ok) throw new Error("Local photo archive unavailable");
        return response.json();
      })
      .then(data => {
        if (data.version === 1 && data.photos && typeof data.photos === "object") {
          for (const [name, entry] of Object.entries(indexLegacy(data.photos))) {
            if (valid(entry)) entries[name] = Object.freeze({...entry});
          }
        }
        return entries;
      })
      .catch(error => {
        console.warn("DISHUP local photos:", error.message);
        return entries;
      });
    return pending;
  }
  return Object.freeze({
    load,
    entry(name) {return Object.prototype.hasOwnProperty.call(entries,name)?entries[name]:null;},
    url(entry) {return valid(entry)?new URL(entry.path,root).href:null;},
    creditsURL: new URL("CREDITS.html",root).href
  });
})();
