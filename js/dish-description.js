
  (function () {
    "use strict";

    /*
      Descriptions intentionally avoid:
      - Country of origin
      - Century or historical dates
      - Geographic clues
    */

    const englishDescriptions = indexLegacy(worldDescriptionsEn);
    const translatedDescriptions = {
      it: worldDescriptionsIt, fr: worldDescriptionsFr,
      es: worldDescriptionsEs, de: worldDescriptionsDe
    };
    const nationalDescriptions = {
      it: nationalDescriptionsIt, en: nationalDescriptionsEn,
      fr: nationalDescriptionsFr, es: nationalDescriptionsEs, de: nationalDescriptionsDe
    };

    for (const table of [translatedDescriptions,nationalDescriptions]) {
      for (const lang in table) table[lang] = indexLegacy(table[lang]);
    }
    const descriptionElement =
      document.getElementById("dishDescription");

    const dishElement =
      document.getElementById("dish");

    const handoffElement =
      document.getElementById("handoff");

    const gameElement =
      document.getElementById("game");

    if (!descriptionElement || !dishElement) return;

    function updateDescription() {
      const current = order[round];
      const name = current?.id;
      const language = document.getElementById("languageSelect")?.value || "it";
      const description =
        ((typeof challenge !== "undefined" && challenge !== "world") ? nationalDescriptions[language]?.[name] : null) ||
        (translatedDescriptions[language] || englishDescriptions)[name] ||
        nationalDescriptions[language]?.[name] ||
        englishDescriptions[name] ||
        current?.description?.split("|")[LANGS.indexOf(language)] ||
        ((typeof challenge !== "undefined" && challenge !== "world")
          ? ({it:"Una specialità gastronomica locale. Descrizione dettagliata in preparazione.",
              en:"A local culinary specialty. Detailed description coming soon.",
              fr:"Une spécialité culinaire locale. Description détaillée à venir.",
              es:"Una especialidad culinaria local. Descripción detallada próximamente.",
              de:"Eine lokale kulinarische Spezialität. Ausführliche Beschreibung folgt."}[language] || "A local culinary specialty.")
          : "");

      const gameVisible =
        !gameElement.classList.contains("hidden");

      const handoffVisible =
        handoffElement &&
        !handoffElement.classList.contains("hidden");

      if (!gameVisible || handoffVisible || !description) {
        descriptionElement.classList.add("hidden");
        return;
      }

      descriptionElement.textContent = description;
      descriptionElement.classList.remove("hidden");
    }

    // Observe changes in the current dish and game state.
    const observer = new MutationObserver(updateDescription);

    observer.observe(dishElement, {
      childList: true,
      characterData: true,
      subtree: true
    });

    observer.observe(gameElement, {
      attributes: true,
      attributeFilter: ["class"]
    });

    if (handoffElement) {
      observer.observe(handoffElement, {
        attributes: true,
        attributeFilter: ["class"]
      });
    }

    document.getElementById("languageSelect")?.addEventListener(
      "change",
      updateDescription
    );

    updateDescription();
  })();
