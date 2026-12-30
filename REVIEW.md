# DISHUP! • Revisione 730
Bozza. Nessun deploy. Base 5900b73. Per il rilascio devono superare la soglia anche le sei sfide regionali.

## Archivio
Il registro persistente in data/dishes/registry.json collega le chiavi legacy agli ID. Modificare name per cambiare il nome visualizzato mantenendo la chiave, id e legacy. I vecchi dizionari restano sorgenti di importazione. Non rinominare le loro chiavi senza riconciliazione. Entrambe le pagine consumano records.js e verified.js. I collegamenti esterni dishup:… e gli slug storici sono accettati nel ricettario.

730 schede, 728 identità dopo i due accorpamenti espliciti del batch 005. Gli ID dish_000167 e dish_000147 rimandano rispettivamente a dish_000083 e dish_000146 tramite canonicalId. Le varianti restano consultabili con ricetta, link e preferiti propri. Le sei sovrapposizioni mondo/regione sono mantenute nelle sorgenti. Le altre somiglianze sono solo candidate. Il conteggio geografico usa la cucina associata per scheda, non la paternità storica.

## Importazione
Con Node 20 o successivo, da una copia di lavoro pulita, controllare preventivamente i file JS in ingresso perché sono codice eseguibile. node:vm non è una sandbox di sicurezza.

    node scripts/import.cjs /percorso/recipes --dry-run
    node scripts/import.cjs /percorso/recipes
    node scripts/catalog.cjs
    node scripts/audit.cjs --report
    node scripts/release.cjs --test
    node scripts/test.cjs
    node scripts/release.cjs

Lo script importa i file numerati nel formato 005, con batch-NNN-sources.json e recipe-data-batch-NNN.js, in una copia temporanea. Ignora le pagine e i controller in ingresso. Richiede numerazione continua, recordId e legacyRecipeId univoci e nomi legacy non in conflitto. Rifiuta la sostituzione di batch già acquisiti. Per nuovi alias usare lo stesso schema dell'audit 005. I file geografici 005 sono il riferimento storico, non una quota obbligatoria per il futuro. I report di rete richiedono un controllo separato. Per modifiche a file già registrati predisporre una revisione esplicita. Controllare le differenze prima della PR.

## Verifiche e limiti
In data/dishes/reviews.js ogni ID contiene i campi revisionati e le motivazioni. I campi di gioco richiedono status verified, reviewer e source HTTPS. Per origin e region la grafia deve coincidere con il catalogo e mapChecked deve essere true dopo riscontro sulla mappa. Il motore accetta centuries come elenco di secoli documentati oppure year se dimostrato. Per più secoli si valuta la distanza minima, mantenendo le tolleranze originali. Stati pending, disputed, estimated e missing non assegnano punti. Le stime non sono promosse automaticamente. Una dichiarazione software non può attestare la qualità di una fonte.

Nutrizione di gioco per 100 g del piatto di riferimento identificato nel risultato. USDA FoodData Central, FNDDS 2019–2020, archivio https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_survey_food_csv_2022-10-28.zip . Per ogni FDC ID il file food_nutrient.csv usa 208, 203, 204, 205 per kcal, proteine, grassi e carboidrati. Queste sono medie di riferimento, non analisi della resa delle singole ricette. 5 riferimenti selezionati per la variante giocata, 26 ulteriori confronti indicativi. Sono esclusi valori fuori scala, macro oltre 101 g e scarti energetici sopra il maggiore fra 20 kcal e il 20%. Soglie prudenziali, non prove di accuratezza. Nessun anno inventato per un secolo noto.

Geografia da https://github.com/lukes/ISO-3166-Countries-with-Regional-Codes e dal piano 005. Geometrie confrontate tramite ISO con https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson . Il selettore alterna le macroaree, usa un peso pari alla radice quarta delle disponibilità per paese o regione e penalizza le estrazioni recenti. La familiarità è facoltativa e non è stata assegnata senza dati. Con cinque piatti verificati la partita mondiale include sempre gli stessi cinque, in ordine variabile.

audit/catalog.csv documenta presenza, stati e controlli strutturali. Quantità null significano dose non specificata. I tag allergeni sono indicativi. Nessuna certificazione di sicurezza alimentare, traduzione o attribuzione legale. audit/candidates.json è un controllo aggiuntivo per prefisso e ingredienti, non sostituisce la revisione semantica. audit/links-005.json contiene recordId, sourceId, codice HTTP, codice di uscita curl e presenza del nome normalizzato nel testo o PDF. Il valore true non conferma il contenuto della pagina. Un errore di accesso non dimostra l'inesistenza della fonte.

Il controllo di rilascio restituisce codice 1 sotto i cinque piatti per modalità. Il controllo è locale e non protegge da una pubblicazione manuale. Non integrare la bozza finché mancano dati regionali.
