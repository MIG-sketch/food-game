"use strict";

/* ===================================================
   INTERACTIVE WORLD MAP
   =================================================== */

const mapCountries = new Map(sharedDishes.map(d=>[d.iso,d.origin]));
let countryMap = null;
let countryLayer = null;
let selectedLayer = null;
let selectedCountry = "";
let mapReady = false;
let mapLoading = false;
let mapFailed = false;
let activeMapKind = null;
let mapRequestId = 0;
const ITALY_REGIONS = [...new Set(sharedDishes.filter(d=>d.origin==="Italia" && d.region).map(food => food.region))].sort();
async function fetchRegionData() {
  const urls = [
    "https://raw.githubusercontent.com/openpolis/geojson-italy/master/geojson/limits_IT_regions.geojson",
    "https://cdn.jsdelivr.net/gh/openpolis/geojson-italy@master/geojson/limits_IT_regions.geojson"
  ];
  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (data.type === "FeatureCollection" && data.features?.length >= 20) return data;
      }
    } catch (e) { console.warn("Italy map source unavailable", e); }
  }
  throw new Error("Italy regions GeoJSON unavailable");
}
const GEO_CODES = {france:"FRA",spain:"ESP",japan:"JPN",mexico:"MEX",india:"IND"};
async function fetchOtherRegionData(kind) {
  const iso = GEO_CODES[kind];
  if (!iso) throw new Error("Unknown country: " + kind);
  // Public ADM1 datasets. These exact URLs have been checked for existence.
  const directSources = {
    france: "https://raw.githubusercontent.com/gregoiredavid/france-geojson/master/regions-version-simplifiee.geojson",
    spain: "https://raw.githubusercontent.com/codeforgermany/click_that_hood/main/public/data/spain-communities.geojson",
    japan: "https://raw.githubusercontent.com/codeforgermany/click_that_hood/main/public/data/japan.geojson",
    mexico: "https://raw.githubusercontent.com/codeforgermany/click_that_hood/main/public/data/mexico.geojson",
    india: "https://raw.githubusercontent.com/codeforgermany/click_that_hood/main/public/data/india.geojson"
  };
  try {
    const response = await fetch(directSources[kind]);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const geo = await response.json();
    if (geo.type !== "FeatureCollection" || geo.features?.length < 5) throw new Error("Invalid regional geometry");
    return geo;
  } catch (error) { console.warn("Primary regional map source failed", kind, error); }
  // First try static GitHub mirrors: they do not require the geoBoundaries API.
  const mirrors = [
    `https://raw.githubusercontent.com/wmgeolab/geoBoundaries/main/releaseData/gbOpen/${iso}/ADM1/geoBoundaries-${iso}-ADM1_simplified.geojson`,
    `https://cdn.jsdelivr.net/gh/wmgeolab/geoBoundaries@main/releaseData/gbOpen/${iso}/ADM1/geoBoundaries-${iso}-ADM1_simplified.geojson`
  ];
  const failures = [];
  for (const url of mirrors) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (data.type === "FeatureCollection" && data.features?.length > 1) return data;
      throw Error("Invalid regional GeoJSON");
    } catch (error) { failures.push(`${url}: ${error.message}`); }
  }
  // API fallback. Metadata format and endpoint have changed between releases.
  for (const endpoint of [
    `https://www.geoboundaries.org/api/current/gbOpen/${iso}/ADM1/`,
    `https://www.geoboundaries.org/api/current/gbOpen/${iso}/ADM1`
  ]) {
    try {
      const response = await fetch(endpoint);
      if (!response.ok) throw Error(`HTTP ${response.status}`);
      const meta = await response.json();
      const url = meta.simplifiedGeometryGeoJSON || meta.gjDownloadURL || meta.staticDownloadLink;
      if (!url) throw Error("No geometry URL");
      const geo = await fetch(url);
      if (!geo.ok) throw Error(`HTTP ${geo.status}`);
      const data = await geo.json();
      if (data.type === "FeatureCollection" && data.features?.length > 1) return data;
    } catch (error) { failures.push(`${endpoint}: ${error.message}`); }
  }
  throw new Error(`Regional map for ${kind} unavailable. ${failures.join(" | ")}`);
}
const normalizeRegion = name => {
  const aliases = {"Trentino-Alto Adige/Südtirol":"Trentino-Alto Adige", "Trentino-Alto Adige/Suedtirol":"Trentino-Alto Adige", "Valle d'Aosta/Vallée d'Aoste":"Valle d'Aosta", "Valle d’Aosta":"Valle d'Aosta", "Friuli Venezia Giulia":"Friuli-Venezia Giulia", "Emilia Romagna":"Emilia-Romagna"};
  const cleaned = aliases[name] || name;
  const all = sharedDishes.filter(f=>f.origin===challengeCountry && f.region).map(f=>f.region);
  const fold = v => String(v).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/gi, "").toLowerCase();
  const translated = {
    "ile de france":"Île-de-France", "provence alpes cote d azur":"Provence-Alpes-Côte d’Azur",
    "andalusia":"Andalucía", "catalonia":"Cataluña", "valencian community":"Comunidad Valenciana",
    "basque country":"País Vasco", "galicia":"Galicia", "balearic islands":"Islas Baleares",
    "canary islands":"Canarias", "castile and leon":"Castilla y León", "castile la mancha":"Castilla-La Mancha",
    "madrid":"Comunidad de Madrid", "navarre":"Navarra", "aragon":"Aragón",
    "hokkaido":"Hokkaido", "osaka":"Osaka", "tokyo":"Tokyo", "kyoto":"Kyoto"
  };
  const names = {
    ...translated, valencia:"Comunitat Valenciana", baleares:"Illes Balears",
    murcia:"Región de Murcia", castellaleon:"Castilla y León", castillaleon:"Castilla y León",
    distritofederal:"Ciudad de México", michoacandeocampo:"Michoacán",
    veracruzdeignaciodelallave:"Veracruz"
  };
  const match=Object.keys(names).find(key=>fold(key)===fold(cleaned));
  const candidate = match ? names[match] : cleaned;
  return all.find(r => fold(r)===fold(candidate)) || candidate;
};
async function loadActiveMap() {
  if (!countryMap) return;
  const requestId = ++mapRequestId;
  const kind = challenge;
  if (activeMapKind === kind && countryLayer && countryLayer.getLayers().some(layer=>layer.getTooltip().getContent()===(kind==="world"?order[round]?.origin:order[round]?.region))) {
    mapFailed = false;
    mapReady = true;
    show("originFallback", false);
    $("worldMap").style.display = "block";
    setTimeout(() => countryMap.invalidateSize(), 150);
    return;
  }
  // Clear the previous map immediately: never show the world when a national challenge is selected.
  if (countryLayer) {
    countryMap.removeLayer(countryLayer);
    countryLayer = null;
  }
  selectedLayer = null;
  activeMapKind = null;
  mapReady = false;
  mapLoading = true;
  updateMapLabels();
  try {
    const data = kind === "world" ? await fetchCountryData() : (kind === "italy" ? await fetchRegionData() : await fetchOtherRegionData(kind));
    if (requestId !== mapRequestId) return; // ignore responses from previous game/mode
    if (countryLayer) countryMap.removeLayer(countryLayer);
    selectedLayer = null;
    countryLayer = L.geoJSON(data, {
      style: {color:"#9b6f66", weight:1.5, fillColor:"#ead0b6", fillOpacity:0.5},
      onEachFeature(feature, layer) {
        const props = feature.properties || {};
        const iso = props["ISO3166-1-Alpha-2"];
        const name = kind !== "world"
          ? normalizeRegion(props.nom || props.reg_name || props.den_reg || props.shapeName || props.name_english || props.name || props.NAME_1 || "")
          : (mapCountries.get(iso) || props.ADMIN || props.name || props.NAME || props.NAME_EN || "");
        layer.bindTooltip(name, {sticky:true});
        layer.on("click", () => selectCountry(name, layer));
      }
    }).addTo(countryMap);
    const answers = new Set(countryLayer.getLayers().map(layer=>layer.getTooltip().getContent()));
    const missing = kind === "world" ? !answers.has(order[round]?.origin) : !answers.has(order[round]?.region);
    if (missing) throw new Error("Missing geometry for current answer");
    activeMapKind = kind;
    mapReady = true;
    mapFailed = false;
    show("originFallback",false);
    $("worldMap").style.display = "block";
    if (kind !== "world") countryMap.fitBounds(countryLayer.getBounds(), {padding:[12,12]});
    else countryMap.setView([18,8],2);
    setTimeout(() => countryMap.invalidateSize(), 180);
  } catch (error) {
    if (requestId !== mapRequestId) return;
    console.error("DISHUP map boundary loading failed:", kind, error);
    mapFailed = true;
    mapReady = false;
    activeMapKind = null;
    if (countryLayer) { countryMap.removeLayer(countryLayer); countryLayer = null; }
    showMapFallback();
  } finally {
    if (requestId === mapRequestId) { mapLoading = false; updateMapLabels(); }
  }
}


const aliases = {
  Italy: "Italia",
  Japan: "Giappone",
  Mexico: "Messico",
  India: "India",
  France: "Francia",
  Peru: "Perù",
  Lebanon: "Libano",
  "United States": "Stati Uniti",
  "United States of America": "Stati Uniti",
  "United Kingdom": "Regno Unito",
  China: "Cina",
  "South Korea": "Corea del Sud",
  "Republic of Korea": "Corea del Sud",
  Thailand: "Thailandia",
  Vietnam: "Vietnam",
  Indonesia: "Indonesia",
  Philippines: "Filippine",
  Pakistan: "Pakistan",
  Nepal: "Nepal",
  "Sri Lanka": "Sri Lanka",
  Bangladesh: "Bangladesh",
  Egypt: "Egitto",
  Tunisia: "Tunisia",
  Morocco: "Marocco",
  Turkey: "Turchia",
  Türkiye: "Turchia",
  Iran: "Iran",
  Ethiopia: "Etiopia",
  Nigeria: "Nigeria",
  Ghana: "Ghana",
  Senegal: "Senegal",
  "South Africa": "Sudafrica",
  "El Salvador": "El Salvador",
  Brazil: "Brasile",
  Argentina: "Argentina",
  Colombia: "Colombia",
  Venezuela: "Venezuela",
  Spain: "Spagna",
  Greece: "Grecia",
  Canada: "Canada",
  Austria: "Austria",
  Germany: "Germania",
  Poland: "Polonia",
  Hungary: "Ungheria",
  Jamaica: "Giamaica",
  Australia: "Australia"
};

function canonicalCountry(value) {
  const name = String(value || "").trim();
  const cleaned = aliases[name] || Object.keys(countryTranslations).find(k=>countryTranslations[k][1]===name) || name;
  return cleaned;
}

function updateMapLabels() {
  setText("mapLabel", challenge !== "world" ? regionalText(1) : t("mapLabel"));

  setText(
    "selectedCountry",
    selectedCountry
      ? `${t("selected")}: ${challenge !== "world" ? selectedCountry : countryName(selectedCountry)}`
      : t("noCountry")
  );

  setText(
    "mapHelp",
    mapFailed
      ? t("mapFailed")
      : mapLoading && !mapReady
        ? t("mapLoading")
        : t("mapHelp")
  );
}

function selectCountry(name, layer = null) {
  if (selectedLayer && countryLayer) {
    countryLayer.resetStyle(selectedLayer);
  }

  selectedCountry = challenge !== "world" ? name : canonicalCountry(name);
  selectedLayer = layer;

  if (layer) {
    layer.setStyle({
      fillColor: "#9f2631",
      fillOpacity: 0.85,
      color: "#800d18",
      weight: 2
    });

    layer.bringToFront();
  }

  $("origin").value = selectedCountry;
  updateMapLabels();
}

function resetCountryMap() {
  selectedCountry = "";
  if (selectedLayer && countryLayer) countryLayer.resetStyle(selectedLayer);
  selectedLayer = null;
  $("origin").value = "";
  show("mapAnswer", true);
  // Never let a previous network error permanently disable maps.
  mapFailed = false;
  show("originFallback", false);
  $("worldMap").style.display = "block";
  if (countryMap) {
    loadActiveMap();
  } else {
    initializeCountryMap();
  }
  updateMapLabels();
}

async function fetchCountryData() {
  const sources = [
    "https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson",
    "https://cdn.jsdelivr.net/gh/datasets/geo-countries@master/data/countries.geojson",
    "https://raw.githubusercontent.com/datasets/geo-countries/main/data/countries.geojson"
  ];

  for (const url of sources) {
    try {
      const response = await fetch(url);
      if (!response.ok) continue;

      const data = await response.json();

      if (
        data.type === "FeatureCollection" &&
        Array.isArray(data.features) &&
        data.features.length
      ) {
        return data;
      }
    } catch (error) {
      console.warn("Country data unavailable:", url);
    }
  }

  throw Error("Country data unavailable");
}

async function initializeCountryMap() {
  if (countryMap) return loadActiveMap();
  if (mapLoading) return;

  mapLoading = true;
  updateMapLabels();

  try {
    if (typeof L === "undefined") {
      throw Error("Leaflet unavailable");
    }

    if (!countryMap) {
      countryMap = L.map("worldMap", {
        minZoom: 1,
        maxZoom: 6,
        zoomControl: true,
        worldCopyJump: true
      }).setView([18, 8], 2);

      L.tileLayer(
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
          attribution: "&copy; OpenStreetMap contributors",
          maxZoom: 19
        }
      ).addTo(countryMap);
    }

    mapLoading = false;
    await loadActiveMap();

  } catch (error) {
    console.error("Map error:", error);
    mapFailed = true;
    showMapFallback();

  } finally {
    mapLoading = false;
    updateMapLabels();
  }
}

function showMapFallback() {
  // Never display an unrelated map when regional boundaries fail to load.
  $("worldMap").style.display = "none";
  show("originFallback", true);

  $("origin").onchange = function () {
    selectCountry(this.value);
  };

  updateMapLabels();
}

function setupOriginOptions() {
  const previous = $("origin").value;

  const countries = challenge !== "world" ? [...new Set(sharedDishes.filter(food=>food.origin===challengeCountry && food.region).map(food=>food.region))] : [...new Set(sharedDishes.map(food => food.origin))]
    .sort((a, b) => countryName(a).localeCompare(countryName(b), language));

  $("origin").innerHTML =
    '<option value="">—</option>' +
    countries.map(country => `
      <option value="${escapeHTML(country)}">
        ${escapeHTML(challenge !== "world" ? country : countryName(country))}
      </option>
    `).join("");

  $("origin").value = previous || selectedCountry || "";
}
