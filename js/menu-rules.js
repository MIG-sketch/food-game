(function () {
    "use strict";
    const rules = {
      it: ["Come si gioca?", "Indovina il paese d'origine, il secolo e i valori nutrizionali di 5 piatti casuali. Hai 60 secondi per turno. Più sei preciso, più punti guadagni!", "Come si ottengono i punti?", "🌍 Paese corretto", "📅 Secolo esatto / adiacente", "🔥 Calorie", "🥩 Proteine", "🧈 Grassi", "🍞 Carboidrati", "Valori nutrizionali: 7 punti se sei entro ±50 kcal o ±5 g; 3 punti entro ±100 kcal o ±10 g. Altrimenti 0.", "Massimo: 45 punti per piatto, 225 per partita."],
      en: ["How to play", "Guess the country of origin, century and nutritional values of 5 random dishes. You have 60 seconds per turn. The closer your guesses, the more points you earn!", "How are points awarded?", "🌍 Correct country", "📅 Exact / adjacent century", "🔥 Calories", "🥩 Protein", "🧈 Fat", "🍞 Carbohydrates", "Nutrition: 7 points within ±50 kcal or ±5 g; 3 points within ±100 kcal or ±10 g. Otherwise 0.", "Maximum: 45 points per dish, 225 per game."],
      fr: ["Comment jouer ?", "Devinez le pays d'origine, le siècle et les valeurs nutritionnelles de 5 plats aléatoires. Vous avez 60 secondes par tour. Plus vous êtes précis, plus vous gagnez de points !", "Comment gagner des points ?", "🌍 Pays correct", "📅 Siècle exact / voisin", "🔥 Calories", "🥩 Protéines", "🧈 Lipides", "🍞 Glucides", "Nutrition : 7 points à ±50 kcal ou ±5 g ; 3 points à ±100 kcal ou ±10 g. Sinon 0.", "Maximum : 45 points par plat, 225 par partie."],
      es: ["¿Cómo se juega?", "Adivina el país de origen, el siglo y los valores nutricionales de 5 platos aleatorios. Tienes 60 segundos por turno. ¡Cuanto más te acerques, más puntos ganas!", "¿Cómo se consiguen puntos?", "🌍 País correcto", "📅 Siglo exacto / adyacente", "🔥 Calorías", "🥩 Proteínas", "🧈 Grasas", "🍞 Carbohidratos", "Nutrición: 7 puntos con ±50 kcal o ±5 g; 3 puntos con ±100 kcal o ±10 g. Si no, 0.", "Máximo: 45 puntos por plato, 225 por partida."],
      de: ["Wie spielt man?", "Errate das Herkunftsland, das Jahrhundert und die Nährwerte von 5 zufälligen Gerichten. Du hast 60 Sekunden pro Runde. Je genauer du bist, desto mehr Punkte bekommst du!", "Wie gibt es Punkte?", "🌍 Richtiges Land", "📅 Genaues / benachbartes Jahrhundert", "🔥 Kalorien", "🥩 Eiweiß", "🧈 Fett", "🍞 Kohlenhydrate", "Nährwerte: 7 Punkte bei ±50 kcal oder ±5 g; 3 Punkte bei ±100 kcal oder ±10 g. Sonst 0.", "Maximum: 45 Punkte pro Gericht, 225 pro Spiel."]
    };
    const ids = ["rulesHeading", "rulesIntro", "rulesScoreHeading", "ruleCountry", "ruleCentury", "ruleCalories", "ruleProtein", "ruleFat", "ruleCarbs", "rulesTolerance", "rulesMaximum"];
    const vintage = {
  "it": [
    "Gioca da solo e metti alla prova le tue conoscenze",
    "Gioca con gli amici sullo stesso schermo",
    "Sfida gli amici online · prossimamente",
    "Esplora una nazione e i suoi piatti",
    "Scopri ricette, storia e cultura gastronomica",
    "Origine",
    "Indovina il paese del piatto",
    "Secolo",
    "Indovina il secolo della sua invenzione",
    "Nutrizione",
    "Calorie, grassi, proteine e carboidrati per 100 g",
    "Punteggio"
  ],
  "en": [
    "Play solo and test your food knowledge",
    "Play together on the same screen",
    "Challenge friends online · coming soon",
    "Focus on a single country and its dishes",
    "Discover recipes, history and food culture",
    "Origin",
    "Guess the country of the dish",
    "Century",
    "Guess the century it was invented",
    "Nutrition",
    "Guess calories, fat, protein and carbs per 100 g",
    "Scoring"
  ],
  "fr": [
    "Jouez seul et testez vos connaissances",
    "Jouez ensemble sur le même écran",
    "Défiez vos amis en ligne · bientôt",
    "Explorez un pays et ses plats",
    "Découvrez recettes, histoire et culture culinaire",
    "Origine",
    "Devinez le pays du plat",
    "Siècle",
    "Devinez le siècle de son invention",
    "Nutrition",
    "Calories, lipides, protéines et glucides pour 100 g",
    "Score"
  ],
  "es": [
    "Juega solo y pon a prueba tus conocimientos",
    "Jugad juntos en la misma pantalla",
    "Desafía a tus amigos en línea · próximamente",
    "Explora un país y sus platos",
    "Descubre recetas, historia y cultura gastronómica",
    "Origen",
    "Adivina el país del plato",
    "Siglo",
    "Adivina el siglo de su invención",
    "Nutrición",
    "Calorías, grasas, proteínas y carbohidratos por 100 g",
    "Puntuación"
  ],
  "de": [
    "Spiele allein und teste dein Wissen",
    "Spielt gemeinsam am selben Bildschirm",
    "Fordere Freunde online heraus · demnächst",
    "Entdecke ein Land und seine Gerichte",
    "Entdecke Rezepte, Geschichte und Esskultur",
    "Herkunft",
    "Errate das Herkunftsland",
    "Jahrhundert",
    "Errate das Jahrhundert der Erfindung",
    "Nährwerte",
    "Kalorien, Fett, Eiweiß und Kohlenhydrate pro 100 g",
    "Punkte"
  ]
};
    const vintageIds = ["soloButtonDescription","partyButtonDescription","onlineButtonDescription","countryButtonDescription","recipeBookButtonDescription","helpOriginTitle","helpOriginCopy","helpCenturyTitle","helpCenturyCopy","helpNutritionTitle","helpNutritionCopy","rulesScoreHeading"];
    function updateRules() {
      const select = document.getElementById("languageSelect");
      const lang = select && rules[select.value] ? select.value : "it";
      ids.forEach((id, i) => {
        const element = document.getElementById(id);
        if (element) element.textContent = i >= 3 && i <= 8 ? rules[lang][i].replace(/^\S+\s+/u, "") : rules[lang][i];
      });
      const [label, detail] = {
        it:["Solo turni completi (225 pt)", "5 piatti, 60 secondi per turno. Sono proposte solo le domande verificate. Il massimo dipende dalle domande disponibili."],
        en:["Full rounds only (225 pts)", "5 dishes, 60 seconds per turn. Only verified questions appear. The maximum depends on the available questions."],
        fr:["Manches complètes uniquement (225 pts)", "5 plats, 60 secondes par tour. Seules les questions vérifiées apparaissent. Le maximum dépend des questions disponibles."],
        es:["Solo rondas completas (225 pt)", "5 platos, 60 segundos por turno. Solo se muestran preguntas verificadas. El máximo depende de las preguntas disponibles."],
        de:["Nur vollständige Runden (225 Punkte)", "5 Gerichte, 60 Sekunden pro Zug. Nur geprüfte Fragen werden gestellt. Die Höchstpunktzahl hängt von den verfügbaren Fragen ab."]
      }[lang];
      setText("completeLabel", label);
      setText("rulesIntro", detail);
      setText("rulesMaximum", label);
      vintageIds.forEach((id, i) => {
        const element = document.getElementById(id);
        if (element) element.textContent = vintage[lang][i];
      });
    }
    const select = document.getElementById("languageSelect");
    if (select) select.addEventListener("change", updateRules);
    document.addEventListener("dishup:languagechange", updateRules);
    document.addEventListener("DOMContentLoaded", updateRules);
    window.addEventListener("pageshow", updateRules);
    updateRules();
  })();
