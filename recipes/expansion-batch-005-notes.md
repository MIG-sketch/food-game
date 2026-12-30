# DISHUP! — Road to 1,000 / Batch 005

## Risultato
- 730 record distinti per identificativo: 640 precedenti immutati, 90 nuove schede in 90 paesi prima assenti.
- 162 paesi associati a una tradizione culinaria primaria, 33 da rappresentare.
- Le quote non sono una certificazione di origine storica esclusiva né una deduplicazione gastronomica completa.
- 90 nuove schede con ingredienti, quantità scalabili da 1 a 8 persone, metodo, tempo indicativo, difficoltà e descrizione in IT/EN/FR/ES/DE.
- 157 collegamenti a fonti nelle singole schede, comprese fonti di tradizione condivisa e sicurezza alimentare. Le fonti supportano l'identità culinaria e/o il metodo di riferimento; le quantità, i tempi e gli adattamenti sono stime editoriali originali. Nessun test di cucina reale, revisione professionale allergeni o revisione da parte di traduttori madrelingua.
- 12 schede marcate per un'ulteriore conferma locale di metodo e ingredienti. Per Sup usr, ad esempio, è documentata la zuppa di pesce con banana macinata di Kosrae, ma le proporzioni e il procedimento completo non sono documentati dalla fonte: mantenere come bozza da verificare.
- Nessuna nuova fotografia o dato nutrizionale presunto; nessun secolo o regione di invenzione inventati.

## Installazione cumulativa

1. Conservare il backup dell'attuale repository. Coordinare l'aggiornamento con Codex se sta modificando l'architettura.
2. Estrarre lo ZIP e unire il contenuto della cartella recipes alla cartella recipes esistente del repository. Non caricare lo ZIP come singolo file e non cancellare altri file.
3. I batch 001–004 sono inclusi identici; index.html e recipes.js aggiungono soltanto il batch 005 e i nomi geografici localizzati. Il nuovo script è recipe-data-batch-005.js.
4. Preservare i dati, le fotografie, il CSS, le traduzioni di gioco, gli script alla radice e i file base del ricettario.

## Per il futuro database unico

- batch-005-sources.json è un sidecar strutturato per i 90 nuovi piatti, non un secondo archivio di ricette. Join tramite recordId (immutabile) e legacyRecipeId (rotta attuale del ricettario). Il contenuto delle ricette resta nel JS compatibile con l'architettura corrente.
- primaryCuisineCountry.iso2 designa l'associazione primaria usata nel conteggio. Le etichette sono in cinque lingue; traditionalConsumptionCountries documenta associazioni ulteriori sostenute dalle fonti. relatedCulinaryTraditions separa tradizioni affini la cui variante esatta è da verificare.
- historicalOrigin contiene null per dati non accertati; documentedAssociationRegion è una località associata, NON una regione di invenzione. Verificare anche la regione amministrativa pertinente prima dell'uso in mappa.
- nutritionPer100g contiene null per kcal, proteine, grassi e carboidrati. In futuro calcolare da ingredienti documentati, quota edibile e peso finale cotto (oppure fonte analitica specifica).
- photo contiene null per path, credit e license; emoji temporanee. Richiede foto autentica e licenza compatibile.
- gameEligible è false; non utilizzare nuovi piatti nel quiz fino a verifiche del dato e delle risposte accettabili. Se i paesi di origine sono controversi, accettare più risposte documentate o escludere la domanda; non dedurre l'invenzione dalla sede culturale.
- semantic-duplicate-audit-005.json e .md: due duplicati semantici confermati, sovrapposizioni probabili, varianti e famiglie condivise da trattare separatamente. Nessuna cancellazione automatica.
- geographic-distribution-005.md e .csv: tutti i 195 paesi, conteggi iniziali e correnti, nuovi paesi e mancanti, piano di quote residue. geographic-plan-005.json: dati macchina.

## Note sulla qualità e sicurezza

Le ricette sono versioni domestiche inedite, non trascrizioni verbatim o certificazioni di autenticità. Usare ingredienti autentici e commercialmente idonei: niente manioca o foglie di manioca crude o varietà non identificate; niente taro selvatico; seguire le istruzioni del produttore. Alcune preparazioni tradizionali sono adattate per cucina domestica: Kokoda con pesce cotto, Mumu e Fekei in forno. Questi adattamenti sono segnalati nella documentazione. Riferimento generale: https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures ; manioca: https://www.foodstandards.gov.au/consumer/prevention-of-foodborne-illness/cassava . I tempi/quantità non sostituiscono controllo di cottura e indicazioni dei prodotti. Gli allergeni sono indicativi e possono cambiare con ingredienti confezionati, contaminazione e produttori.

## Eccezione geografica

Andorra è anticipata dal batch 006 al 005, con Trinxat amb rosta. Non è stato individuato un piatto autonomamente documentabile per la Santa Sede, quindi i due slot previsti nel piano fino al batch 006 sono provvisori e soggetti a verifica. Preferire copertura inferiore a una ricetta fittizia. Tutte le altre quote approvate restano invariate.

## Verifiche tecniche locali

Confronto automatico di 640 oggetti ricetta precedenti, 730 identificativi, 162 associazioni primarie. 90 x 5 pagine del ricettario renderizzate con DOM simulato, controllo di ingredienti, quantità e cinque traduzioni; 286 righe di gioco preesistenti (280 identità), punteggio, timer, party, mappe e ricerche città con dati simulati. Test di dispositivo reale e deploy GitHub Pages non eseguiti. Le nuove ricette non modificano il gioco.
