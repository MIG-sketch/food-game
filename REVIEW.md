# DISHUP! • Revisione 730
Bozza. Nessun deploy. Base 5900b73. Per il rilascio devono superare la soglia anche le sei sfide regionali.

## Aggiornamento PR #1 • Domande indipendenti
Questa sezione sostituisce le precedenti indicazioni numeriche. Ogni turno parte da paese o regione verificati. Il selettore aggiunge solo le domande disponibili per quel piatto. Non vengono attribuiti punti per domande assenti. Il massimo mostrato segue le categorie effettive, senza moltiplicatori. La casella dei turni completi mantiene il percorso originale da 225 punti.
Il comando node scripts/release.cjs --adaptive richiede cinque identità geografiche distinte per modalità. Il controllo separato node scripts/release.cjs mantiene tutti i requisiti originali. Il suo fallimento impedisce di considerare la bozza pronta al rilascio. Nessun workflow pubblica il sito.

| Modalità | Righe su main | Complete a 9208066 | Geografia attuale | Complete attuali |
|---|---:|---:|---:|---:|
| World |100|5|164|9|
| Italia |48|0|24|1|
| Francia |24|0|11|0|
| Spagna |30|0|14|1|
| Giappone |28|0|9|0|
| Messico |30|0|10|0|
| India |34|0|13|0|

Le righe su main erano selezionabili anche con valori provvisori. Le righe di modalità diverse possono riguardare lo stesso piatto. In audit/questions.csv complete indica tutte le risposte mondiali, partial almeno una risposta utilizzabile, pending nessuna. 9 complete, 155 parziali e 566 in attesa. Non sono certificazioni gastronomiche delle ricette. I riscontri enciclopedici di luogo e secolo sono revisioni documentali, non attestazioni esclusive. Le contestazioni note restano sospese. Le fonti supplementari e i valori precedenti sono in data/dishes/reviews.js. L’indice per singolo campo è riesportabile con node scripts/audit.cjs --report.

### Prove
Il controllo browser usa Python Playwright, Chromium e un server locale. Eseguire python scripts/browser.py per la selezione di riserva senza rete esterna. Per i test Leaflet impostare MAP_FIXTURES con i file leaflet.js e leaflet.css 1.9.4 e le geometrie primarie di js/maps.js conservate con i nomi originali. La prova verifica i nomi di ogni risposta abilitata e invia eventi click ai poligoni. Non verifica le tessere cartografiche, i dispositivi fisici o una connessione multiplayer. Il pulsante online resta nello stato di indisponibilità previsto su main.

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
    node scripts/test-import.cjs
    node scripts/release.cjs

Lo script importa i file numerati nel formato 005, con batch-NNN-sources.json e recipe-data-batch-NNN.js, in una copia temporanea. Ignora le pagine e i controller in ingresso. Richiede numerazione continua, recordId e legacyRecipeId univoci e nomi legacy non in conflitto. Rifiuta la sostituzione di batch già acquisiti. Per nuovi alias usare lo stesso schema dell'audit 005. I file geografici 005 sono il riferimento storico, non una quota obbligatoria per il futuro. I report di rete richiedono un controllo separato. Per modifiche a file già registrati predisporre una revisione esplicita. Controllare le differenze prima della PR.

La prova di capacità usa una directory temporanea, riutilizza le righe del batch 005 con chiavi di prova e controlla tre importazioni da 90, il rifiuto di fonti mancanti e la stabilità degli ID. Non aggiunge contenuto al catalogo.

## Verifiche e limiti
In data/dishes/reviews.js ogni ID contiene i campi revisionati e le motivazioni. I campi di gioco richiedono status verified, reviewer e source HTTPS. Per origin e region la grafia deve coincidere con il catalogo e mapChecked deve essere true dopo riscontro sulla mappa. Il motore accetta centuries come elenco di secoli documentati oppure year se dimostrato. Per più secoli si valuta la distanza minima, mantenendo le tolleranze originali. Stati pending, disputed, estimated e missing non assegnano punti. Le stime non sono promosse automaticamente. Una dichiarazione software non può attestare la qualità di una fonte.

Nutrizione di gioco per 100 g del piatto di riferimento identificato nel risultato. USDA FoodData Central, FNDDS 2019–2020, archivio https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_survey_food_csv_2022-10-28.zip . Per ogni FDC ID il file food_nutrient.csv usa 208, 203, 204, 205 per kcal, proteine, grassi e carboidrati. Queste sono medie di riferimento, non analisi della resa delle singole ricette. 14 riferimenti USDA di gioco e 17 ulteriori confronti indicativi. Sono esclusi valori fuori scala, macro oltre 101 g e scarti energetici sopra il maggiore fra 20 kcal e il 20%. Soglie prudenziali, non prove di accuratezza. Nessun anno inventato per un secolo noto.

Geografia da https://github.com/lukes/ISO-3166-Countries-with-Regional-Codes e dal piano 005. Geometrie confrontate tramite ISO con https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson . Il selettore alterna le macroaree, usa un peso pari alla radice quarta delle disponibilità per paese o regione e penalizza le estrazioni recenti. La familiarità è facoltativa e non è stata assegnata senza dati. Il bacino effettivo dipende dalle domande richieste.

audit/catalog.csv documenta presenza, stati e controlli strutturali. Quantità null significano dose non specificata. I tag allergeni sono indicativi. Nessuna certificazione di sicurezza alimentare, traduzione o attribuzione legale. audit/candidates.json è un controllo aggiuntivo per prefisso e ingredienti, non sostituisce la revisione semantica. audit/links-005.json contiene recordId, sourceId, codice HTTP, codice di uscita curl e presenza del nome normalizzato nel testo o PDF. Il valore true non conferma il contenuto della pagina. Un errore di accesso non dimostra l'inesistenza della fonte.

Il controllo di rilascio restituisce codice 1 sotto i cinque piatti per modalità. Il controllo gira anche in GitHub Actions e non protegge da una pubblicazione manuale. Non integrare la bozza finché mancano dati regionali.


### ANSES, Table Ciqual 2020
Fonte e metadati https://www.data.gouv.fr/datasets/table-de-composition-nutritionnelle-des-aliments-ciqual-2020 . Il collegamento XLS originario restituiva 404. La copia https://github.com/ClementAGIL/nutrimo-api/blob/main/data/ciqual_2020_fr.xls corrisponde alla dimensione e alla somma di controllo registrata da data.gouv.fr (risorsa bcdb7fec-875c-42aa-ba6e-460adf97aad3). I codici alimentari e le colonne sono in reviews.js. Energia UE, proteine N × 6,25, lipidi e glucidi per 100 g. Non si mescolano definizioni di carboidrati o fonti diverse nella stessa scheda. 11 riferimenti aggiuntivi, di cui 4 parziali. I trattini nel foglio non generano risposte.
