(function () {
    "use strict";
    const input = document.getElementById("cityInput");
    const suggestions = document.getElementById("citySuggestions");
    const status = document.getElementById("citySearchStatus");
    const languageSelect = document.getElementById("languageSelect");
    if (!input || !suggestions || !status) return;

    const messages = {
      it: ["Ricerca città...", "Nessuna città trovata.", "Ricerca non disponibile: puoi scrivere la città manualmente.", "Scegli una città dai suggerimenti.", "Città selezionata"],
      en: ["Searching for cities...", "No cities found.", "Search unavailable: you can enter the city manually.", "Choose a city from the suggestions.", "Selected city"],
      fr: ["Recherche de villes...", "Aucune ville trouvée.", "Recherche indisponible : saisissez la ville manuellement.", "Choisissez une ville parmi les suggestions.", "Ville sélectionnée"],
      es: ["Buscando ciudades...", "No se encontraron ciudades.", "Búsqueda no disponible: puedes escribir la ciudad.", "Elige una ciudad de las sugerencias.", "Ciudad seleccionada"],
      de: ["Städte werden gesucht...", "Keine Städte gefunden.", "Suche nicht verfügbar: Stadt manuell eingeben.", "Wähle eine Stadt aus den Vorschlägen.", "Ausgewählte Stadt"]
    };
    const aliases = {
      napoli: "Naples", naples: "Napoli", roma: "Rome", rome: "Roma",
      firenze: "Florence", florence: "Firenze", venezia: "Venice", venice: "Venezia",
      milano: "Milan", milan: "Milano", torino: "Turin", turin: "Torino",
      londra: "London", london: "Londra", parigi: "Paris", paris: "Parigi",
      monaco: "Munich", munich: "München", munchen: "Munich", münchen: "Munich",
      colonia: "Cologne", cologne: "Köln", koln: "Cologne", köln: "Cologne",
      vienna: "Wien", wien: "Vienna", praga: "Prague", prague: "Praha", praha: "Prague",
      lisbona: "Lisbon", lisbon: "Lisboa", lisboa: "Lisbon",
      barcellona: "Barcelona", berlino: "Berlin", copenaghen: "Copenhagen",
      copenhagen: "København", kopenhagen: "Copenhagen", københavn: "Copenhagen",
      bruxelles: "Brussels", brussels: "Bruxelles", bruselas: "Brussels",
      varsavia: "Warsaw", warsaw: "Warszawa", warszawa: "Warsaw",
      atene: "Athens", athens: "Athina", amsterdam: "Amsterdam",
      newyork: "New York", "new york": "New York"
    };
    const cache = new Map();
    let timer = null;
    let controller = null;
    let version = 0;
    let results = [];
    let activeIndex = -1;
    let selectedCity = null;

    function lang() { return messages[languageSelect?.value] ? languageSelect.value : "it"; }
    function msg(index) { return messages[lang()][index]; }
    function normalize(text) {
      return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase().trim().replace(/\s+/g, " ");
    }
    function hide() {
      suggestions.classList.add("hidden");
      suggestions.replaceChildren();
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
      activeIndex = -1;
    }
    function cancel() {
      clearTimeout(timer);
      if (controller) controller.abort();
      controller = null;
      version++;
    }
    function formatted(city) {
      return [city.name, city.admin1 && city.admin1 !== city.name ? city.admin1 : null, city.country]
        .filter(Boolean).join(", ");
    }
    function choose(city) {
      cancel();
      selectedCity = city;
      // English names are stable for Google Maps regardless of UI language.
      input.value = [city.searchName || city.name, city.searchCountry || city.country]
        .filter(Boolean).join(", ");
      hide();
      status.textContent = msg(4) + ": " + formatted(city);
      // The existing game listens for input to rebuild restaurant links.
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
    function render(items) {
      results = items;
      suggestions.replaceChildren();
      activeIndex = -1;
      if (!items.length) { hide(); status.textContent = msg(1); return; }
      items.forEach((city, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.id = "city-option-" + index;
        button.className = "city-suggestion";
        button.setAttribute("role", "option");
        button.setAttribute("aria-selected", "false");
        const title = document.createElement("strong");
        title.textContent = city.name;
        const subtitle = document.createElement("small");
        subtitle.textContent = [city.admin1 && city.admin1 !== city.name ? city.admin1 : null, city.country]
          .filter(Boolean).join(", ");
        button.append(title, subtitle);
        button.addEventListener("pointerdown", event => event.preventDefault());
        button.addEventListener("click", () => choose(city));
        suggestions.append(button);
      });
      suggestions.classList.remove("hidden");
      input.setAttribute("aria-expanded", "true");
      status.textContent = msg(3);
    }
    function updateActive() {
      suggestions.querySelectorAll(".city-suggestion").forEach((button, i) => {
        const active = i === activeIndex;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
        if (active) {
          input.setAttribute("aria-activedescendant", button.id);
          button.scrollIntoView({ block: "nearest" });
        }
      });
    }
    async function requestCities(query, requestLanguage, signal) {
      const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
      url.searchParams.set("name", query);
      url.searchParams.set("count", "10");
      url.searchParams.set("language", requestLanguage);
      url.searchParams.set("format", "json");
      const response = await fetch(url, { signal });
      if (!response.ok) throw new Error("Geocoding error");
      return (await response.json()).results || [];
    }
    async function search(query, requestVersion) {
      const displayLanguage = lang();
      const key = displayLanguage + ":" + normalize(query);
      if (cache.has(key)) { if (requestVersion === version) render(cache.get(key)); return; }
      controller = new AbortController();
      const signal = controller.signal;
      status.textContent = msg(0);
      // Search both the selected UI language and English. Also try a known
      // alternate spelling (e.g. Napoli/Naples, London/Londra).
      const cityPart = query.split(",")[0].trim();
      const alternate = aliases[normalize(cityPart)];
      const searches = [
        [cityPart, displayLanguage],
        [cityPart, "en"]
      ];
      if (alternate) searches.push([alternate, "en"]);
      try {
        const settled = await Promise.allSettled(
          searches.map(([name, language]) => requestCities(name, language, signal))
        );
        if (requestVersion !== version) return;
        const valid = settled.map((item, index) => ({ ...item, index })).filter(item => item.status === "fulfilled");
        if (!valid.length) throw new Error("Search unavailable");
        const merged = new Map();
        valid.forEach(item => {
          item.value.forEach(city => {
            if (!city.name || !city.country || !Number.isFinite(city.latitude) || !Number.isFinite(city.longitude)) return;
            const id = city.id || `${city.latitude.toFixed(4)}:${city.longitude.toFixed(4)}`;
            if (!merged.has(id)) merged.set(id, {
              ...city, searchName: city.name, searchCountry: city.country
            });
            else if (item.index === 1 || item.index === 2) {
              const existing = merged.get(id);
              existing.searchName = city.name;
              existing.searchCountry = city.country;
            }
          });
        });
        const cities = [...merged.values()].slice(0, 10);
        cache.set(key, cities);
        render(cities);
      } catch (error) {
        if (error.name === "AbortError" || requestVersion !== version) return;
        hide();
        status.textContent = msg(2);
      }
    }
    input.addEventListener("input", () => {
      cancel();
      const query = input.value.trim();
      if (selectedCity && query === [selectedCity.searchName || selectedCity.name,
        selectedCity.searchCountry || selectedCity.country].filter(Boolean).join(", ")) {
        hide();
        return;
      }
      selectedCity = null;
      hide();
      results = [];
      if (query.length < 2) { status.textContent = ""; return; }
      const requestVersion = version;
      timer = setTimeout(() => search(query, requestVersion), 450);
    });
    input.addEventListener("keydown", event => {
      if (suggestions.classList.contains("hidden") || !results.length) return;
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        activeIndex = (activeIndex + (event.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
        updateActive();
      } else if (event.key === "Enter") {
        event.preventDefault();
        choose(results[activeIndex < 0 ? 0 : activeIndex]);
      } else if (event.key === "Escape") hide();
    });
    document.addEventListener("click", event => {
      if (!document.getElementById("citySearch").contains(event.target)) hide();
    });
    input.addEventListener("focus", () => {
      if (results.length && !selectedCity && input.value.trim().length >= 2) render(results);
    });
    languageSelect?.addEventListener("change", () => {
      cancel();
      hide();
      if (selectedCity) status.textContent = msg(4) + ": " + formatted(selectedCity);
      else status.textContent = "";
    });
  })();
