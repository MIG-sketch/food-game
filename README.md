# DISHUP! — struttura modulare

Questa versione riordina il prototipo esistente. Non modifica il database, le regole del gioco o le sorgenti esterne di mappe e fotografie.

## Pubblicazione su GitHub Pages

1. Crea un branch di backup della versione in funzione.
2. Estrai lo ZIP sul computer. Carica il **contenuto** della cartella DISHUP (index.html, css/, js/, data/, translations/) nella radice di MIG-sketch/food-game, non una nuova cartella DISHUP dentro il repository.
3. Verifica che index.html si trovi nella radice, come prima. I vecchi style.css e script.js non sono più richiamati: puoi lasciarli durante la prova, poi rimuoverli quando tutto funziona.
4. Commit: Refactor DISHUP into modular files.
5. Attendi il deploy di GitHub Pages e apri il sito da una scheda privata.

Non occorrono Node.js, npm o un server backend per la pubblicazione. L'ordine dei tag script in index.html è importante: sono script classici, deliberatamente mantenuti compatibili con gli attributi onclick della pagina.

## Dove si modifica cosa

- index.html: struttura e contenuto visivo della pagina.
- css/style.css: colori, layout, timer fisso e colori di avviso.
- css/components.css: menu, descrizione piatti, ricerca città e istruzioni.
- js/main.js: inizializzazione.
- js/game-state.js: stato della partita, modalità nazione e dialogo paese.
- js/game-modes.js: avvio delle partite, punteggi nel banner, ritorno al menu.
- js/timer.js: durata del turno (60 secondi), soglie 15 e 5 secondi.
- js/scoring.js: criterio punti.
- js/round.js: visualizzazione piatto, risposte, passaggio di turno.
- js/maps.js: caricamento e selezione delle mappe.
- js/photos.js: fotografie Wikipedia (da sostituire in seguito con un archivio locale).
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

## Prossimi passi

Archivio immagini e ricettario non sono ancora implementati. Si potranno aggiungere cartelle images/ e data/recipes/ senza riscrivere il motore della partita. I valori nutrizionali e le date dei piatti regionali sono ancora provvisori; diversi record hanno segnalazione esplicita di placeholder. Online multiplayer resta non disponibile come nel prototipo di partenza.

## Verifiche effettuate

- Tutti i riferimenti locali in index.html esistono; tutti i file JS superano il controllo sintattico.
- Dati e descrizioni confrontati con i file di origine: contenuto e ordine mantenuti.
- Test di integrazione in JavaScript con DOM e risposte dei servizi simulati: 5 turni da 45 punti, passaggio di turno Party, selezione nelle sei modalità nazionali e nella modalità mondiale, timer 60/15/5 secondi, traduzioni e ricerca della città.
- I servizi esterni e il rendering effettivo in browser/iPhone non sono stati verificati dal vivo in questa sessione. Il CSS del timer è stato ricostruito dal requisito precedente, conservando i colori e il comportamento richiesti.
