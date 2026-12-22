# DISHUP! — menu su vassoio d’argento

Questa versione aggiorna il menu in base al disegno originale con il vassoio d’argento. Conserva il ricettario completo di 280 schede in cinque lingue e l’archivio fotografico locale, senza modificare il database dei piatti, le regole del gioco o le mappe.

## Pubblicazione su GitHub Pages

1. Crea un branch di backup della versione in funzione.
2. Estrai lo ZIP sul computer. Carica il **contenuto** estratto (index.html, css/, js/, data/, translations/, images/, assets/, recipes/, tools/, README.md) nella radice di MIG-sketch/food-game, senza creare un’altra cartella esterna nel repository. Puoi utilizzare GitHub Desktop per copiare il contenuto e fare un solo commit, oppure caricare dal browser i file nelle cartelle corrispondenti, in gruppi se necessario.
3. Verifica che index.html si trovi nella radice, come prima. I file attivi sono quelli nelle cartelle css/ e js/.
4. Commit: Redesign DISHUP menu with responsive silver tray.
5. Attendi il deploy di GitHub Pages e apri il sito da una scheda privata.

Non occorrono Node.js, npm o un server backend per la pubblicazione. L'ordine dei tag script in index.html è importante: sono script classici, deliberatamente mantenuti compatibili con gli attributi onclick della pagina.

## Dove si modifica cosa

- index.html: struttura e contenuto visivo della pagina.
- css/style.css: colori, layout, timer fisso e colori di avviso.
- css/components.css: componenti, descrizione piatti, ricerca città e istruzioni.
- css/menu.css: nuova homepage, layout desktop/tablet/smartphone, icone, logo, controlli delle lingue e regole.
- assets/menu/tray-desktop.webp e assets/menu/tray-portrait.webp: due vassoi vuoti generati a partire dal riferimento grafico dell’utente. I testi e i pulsanti sono HTML reali, non inclusi nelle immagini.
- js/main.js: inizializzazione.
- js/game-state.js: stato della partita, modalità nazione e dialogo paese.
- js/game-modes.js: avvio delle partite, punteggi nel banner, ritorno al menu.
- js/timer.js: durata del turno (60 secondi), soglie 15 e 5 secondi.
- js/scoring.js: criterio punti.
- js/round.js: visualizzazione piatto, risposte, passaggio di turno.
- js/maps.js: caricamento e selezione delle mappe.
- js/photos.js: caricamento delle foto dall’archivio locale, senza richieste a Wikipedia.
- images/dishes/: 275 foto WebP.
- images/manifest.json: associazione tra nome esatto del piatto, percorso relativo a images/ e metadati di attribuzione.
- images/CREDITS.html: autori, fonti, licenze e modifiche delle foto.
- js/results.js: risultati per turno e storico finale.
- js/discovery.js: link ai ristoranti; js/city-autocomplete.js: suggerimenti città.
- js/analytics-config.js e js/analytics-events.js: Google Analytics esistente.
- js/language.js e translations/interface.js: interfaccia multilingue.
- js/menu-rules.js: testi delle regole in cinque lingue.
- translations/descriptions/it.js, en.js, fr.js, es.js, de.js: descrizioni dei piatti.
- data/dishes/world.js: piatti worldwide (100).
- data/dishes/italy.js: piatti regionali italiani (40 + 8 piatti worldwide associati a una regione).
- data/dishes/france.js, spain.js, japan.js, mexico.js, india.js: piatti dei singoli paesi.
- data/dishes/catalog.js: unione dei database e opzioni dei secoli.

## Ricettario — 280 ricette
- recipes/index.html: pagina del ricettario, accessibile dal quinto pulsante del menu principale.
- recipes/recipes.css: layout responsive (1, 2 o 3 colonne), schede e dettagli.
- recipes/recipes.js: ricerca, filtri per paese/regione, preferiti, scelta casuale, porzioni da 1 a 8, ingredienti spuntabili, COOK IT e EAT IT. EAT IT apre Google Maps con il nome del piatto e la città indicata; non garantisce la disponibilità nei ristoranti. Non è stato aggiunto ORDER IT.
- recipes/copy.js: interfaccia e codici allergeni in cinque lingue (IT, EN, FR, ES, DE).
- recipes/recipe-data.js: prime 22 ricette; recipes/recipe-data-expanded.js: ulteriori 258 ricette, ingredienti e passaggi in cinque lingue.
- js/photo-archive.js: unico modulo di accesso per gioco e ricettario; entrambi usano images/manifest.json e images/dishes/. I crediti preesistenti sono conservati e accessibili da ogni foto. Le foto vengono caricate localmente, le miniature quando necessarie.
- tools/recipes/: sorgenti di manutenzione delle 258 aggiunte. Per rigenerarle dalla radice dopo una modifica ai file TXT: `python3 tools/recipes/build.py recipes/recipe-data-expanded.js`. Non occorre Python per pubblicare il sito.

### Limiti editoriali e sicurezza
Le 280 ricette sono versioni casalinghe proposte, non ricette certificate dalle autorità gastronomiche o validate in una cucina di prova. Alcune preparazioni sono adattate per l'uso domestico (ad esempio il ceviche e il sushi con pesce cotto e il kimchi rapido non fermentato). Ogni scheda mostra questa natura indicativa. Porzioni, quantità, tempi, ingredienti e traduzioni necessitano ancora di revisione gastronomica sul campo; i valori nutrizionali e le date originali del gioco non sono stati ricalcolati e possono contenere dati provvisori. Gli allergeni sono indicazioni calcolate dagli ingredienti, non un controllo delle etichette effettive o della contaminazione crociata; non sono certificati né esaustivi. Riferimenti generali: [FoodSafety.gov — temperature minime](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures) e [Food Standards Agency — allergeni](https://www.food.gov.uk/business-guidance/allergen-guidance-for-food-businesses). Online multiplayer resta non disponibile come nel prototipo di partenza.

## Verifiche effettuate

- Tutti i riferimenti locali in index.html esistono; tutti i file JS superano il controllo sintattico.
- Dati e descrizioni confrontati con i file di origine: contenuto e ordine mantenuti.
- Test di integrazione in JavaScript con DOM e risposte dei servizi simulati: 5 turni da 45 punti, passaggio di turno Party, selezione nelle sei modalità nazionali e nella modalità mondiale, timer 60/15/5 secondi, traduzioni e ricerca della città.
- I servizi esterni e il rendering effettivo in browser/iPhone non sono stati verificati dal vivo in questa sessione. Il CSS del timer è stato ricostruito dal requisito precedente, conservando i colori e il comportamento richiesti.

## Archivio foto — stato e manutenzione

- 275 foto per 280 nomi distinti. Tutte le immagini sono WebP, con lato massimo di 800 pixel (circa 21,86 MB complessivi).
- Per i cinque piatti senza una foto autentica autorizzata, il gioco mostra l’emoji esistente: Zuppa alla valpellinentze, Strangozzi al tartufo, Pampanella molisana, Cavatelli molisani, Pochas navarras.
- Se si aggiunge una foto, inserire il WebP in images/dishes/, aggiungere la relativa voce a images/manifest.json con i metadati di fonte, autore, licenza e modifiche, e aggiornare images/CREDITS.html.
- Caricare le immagini insieme ai file del sito, non un file ZIP all’interno del repository. L’archivio non viene scaricato per intero da ogni giocatore: ogni turno carica solo la propria immagine.

## Test aggiornamento foto

Controllati la corrispondenza tra i 280 nomi distinti del catalogo e le 275 voci del manifest, i percorsi, la decodifica di tutti i WebP, il limite di 800 pixel e i metadati di attribuzione. Test JavaScript con DOM simulato: tutte le foto e i cinque segnaposto, cambio di lingua senza perdita dei crediti, caricamento unico del manifest, richieste asincrone sovrapposte, partita solo/party, sei modalità nazionali e mappa mondo simulata, punteggi, timer e ricerca città. Non è stato possibile avviare un browser locale per verificare il rendering effettivo; verificare il sito pubblicato anche su iPhone. Le foto provengono dall’archivio fornito e non sono una nuova selezione visuale di tutte le immagini.


## Test dell'integrazione ricettario + foto (22 dicembre 2026)

- 280 nomi distinti del catalogo, 280 ricette, 43 paesi, nessuna ricetta orfana.
- 1.400 visualizzazioni simulate delle schede (280 × cinque lingue): elementi presenti, nessun errore di riferimento, nessuna quantità NaN o segnaposto di traduzione non risolto. Validati i riferimenti agli ingredienti e i codici di allergeni, i valori numerici e la presenza delle cinque traduzioni. Testati ricerca, filtri, paginazione, porzioni e link EAT IT.
- 275 file WebP decodificati, senza duplicare l'archivio; tutti i percorsi e i metadati corrispondono. Cinque piatti senza foto mostrano l'emoji nel gioco e nel ricettario. Simulati anche guasti di caricamento e passaggi di turno con richieste foto sovrapposte.
- Test di regressione JavaScript con DOM/servizi simulati: pool mondiale e sei paesi, avvio Party, punteggio massimo 45 punti, avvisi timer a 15/5 secondi, pulsante ricettario in cinque lingue. Tutti i moduli originali di gioco e tutti i file immagine sono rimasti invariati, salvo index.html e js/photos.js per il nuovo collegamento.
- Tutti i JS controllati con `node --check`, tutti i riferimenti locali verificati. Il CSS usa viewport responsive e controlli touch.
- Il browser di test reale non ha potuto raggiungere l'anteprima locale; non sono stati verificati il rendering su iPhone/desktop né le risposte dal vivo dei servizi esterni. Dopo il deploy, verificare menu, partita, mappa, apertura di una ricetta e porzioni, preferiti, cinque emoji, cambio lingua e apertura EAT IT da Safari iPhone e Chrome/Edge desktop.


## Restyling homepage — verifica

- Il menu contiene cinque controlli nativi con icone separate dai testi. Le traduzioni aggiornano solo le etichette; il link al ricettario punta a recipes/index.html.
- Nuovo CSS separato: a schermi ampi si usa il vassoio ovale fotografico; sotto 1100 px il vassoio verticale con bordi che si adattano al contenuto. Sotto 701 px i pulsanti sono su due colonne e il ricettario a larghezza piena; le istruzioni sono impilate.
- Le due grafiche WebP aggiungono circa 175 kB complessivi, senza duplicare le 275 fotografie dei piatti.
- Controllati tutti i riferimenti HTML/CSS, la presenza dei due asset, gli ID univoci e la sintassi JavaScript. Test con DOM e servizi simulati: cinque lingue, cinque pulsanti, avviso multiplayer, Party, dialogo nazioni, passaggio menu/partita e ritorno, 5 turni da 45 punti, mappe simulate, timer 60/15/5, archivio foto e ricerca città.
- Verificato byte per byte che i dati delle ricette, le foto, il manifest, le mappe, il timer, lo scoring e gli altri moduli di gioco sono identici allo ZIP di partenza. Sono cambiati solo index.html, helpers.js (classe del menu), language.js, menu-rules.js, recipes/menu.js, README.md, con l’aggiunta del CSS e delle due grafiche.
- Non è stato possibile eseguire un browser locale. Prima della pubblicazione stabile, controllare il rendering del nuovo menu su Chrome/Edge e Safari iPhone, in tutte le lingue, con particolare attenzione a Party e alle etichette in tedesco. Il ricettario mantiene il proprio layout precedente; multiplayer online resta non disponibile.
