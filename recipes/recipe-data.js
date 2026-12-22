"use strict";
// Original home-style editorial recipes. Quantities are per base batch,
// not copied from the provisional game nutrition values.
const rbIngredientRows = {
 flour:["Farina di grano|Wheat flour|Farine de blé|Harina de trigo|Weizenmehl","gluten"],
 water:["Acqua|Water|Eau|Agua|Wasser"], salt:["Sale|Salt|Sel|Sal|Salz"],
 yeast:["Lievito secco|Dry yeast|Levure sèche|Levadura seca|Trockenhefe"],
 tomato:["Pomodori|Tomatoes|Tomates|Tomates|Tomaten"],
 passata:["Passata di pomodoro|Tomato passata|Coulis de tomate|Tomate triturado|Passierte Tomaten"],
 mozzarella:["Mozzarella|Mozzarella|Mozzarella|Mozzarella|Mozzarella","milk"],
 basil:["Basilico|Basil|Basilic|Albahaca|Basilikum"],
 oil:["Olio extravergine di oliva|Extra virgin olive oil|Huile d’olive vierge extra|Aceite de oliva virgen extra|Natives Olivenöl extra"],
 neutral:["Olio vegetale|Vegetable oil|Huile végétale|Aceite vegetal|Pflanzenöl"],
 spaghetti:["Spaghetti|Spaghetti|Spaghettis|Espaguetis|Spaghetti","gluten"],
 guanciale:["Guanciale|Guanciale (cured pork jowl)|Guanciale|Guanciale|Guanciale"],
 pecorino:["Pecorino romano|Pecorino romano|Pecorino romano|Pecorino romano|Pecorino romano","milk"],
 yolk:["Tuorli pastorizzati|Pasteurized egg yolks|Jaunes d’œufs pasteurisés|Yemas pasteurizadas|Pasteurisiertes Eigelb","eggs"],
 egg:["Uova|Eggs|Œufs|Huevos|Eier","eggs"],
 pepper:["Pepe nero|Black pepper|Poivre noir|Pimienta negra|Schwarzer Pfeffer"],
 mascarpone:["Mascarpone|Mascarpone|Mascarpone|Mascarpone|Mascarpone","milk"],
 cream:["Panna fresca|Heavy cream|Crème liquide entière|Nata para montar|Schlagsahne","milk"],
 coffee:["Caffè freddo|Cooled coffee|Café refroidi|Café frío|Abgekühlter Kaffee"],
 ladyfingers:["Savoiardi|Ladyfingers|Biscuits à la cuillère|Bizcochos de soletilla|Löffelbiskuits","eggs","gluten"],
 sugar:["Zucchero|Sugar|Sucre|Azúcar|Zucker"],
 cocoa:["Cacao amaro|Unsweetened cocoa|Cacao non sucré|Cacao sin azúcar|Ungesüßter Kakao"],
 rice:["Riso Carnaroli|Carnaroli rice|Riz Carnaroli|Arroz Carnaroli|Carnaroli-Reis"],
 onion:["Cipolla|Onion|Oignon|Cebolla|Zwiebel"],
 butter:["Burro|Butter|Beurre|Mantequilla|Butter","milk"],
 parm:["Parmigiano Reggiano|Parmigiano Reggiano|Parmigiano Reggiano|Parmigiano Reggiano|Parmigiano Reggiano","milk"],
 saffron:["Zafferano|Saffron|Safran|Azafrán|Safran"],
 stock:["Brodo vegetale|Vegetable stock|Bouillon de légumes|Caldo de verduras|Gemüsebrühe","celery"],
 chickenstock:["Brodo di pollo|Chicken stock|Bouillon de poulet|Caldo de pollo|Hühnerbrühe","celery"],
 pine:["Pinoli|Pine nuts|Pignons|Piñones|Pinienkerne","nuts"],
 garlic:["Spicchi d’aglio|Garlic cloves|Gousses d’ail|Dientes de ajo|Knoblauchzehen"],
 potato:["Patate|Potatoes|Pommes de terre|Patatas|Kartoffeln"],
 gelatin:["Gelatina in fogli|Leaf gelatin|Gélatine en feuilles|Gelatina en hojas|Blattgelatine"],
 vanilla:["Estratto di vaniglia|Vanilla extract|Extrait de vanille|Extracto de vainilla|Vanilleextrakt"],
 eggplant:["Melanzane|Eggplants|Aubergines|Berenjenas|Auberginen"],
 zucchini:["Zucchine|Zucchini|Courgettes|Calabacines|Zucchini"],
 bellpepper:["Peperoni|Bell peppers|Poivrons|Pimientos|Paprika"],
 thyme:["Timo|Thyme|Thym|Tomillo|Thymian"],
 milk:["Latte|Milk|Lait|Leche|Milch","milk"],
 cucumber:["Cetriolo|Cucumber|Concombre|Pepino|Gurke"],
 vinegar:["Aceto di vino|Wine vinegar|Vinaigre de vin|Vinagre de vino|Weinessig","sulfites"],
 bread:["Pane|Bread|Pain|Pan|Brot","gluten"],
 avocado:["Avocado|Avocado|Avocat|Aguacate|Avocado"],
 lime:["Succo di lime|Lime juice|Jus de citron vert|Zumo de lima|Limettensaft"],
 cilantro:["Coriandolo fresco|Fresh coriander|Coriandre fraîche|Cilantro fresco|Frischer Koriander"],
 chili:["Peperoncino|Chili|Piment|Chile|Chili"],
 chickpeas:["Ceci cotti e scolati|Cooked drained chickpeas|Pois chiches cuits égouttés|Garbanzos cocidos escurridos|Gekochte, abgetropfte Kichererbsen"],
 tahini:["Tahina|Tahini|Tahini|Tahini|Tahini","sesame"],
 lemon:["Succo di limone|Lemon juice|Jus de citron|Zumo de limón|Zitronensaft"],
 cumin:["Cumino macinato|Ground cumin|Cumin moulu|Comino molido|Gemahlener Kreuzkümmel"],
 riceNoodles:["Noodles di riso|Rice noodles|Nouilles de riz|Fideos de arroz|Reisnudeln"],
 prawns:["Gamberi sgusciati|Peeled prawns|Crevettes décortiquées|Gambas peladas|Geschälte Garnelen","crustaceans"],
 tofu:["Tofu sodo|Firm tofu|Tofu ferme|Tofu firme|Fester Tofu","soy"],
 fishSauce:["Salsa di pesce|Fish sauce|Sauce de poisson|Salsa de pescado|Fischsauce","fish"],
 tamarind:["Pasta di tamarindo|Tamarind paste|Pâte de tamarin|Pasta de tamarindo|Tamarindenpaste"],
 sprouts:["Germogli di fagiolo mungo|Mung bean sprouts|Germes de haricot mungo|Brotes de judía mungo|Mungbohnensprossen"],
 peanuts:["Arachidi tostate|Roasted peanuts|Cacahuètes grillées|Cacahuetes tostados|Geröstete Erdnüsse","peanuts"],
 spring:["Cipollotti|Spring onions|Oignons nouveaux|Cebolletas|Frühlingszwiebeln"],
 chicken:["Pollo disossato|Boneless chicken|Poulet désossé|Pollo deshuesado|Hähnchen ohne Knochen"],
 yogurt:["Yogurt bianco|Plain yogurt|Yaourt nature|Yogur natural|Naturjoghurt","milk"],
 ginger:["Zenzero fresco|Fresh ginger|Gingembre frais|Jengibre fresco|Frischer Ingwer"],
 garam:["Garam masala|Garam masala|Garam masala|Garam masala|Garam Masala"],
 paprika:["Paprika|Paprika|Paprika|Pimentón|Paprikapulver"],
 basmati:["Riso basmati|Basmati rice|Riz basmati|Arroz basmati|Basmatireis"],
 bomba:["Riso bomba|Bomba rice|Riz bomba|Arroz bomba|Bomba-Reis"],
 rabbit:["Coniglio a pezzi|Rabbit pieces|Lapin en morceaux|Conejo troceado|Kaninchenstücke"],
 chickenPieces:["Pollo a pezzi|Chicken pieces|Poulet en morceaux|Pollo troceado|Hähnchenstücke"],
 greenBeans:["Fagiolini piatti|Flat green beans|Haricots verts plats|Judías verdes planas|Flache grüne Bohnen"],
 garrofon:["Garrofón cotto|Cooked garrofón beans|Haricots garrofón cuits|Garrofón cocido|Gekochte Garrofón-Bohnen"],
 rosemary:["Rosmarino|Rosemary|Romarin|Romero|Rosmarin"],
 olives:["Olive verdi|Green olives|Olives vertes|Aceitunas verdes|Grüne Oliven"],
 capers:["Capperi|Capers|Câpres|Alcaparras|Kapern"],
 celery:["Sedano|Celery|Céleri|Apio|Sellerie","celery"],
 driedChickpeas:["Ceci secchi|Dried chickpeas|Pois chiches secs|Garbanzos secos|Getrocknete Kichererbsen"],
 parsley:["Prezzemolo|Parsley|Persil|Perejil|Petersilie"],
 bakingPowder:["Lievito per torte salate|Baking powder|Levure chimique|Levadura química|Backpulver"],
 panko:["Pangrattato|Breadcrumbs|Chapelure|Pan rallado|Paniermehl","gluten"],
 pork:["Fettine di vitello|Veal cutlets|Escalopes de veau|Filetes de ternera|Kalbsschnitzel"],
 porkbelly:["Pancetta di maiale|Pork belly|Poitrine de porc|Panceta de cerdo|Schweinebauch"],
 cabbage:["Cavolo cappuccio|Cabbage|Chou blanc|Repollo|Weißkohl"],
 okosauce:["Salsa okonomiyaki|Okonomiyaki sauce|Sauce okonomiyaki|Salsa okonomiyaki|Okonomiyaki-Sauce","soy","gluten"],
 mayo:["Maionese|Mayonnaise|Mayonnaise|Mayonesa|Mayonnaise","eggs","mustard"],
 bonito:["Fiocchi di bonito|Bonito flakes|Flocons de bonite|Copos de bonito|Bonitoflocken","fish"],
 soySauce:["Salsa di soia|Soy sauce|Sauce soja|Salsa de soja|Sojasauce","soy","gluten"],
 sesameoil:["Olio di sesamo|Sesame oil|Huile de sésame|Aceite de sésamo|Sesamöl","sesame"],
 vegetables:["Verdure miste|Mixed vegetables|Légumes variés|Verduras variadas|Gemischtes Gemüse"],
 cookedRice:["Riso cotto|Cooked rice|Riz cuit|Arroz cocido|Gekochter Reis"],
 lemonWedge:["Limone|Lemon|Citron|Limón|Zitrone"]
};
function rbRecipe(minutes, difficulty, ingredients, steps, rest = "", base = 2) {
  return {minutes,difficulty,ingredients,steps,rest,base};
}
// Each step has five independently authored language versions.
const rbRecipes = {
"Pizza Margherita": rbRecipe(35,"medium",[["flour",300,"g"],["water",195,"ml"],["yeast",2,"g"],["salt",8,"g"],["passata",160,"g"],["mozzarella",160,"g"],["basil",null],["oil",15,"ml"]],[
"Sciogli il lievito nell’acqua, unisci farina e sale e impasta fino a ottenere una pasta liscia.|Dissolve yeast in water, add flour and salt, and knead until smooth.|Dissolvez la levure dans l’eau, ajoutez farine et sel, puis pétrissez jusqu’à obtenir une pâte lisse.|Disuelve la levadura en agua, añade harina y sal y amasa hasta que quede lisa.|Hefe im Wasser auflösen, Mehl und Salz hinzufügen und glatt kneten.",
"Copri, lascia lievitare fino al raddoppio e dividi in due panetti.|Cover, let rise until doubled, then divide into two balls.|Couvrez, laissez doubler de volume et divisez en deux pâtons.|Tapa, deja levar hasta que doble y divide en dos bolas.|Abdecken, bis zur doppelten Größe gehen lassen und in zwei Teiglinge teilen.",
"Stendi i panetti, distribuisci pomodoro, mozzarella ben scolata e olio.|Stretch the dough, top with tomato, well-drained mozzarella and oil.|Étirez les pâtons et garnissez de tomate, mozzarella égouttée et huile.|Estira las masas y reparte tomate, mozzarella bien escurrida y aceite.|Teiglinge ausziehen, mit Tomate, abgetropftem Mozzarella und Öl belegen.",
"Cuoci in forno già caldo alla massima temperatura consentita, finché il cornicione è dorato e il fondo cotto; aggiungi il basilico.|Bake in a preheated oven at its highest safe setting until the crust is golden and the base cooked; add basil.|Cuisez dans un four préchauffé à sa température maximale autorisée jusqu’à ce que les bords soient dorés et le fond cuit ; ajoutez le basilic.|Hornea en un horno precalentado a su máxima temperatura segura hasta dorar los bordes y cocer la base; añade albahaca.|Im vorgeheizten Ofen auf höchster zulässiger Stufe backen, bis Rand goldbraun und Boden gar sind; Basilikum hinzufügen."
],"3–5 h"),
"Pasta alla carbonara": rbRecipe(25,"medium",[["spaghetti",200,"g"],["guanciale",100,"g"],["pecorino",60,"g"],["yolk",4,"piece"],["pepper",null],["salt",null]],[
"Taglia il guanciale a listarelle e rosolalo lentamente in padella senza olio.|Slice guanciale into strips and slowly brown it in a dry pan.|Coupez le guanciale en lanières et faites-le dorer doucement sans huile.|Corta el guanciale en tiras y dóralo lentamente sin aceite.|Guanciale in Streifen schneiden und langsam ohne Öl braten.",
"Mescola i tuorli pastorizzati con il pecorino grattugiato e il pepe.|Mix pasteurized yolks with grated pecorino and pepper.|Mélangez les jaunes pasteurisés avec le pecorino râpé et le poivre.|Mezcla las yemas pasteurizadas con pecorino rallado y pimienta.|Pasteurisiertes Eigelb mit geriebenem Pecorino und Pfeffer verrühren.",
"Cuoci la pasta al dente e conserva un po’ di acqua di cottura.|Cook pasta al dente and reserve some cooking water.|Cuisez les pâtes al dente et réservez un peu d’eau de cuisson.|Cuece la pasta al dente y reserva agua de cocción.|Pasta al dente kochen und etwas Kochwasser aufheben.",
"Unisci pasta e guanciale, poi fuori dal fuoco incorpora la crema con poca acqua di cottura. Servi subito.|Toss pasta with guanciale; off the heat, stir in the egg mixture with a splash of cooking water. Serve immediately.|Mélangez pâtes et guanciale ; hors du feu ajoutez la crème avec un peu d’eau de cuisson. Servez aussitôt.|Mezcla la pasta con guanciale; fuera del fuego incorpora la crema con un poco de agua. Sirve enseguida.|Pasta mit Guanciale mischen, dann abseits der Hitze die Creme mit etwas Kochwasser einrühren. Sofort servieren."
]),
"Tiramisù": rbRecipe(25,"easy",[["mascarpone",250,"g"],["cream",150,"ml"],["sugar",40,"g"],["ladyfingers",120,"g"],["coffee",150,"ml"],["cocoa",8,"g"]],[
"Per questa variante senza uova crude nella crema, monta la panna fredda con lo zucchero e incorporala al mascarpone.|For this version without raw eggs in the cream, whip cold cream with sugar and fold into mascarpone.|Pour cette version sans œufs crus dans la crème, fouettez la crème froide avec le sucre et incorporez au mascarpone.|Para esta versión sin huevo crudo en la crema, monta la nata fría con azúcar e incorpórala al mascarpone.|Für diese Variante ohne rohe Eier in der Creme kalte Sahne mit Zucker schlagen und unter Mascarpone heben.",
"Bagna velocemente i savoiardi nel caffè freddo e disponili in una pirofila.|Quickly dip ladyfingers in cooled coffee and arrange them in a dish.|Trempez rapidement les biscuits dans le café refroidi et disposez-les dans un plat.|Moja rápidamente los bizcochos en café frío y colócalos en una fuente.|Löffelbiskuits kurz in kalten Kaffee tauchen und in eine Form legen.",
"Alterna strati di savoiardi e crema, copri e lascia raffreddare in frigorifero. Spolvera con cacao prima di servire.|Alternate layers of biscuits and cream, cover and chill in the fridge. Dust with cocoa before serving.|Alternez biscuits et crème, couvrez puis réfrigérez. Saupoudrez de cacao avant de servir.|Alterna capas de bizcocho y crema, tapa y refrigera. Espolvorea cacao antes de servir.|Biskuits und Creme abwechselnd schichten, abdecken und kalt stellen. Vor dem Servieren mit Kakao bestäuben."
],"4 h"),
"Risotto alla milanese": rbRecipe(30,"medium",[["rice",180,"g"],["stock",650,"ml"],["onion",40,"g"],["butter",40,"g"],["parm",45,"g"],["saffron",0.15,"g"],["salt",null]],[
"Scalda il brodo. Fai appassire la cipolla tritata in metà del burro.|Heat the stock. Soften chopped onion in half the butter.|Chauffez le bouillon et faites fondre l’oignon haché dans la moitié du beurre.|Calienta el caldo y pocha la cebolla picada en la mitad de la mantequilla.|Brühe erhitzen, gehackte Zwiebel in der Hälfte der Butter anschwitzen.",
"Tosta il riso, poi aggiungi il brodo caldo poco alla volta mescolando.|Toast the rice, then gradually add hot stock while stirring.|Nacrez le riz, puis ajoutez le bouillon chaud progressivement en remuant.|Tuesta el arroz y añade el caldo caliente poco a poco removiendo.|Reis anrösten und heiße Brühe nach und nach unter Rühren zugeben.",
"Sciogli lo zafferano in poco brodo e uniscilo verso fine cottura. Fuori dal fuoco manteca con burro e parmigiano.|Dissolve saffron in a little stock and add near the end. Off the heat, stir in remaining butter and Parmesan.|Délayez le safran dans un peu de bouillon et ajoutez en fin de cuisson. Hors du feu, liez au beurre et parmesan.|Disuelve el azafrán en un poco de caldo y añádelo al final. Fuera del fuego incorpora mantequilla y parmesano.|Safran in etwas Brühe lösen und gegen Ende dazugeben. Abseits der Hitze übrige Butter und Parmesan einrühren."
]),
"Pesto alla genovese": rbRecipe(15,"easy",[["basil",50,"g"],["pine",20,"g"],["garlic",1,"piece"],["parm",40,"g"],["pecorino",20,"g"],["oil",70,"ml"],["salt",null]],[
"Lava e asciuga bene il basilico. Pesta aglio, pinoli e sale nel mortaio.|Wash and dry basil well. Crush garlic, pine nuts and salt in a mortar.|Lavez et séchez le basilic. Pilez ail, pignons et sel au mortier.|Lava y seca bien la albahaca. Machaca ajo, piñones y sal en el mortero.|Basilikum waschen und gut trocknen. Knoblauch, Pinienkerne und Salz im Mörser zerstoßen.",
"Aggiungi il basilico poco alla volta e lavora fino a ottenere una pasta verde.|Add basil little by little and crush to a green paste.|Ajoutez le basilic progressivement et pilez jusqu’à obtenir une pâte verte.|Añade la albahaca poco a poco y machaca hasta formar una pasta verde.|Basilikum nach und nach zugeben und zu einer grünen Paste zerreiben.",
"Incorpora i formaggi grattugiati e l’olio. Usa a freddo per condire la pasta, senza cuocere il pesto.|Stir in grated cheeses and oil. Toss with pasta without cooking the pesto.|Incorporez les fromages râpés et l’huile. Mélangez aux pâtes sans cuire le pesto.|Incorpora los quesos rallados y el aceite. Mezcla con la pasta sin cocinar el pesto.|Geriebene Käse und Öl einarbeiten. Mit Pasta mischen, ohne das Pesto zu kochen."
]),
"Gnocchi di patate": rbRecipe(50,"medium",[["potato",500,"g"],["flour",150,"g"],["yolk",1,"piece"],["salt",null]],[
"Lessa le patate intere finché sono tenere, sbucciale e schiacciale ancora calde.|Boil whole potatoes until tender, peel and mash while warm.|Faites cuire les pommes de terre entières, épluchez et écrasez-les encore chaudes.|Cuece las patatas enteras hasta que estén tiernas, pela y aplasta en caliente.|Kartoffeln im Ganzen weich kochen, schälen und warm zerdrücken.",
"Unisci farina, tuorlo e sale. Lavora rapidamente, senza aggiungere più farina del necessario.|Add flour, yolk and salt. Work briefly, adding only as much flour as needed.|Ajoutez farine, jaune et sel. Travaillez brièvement, sans excès de farine.|Añade harina, yema y sal. Amasa brevemente sin añadir harina de más.|Mehl, Eigelb und Salz zugeben. Kurz verarbeiten und nicht zu viel Mehl verwenden.",
"Forma cilindri, taglia a pezzetti e lessa in acqua salata finché salgono in superficie. Condisci a piacere.|Roll into ropes, cut into pieces and boil in salted water until they float. Dress as desired.|Formez des boudins, coupez en morceaux et cuisez dans l’eau salée jusqu’à ce qu’ils remontent. Assaisonnez.|Forma cordones, corta y cuece en agua salada hasta que floten. Sirve con tu salsa favorita.|Rollen formen, Stücke schneiden und in Salzwasser kochen, bis sie oben schwimmen. Nach Wunsch servieren."
]),
"Panna cotta": rbRecipe(15,"easy",[["cream",300,"ml"],["sugar",35,"g"],["gelatin",4,"g"],["vanilla",3,"ml"]],[
"Ammolla la gelatina in acqua fredda secondo le istruzioni della confezione.|Soak gelatin in cold water according to package instructions.|Faites tremper la gélatine dans l’eau froide selon les indications du paquet.|Hidrata la gelatina en agua fría según las instrucciones del envase.|Gelatine nach Packungsanweisung in kaltem Wasser einweichen.",
"Scalda panna, zucchero e vaniglia senza far bollire. Togli dal fuoco e sciogli la gelatina strizzata.|Heat cream, sugar and vanilla without boiling. Remove from heat and dissolve squeezed-out gelatin.|Chauffez crème, sucre et vanille sans bouillir. Hors du feu, faites dissoudre la gélatine essorée.|Calienta nata, azúcar y vainilla sin hervir. Retira del fuego y disuelve la gelatina escurrida.|Sahne, Zucker und Vanille erhitzen, nicht kochen. Vom Herd nehmen und ausgedrückte Gelatine auflösen.",
"Versa negli stampi e lascia rassodare in frigorifero. Servi fredda.|Pour into molds and refrigerate until set. Serve chilled.|Versez dans des moules et laissez prendre au réfrigérateur. Servez frais.|Vierte en moldes y refrigera hasta que cuaje. Sirve fría.|In Förmchen gießen und im Kühlschrank fest werden lassen. Kalt servieren."
],"4 h"),
"Ratatouille": rbRecipe(50,"easy",[["eggplant",200,"g"],["zucchini",200,"g"],["bellpepper",160,"g"],["tomato",300,"g"],["onion",100,"g"],["garlic",2,"piece"],["oil",30,"ml"],["thyme",null],["salt",null],["pepper",null]],[
"Taglia melanzane, zucchine e peperoni in pezzi regolari e rosolali separatamente in poco olio.|Cut eggplant, zucchini and peppers evenly and sauté separately in a little oil.|Coupez aubergines, courgettes et poivrons régulièrement et faites-les revenir séparément.|Corta berenjena, calabacín y pimientos en trozos regulares y saltéalos por separado.|Aubergine, Zucchini und Paprika gleichmäßig schneiden und getrennt in etwas Öl anbraten.",
"Fai appassire cipolla e aglio, aggiungi pomodori e timo e cuoci finché si forma una salsa.|Soften onion and garlic, add tomatoes and thyme and simmer to a sauce.|Faites fondre oignon et ail, ajoutez tomates et thym et cuisez jusqu’à obtenir une sauce.|Pocha cebolla y ajo, añade tomates y tomillo y cocina hasta formar una salsa.|Zwiebel und Knoblauch anschwitzen, Tomaten und Thymian zugeben und zu einer Sauce köcheln.",
"Unisci le verdure e cuoci dolcemente finché sono tenere ma ancora riconoscibili. Regola sale e pepe.|Combine vegetables and simmer until tender but still holding their shape. Season.|Réunissez les légumes et laissez mijoter jusqu’à ce qu’ils soient tendres mais se tiennent. Assaisonnez.|Junta las verduras y cocina suavemente hasta que estén tiernas pero enteras. Sazona.|Gemüse zusammengeben und sanft garen, bis es weich ist, aber seine Form behält. Würzen."
]),
"Crêpes": rbRecipe(25,"easy",[["flour",125,"g"],["milk",250,"ml"],["egg",2,"piece"],["butter",20,"g"],["salt",null]],[
"Sbatti uova e latte, incorpora la farina e un pizzico di sale senza lasciare grumi.|Whisk eggs and milk, then add flour and a pinch of salt until smooth.|Fouettez œufs et lait, incorporez farine et sel sans grumeaux.|Bate huevos y leche, incorpora harina y una pizca de sal sin grumos.|Eier und Milch verquirlen, Mehl und eine Prise Salz klümpchenfrei einrühren.",
"Aggiungi il burro fuso e lascia riposare la pastella.|Add melted butter and let the batter rest.|Ajoutez le beurre fondu et laissez reposer la pâte.|Añade mantequilla derretida y deja reposar la masa.|Geschmolzene Butter zugeben und Teig ruhen lassen.",
"Versa uno strato sottile in una padella calda leggermente unta. Cuoci da entrambi i lati e farcisci a piacere.|Pour a thin layer into a hot, lightly greased pan. Cook both sides and fill as desired.|Versez une fine couche dans une poêle chaude légèrement graissée. Cuisez des deux côtés et garnissez.|Vierte una capa fina en una sartén caliente ligeramente engrasada. Cocina por ambos lados y rellena.|Eine dünne Schicht in eine heiße, leicht gefettete Pfanne geben. Beidseitig backen und nach Wunsch füllen."
],"20 min"),
"Gazpacho": rbRecipe(15,"easy",[["tomato",500,"g"],["cucumber",100,"g"],["bellpepper",70,"g"],["garlic",1,"piece"],["bread",35,"g"],["oil",25,"ml"],["vinegar",12,"ml"],["salt",null]],[
"Lava le verdure, tagliale e ammolla il pane in poca acqua.|Wash and chop the vegetables and soak the bread in a little water.|Lavez et coupez les légumes, faites tremper le pain dans un peu d’eau.|Lava y corta las verduras y remoja el pan en un poco de agua.|Gemüse waschen und schneiden, Brot in etwas Wasser einweichen.",
"Frulla pomodori, cetriolo, peperone, aglio e pane con olio, aceto e sale.|Blend tomatoes, cucumber, pepper, garlic and bread with oil, vinegar and salt.|Mixez tomates, concombre, poivron, ail et pain avec huile, vinaigre et sel.|Tritura tomate, pepino, pimiento, ajo y pan con aceite, vinagre y sal.|Tomaten, Gurke, Paprika, Knoblauch und Brot mit Öl, Essig und Salz pürieren.",
"Aggiungi acqua fredda se necessario, filtra se preferisci e lascia raffreddare in frigorifero.|Add cold water if needed, strain if desired and chill in the fridge.|Ajoutez de l’eau froide si nécessaire, filtrez si souhaité et réfrigérez.|Añade agua fría si hace falta, cuela si quieres y refrigera.|Bei Bedarf kaltes Wasser zugeben, nach Wunsch passieren und kalt stellen."
],"1 h"),
"Tortilla española": rbRecipe(40,"medium",[["potato",400,"g"],["egg",4,"piece"],["onion",100,"g"],["oil",100,"ml"],["salt",null]],[
"Affetta patate e cipolla, poi cuocile dolcemente nell’olio fino a renderle morbide, senza bruciarle.|Slice potatoes and onion, then cook gently in oil until soft but not burned.|Émincez pommes de terre et oignon puis faites-les cuire doucement dans l’huile jusqu’à tendreté.|Corta patatas y cebolla y cocínalas suavemente en aceite hasta que estén tiernas.|Kartoffeln und Zwiebel in Scheiben schneiden und sanft in Öl weich garen.",
"Scola l’olio in eccesso. Sbatti le uova, sala e unisci alle patate.|Drain excess oil. Beat eggs, season and mix with potatoes.|Égouttez l’excès d’huile. Battez les œufs, salez et mélangez aux pommes de terre.|Escurre el exceso de aceite. Bate los huevos, sala y mezcla con las patatas.|Überschüssiges Öl abgießen. Eier verquirlen, salzen und mit Kartoffeln mischen.",
"Cuoci in padella a fuoco medio-basso. Gira con un piatto e cuoci l’altro lato finché l’uovo è rappreso.|Cook over medium-low heat. Flip using a plate and cook the other side until egg is set.|Cuisez à feu moyen-doux. Retournez à l’aide d’une assiette et cuisez l’autre côté jusqu’à prise des œufs.|Cocina a fuego medio-bajo. Da la vuelta con un plato y cocina el otro lado hasta que el huevo cuaje.|Bei mittlerer bis niedriger Hitze braten. Mit einem Teller wenden und die andere Seite garen, bis das Ei gestockt ist."
]),
"Guacamole": rbRecipe(10,"easy",[["avocado",2,"piece"],["onion",35,"g"],["lime",20,"ml"],["cilantro",10,"g"],["chili",null],["salt",null],["tomato",80,"g"]],[
"Schiaccia la polpa dell’avocado con il succo di lime e il sale.|Mash avocado flesh with lime juice and salt.|Écrasez la chair d’avocat avec le jus de citron vert et le sel.|Machaca la pulpa de aguacate con zumo de lima y sal.|Avocadofruchtfleisch mit Limettensaft und Salz zerdrücken.",
"Trita cipolla, pomodoro, coriandolo e peperoncino e incorporali senza rendere la crema troppo liscia.|Chop onion, tomato, coriander and chili; fold in, keeping some texture.|Hachez oignon, tomate, coriandre et piment et incorporez en gardant de la texture.|Pica cebolla, tomate, cilantro y chile e incorpora sin triturar demasiado.|Zwiebel, Tomate, Koriander und Chili hacken und unterheben; etwas Struktur erhalten.",
"Assaggia, regola sale e lime e servi subito.|Taste, adjust salt and lime, and serve immediately.|Goûtez, ajustez sel et citron vert et servez aussitôt.|Prueba, ajusta sal y lima y sirve enseguida.|Abschmecken, Salz und Limette anpassen und sofort servieren."
]),
"Hummus": rbRecipe(10,"easy",[["chickpeas",250,"g"],["tahini",60,"g"],["lemon",30,"ml"],["garlic",1,"piece"],["oil",15,"ml"],["water",30,"ml"],["salt",null],["cumin",null]],[
"Frulla i ceci scolati con tahina, limone, aglio e sale.|Blend drained chickpeas with tahini, lemon, garlic and salt.|Mixez les pois chiches égouttés avec tahini, citron, ail et sel.|Tritura los garbanzos escurridos con tahini, limón, ajo y sal.|Abgetropfte Kichererbsen mit Tahini, Zitrone, Knoblauch und Salz pürieren.",
"Aggiungi acqua poco alla volta fino alla consistenza desiderata.|Add water little by little until the desired texture is reached.|Ajoutez de l’eau progressivement jusqu’à la texture souhaitée.|Añade agua poco a poco hasta obtener la textura deseada.|Wasser nach und nach bis zur gewünschten Konsistenz zugeben.",
"Servi con olio e un pizzico di cumino.|Finish with olive oil and a pinch of cumin.|Servez avec de l’huile d’olive et une pincée de cumin.|Sirve con aceite y una pizca de comino.|Mit Olivenöl und einer Prise Kreuzkümmel servieren."
]),
"Pad Thai": rbRecipe(30,"medium",[["riceNoodles",160,"g"],["prawns",150,"g"],["tofu",100,"g"],["egg",2,"piece"],["fishSauce",25,"ml"],["tamarind",20,"g"],["sugar",20,"g"],["sprouts",80,"g"],["peanuts",30,"g"],["spring",30,"g"],["neutral",25,"ml"],["lime",20,"ml"]],[
"Ammolla i noodles secondo la confezione. Mescola tamarindo, salsa di pesce e zucchero.|Soak noodles according to the package. Mix tamarind, fish sauce and sugar.|Trempez les nouilles selon le paquet. Mélangez tamarin, sauce de poisson et sucre.|Remoja los fideos según el envase. Mezcla tamarindo, salsa de pescado y azúcar.|Reisnudeln nach Packungsanweisung einweichen. Tamarinde, Fischsauce und Zucker mischen.",
"Salta in un wok tofu e gamberi fino a cottura dei gamberi. Sposta di lato e cuoci le uova strapazzandole.|Stir-fry tofu and prawns until prawns are cooked through. Push aside and scramble the eggs.|Faites sauter tofu et crevettes jusqu’à cuisson complète. Décalez-les et brouillez les œufs.|Saltea tofu y gambas hasta que estas estén cocidas. Aparta a un lado y revuelve los huevos.|Tofu und Garnelen im Wok braten, bis die Garnelen durchgegart sind. Zur Seite schieben und Eier stockend rühren.",
"Aggiungi noodles, salsa, germogli e cipollotti; salta fino a cottura. Servi con arachidi e lime.|Add noodles, sauce, sprouts and spring onions; stir-fry until cooked. Serve with peanuts and lime.|Ajoutez nouilles, sauce, germes et oignons nouveaux ; faites sauter jusqu’à cuisson. Servez avec cacahuètes et citron vert.|Añade fideos, salsa, brotes y cebolletas; saltea hasta que estén cocidos. Sirve con cacahuetes y lima.|Nudeln, Sauce, Sprossen und Frühlingszwiebeln hinzugeben und gar braten. Mit Erdnüssen und Limette servieren."
]),
"Butter chicken": rbRecipe(45,"medium",[["chicken",350,"g"],["yogurt",90,"g"],["ginger",12,"g"],["garlic",2,"piece"],["garam",8,"g"],["paprika",4,"g"],["passata",250,"g"],["butter",35,"g"],["cream",80,"ml"],["salt",null]],[
"Marina il pollo a bocconcini in yogurt, aglio, zenzero, garam masala, paprika e sale in frigorifero.|Refrigerate bite-sized chicken pieces in a marinade of yogurt, garlic, ginger, garam masala, paprika and salt.|Faites mariner au réfrigérateur le poulet en morceaux dans yaourt, ail, gingembre, garam masala, paprika et sel.|Marina en la nevera el pollo en trozos con yogur, ajo, jengibre, garam masala, pimentón y sal.|Hähnchenstücke in Joghurt, Knoblauch, Ingwer, Garam Masala, Paprika und Salz im Kühlschrank marinieren.",
"Rosola il pollo. In un’altra padella cuoci il pomodoro con il burro e lascia restringere.|Brown the chicken. In another pan simmer tomato with butter until reduced.|Faites dorer le poulet. Dans une autre poêle, faites réduire la tomate avec le beurre.|Dora el pollo. En otra sartén reduce el tomate con mantequilla.|Hähnchen anbraten. In einer zweiten Pfanne Tomate mit Butter einkochen.",
"Unisci pollo e panna, fai sobbollire finché il pollo è completamente cotto e la salsa cremosa. Servi con riso o naan.|Add chicken and cream; simmer until chicken is fully cooked and sauce creamy. Serve with rice or naan.|Ajoutez poulet et crème ; laissez mijoter jusqu’à cuisson complète du poulet et obtenir une sauce crémeuse. Servez avec riz ou naan.|Añade pollo y nata; cocina suavemente hasta que el pollo esté totalmente cocido y la salsa cremosa. Sirve con arroz o naan.|Hähnchen und Sahne zugeben; köcheln lassen, bis das Fleisch vollständig durchgegart und die Sauce cremig ist. Mit Reis oder Naan servieren."
],"30 min"),
"Cacio e pepe": rbRecipe(20,"medium",[["spaghetti",200,"g"],["pecorino",100,"g"],["pepper",5,"g"],["salt",null]],[
"Tosta il pepe macinato grossolanamente in padella e aggiungi poca acqua di cottura.|Toast coarsely ground pepper in a pan and add a little pasta water.|Faites griller le poivre grossièrement moulu et ajoutez un peu d’eau de cuisson.|Tuesta pimienta molida gruesa en una sartén y añade un poco de agua de cocción.|Grob gemahlenen Pfeffer in einer Pfanne anrösten und etwas Pastawasser zugeben.",
"Cuoci gli spaghetti al dente. Mescola pecorino finemente grattugiato con poca acqua di pasta non bollente.|Cook spaghetti al dente. Mix finely grated pecorino with a little cooled pasta water.|Cuisez les spaghettis al dente. Mélangez le pecorino finement râpé avec un peu d’eau de cuisson non bouillante.|Cuece los espaguetis al dente. Mezcla pecorino finamente rallado con un poco de agua de cocción no hirviendo.|Spaghetti al dente kochen. Fein geriebenen Pecorino mit etwas nicht kochendem Pastawasser verrühren.",
"Salta la pasta nel pepe, togli dal fuoco e incorpora la crema di pecorino mescolando. Servi subito.|Toss pasta with pepper, remove from heat and stir in pecorino cream. Serve immediately.|Mélangez les pâtes au poivre, retirez du feu et incorporez la crème de pecorino. Servez aussitôt.|Mezcla la pasta con pimienta, retira del fuego e incorpora la crema. Sirve enseguida.|Pasta mit Pfeffer mischen, vom Herd nehmen und Pecorino-Creme einrühren. Sofort servieren."
]),
"Paella valenciana": rbRecipe(65,"hard",[["bomba",180,"g"],["chickenPieces",250,"g"],["rabbit",150,"g"],["greenBeans",100,"g"],["garrofon",80,"g"],["tomato",100,"g"],["water",650,"ml"],["oil",25,"ml"],["saffron",0.15,"g"],["paprika",3,"g"],["salt",null],["rosemary",null]],[
"Rosola pollo e coniglio in una padella larga con olio; aggiungi fagiolini, garrofón e pomodoro grattugiato.|Brown chicken and rabbit with oil in a wide pan; add green beans, garrofón and grated tomato.|Faites dorer poulet et lapin dans une poêle large avec de l’huile ; ajoutez haricots verts, garrofón et tomate râpée.|Dora pollo y conejo con aceite en una paella; añade judías verdes, garrofón y tomate rallado.|Hähnchen und Kaninchen in einer breiten Pfanne mit Öl anbraten; Bohnen und geriebene Tomate dazugeben.",
"Unisci paprika, acqua e zafferano. Lascia sobbollire fino a ottenere un brodo saporito e carne ben avviata a cottura.|Add paprika, water and saffron. Simmer to build a flavorful broth and partially cook the meat.|Ajoutez paprika, eau et safran. Laissez mijoter pour obtenir un bouillon savoureux et précuire la viande.|Añade pimentón, agua y azafrán. Deja hervir suavemente para obtener un caldo sabroso y adelantar la cocción de la carne.|Paprika, Wasser und Safran zugeben und köcheln lassen, bis eine kräftige Brühe entsteht und das Fleisch vorgegart ist.",
"Distribuisci il riso in modo uniforme, regola il sale e cuoci senza mescolare finché riso e carne sono cotti. Aggiungi rosmarino se desideri e lascia riposare 5 minuti.|Spread rice evenly, season and cook without stirring until rice and meat are fully cooked. Add rosemary if desired and rest 5 minutes.|Répartissez le riz, salez et cuisez sans remuer jusqu’à cuisson complète du riz et de la viande. Ajoutez du romarin si souhaité et laissez reposer 5 minutes.|Reparte el arroz, ajusta sal y cocina sin remover hasta que arroz y carne estén cocidos. Añade romero si quieres y deja reposar 5 minutos.|Reis gleichmäßig verteilen, salzen und ohne Rühren garen, bis Reis und Fleisch durch sind. Nach Wunsch Rosmarin zugeben und 5 Minuten ruhen lassen."
]),
"Shakshuka": rbRecipe(30,"easy",[["egg",4,"piece"],["tomato",400,"g"],["bellpepper",150,"g"],["onion",100,"g"],["garlic",2,"piece"],["oil",20,"ml"],["cumin",3,"g"],["paprika",4,"g"],["salt",null],["parsley",null]],[
"Fai appassire cipolla, aglio e peperone nell’olio. Aggiungi cumino e paprika.|Soften onion, garlic and pepper in oil. Add cumin and paprika.|Faites fondre oignon, ail et poivron dans l’huile. Ajoutez cumin et paprika.|Pocha cebolla, ajo y pimiento en aceite. Añade comino y pimentón.|Zwiebel, Knoblauch und Paprika in Öl anschwitzen. Kreuzkümmel und Paprikapulver zugeben.",
"Unisci i pomodori e lascia restringere fino a una salsa densa.|Add tomatoes and simmer to a thick sauce.|Ajoutez les tomates et laissez réduire en sauce épaisse.|Añade tomate y reduce hasta obtener una salsa espesa.|Tomaten zugeben und zu einer dickeren Sauce einkochen.",
"Scava quattro incavi, rompi le uova nella salsa, copri e cuoci finché le uova sono rapprese. Completa con prezzemolo.|Make four wells, crack the eggs into the sauce, cover and cook until set. Finish with parsley.|Creusez quatre puits, cassez les œufs dans la sauce, couvrez et cuisez jusqu’à ce qu’ils soient pris. Ajoutez le persil.|Haz cuatro huecos, casca los huevos en la salsa, tapa y cocina hasta que cuajen. Termina con perejil.|Vier Mulden formen, Eier in die Sauce schlagen, abdecken und garen, bis sie gestockt sind. Mit Petersilie abschließen."
]),
"Caponata siciliana": rbRecipe(45,"medium",[["eggplant",450,"g"],["celery",80,"g"],["onion",80,"g"],["tomato",180,"g"],["olives",50,"g"],["capers",20,"g"],["vinegar",30,"ml"],["sugar",12,"g"],["oil",60,"ml"],["salt",null]],[
"Taglia le melanzane a cubi e rosolale nell’olio fino a doratura. Metti da parte.|Cube eggplant and fry in oil until golden. Set aside.|Coupez les aubergines en dés, faites-les dorer dans l’huile et réservez.|Corta la berenjena en cubos y dórala en aceite. Reserva.|Auberginen würfeln und in Öl goldbraun braten. Beiseitestellen.",
"Cuoci cipolla e sedano, aggiungi pomodori, olive e capperi e lascia sobbollire.|Cook onion and celery, add tomatoes, olives and capers and simmer.|Faites cuire oignon et céleri, ajoutez tomates, olives et câpres puis laissez mijoter.|Cocina cebolla y apio, añade tomate, aceitunas y alcaparras y deja hervir suavemente.|Zwiebel und Sellerie garen, Tomaten, Oliven und Kapern zugeben und köcheln.",
"Unisci le melanzane, aceto e zucchero. Cuoci qualche minuto e lascia raffreddare prima di servire.|Add eggplant, vinegar and sugar. Cook for a few minutes, then cool before serving.|Ajoutez aubergines, vinaigre et sucre. Cuisez quelques minutes puis laissez refroidir avant de servir.|Incorpora berenjena, vinagre y azúcar. Cocina unos minutos y deja enfriar antes de servir.|Auberginen, Essig und Zucker zugeben. Einige Minuten garen und vor dem Servieren abkühlen lassen."
]),
"Falafel": rbRecipe(35,"medium",[["driedChickpeas",200,"g"],["onion",60,"g"],["garlic",2,"piece"],["parsley",30,"g"],["cilantro",20,"g"],["cumin",5,"g"],["bakingPowder",3,"g"],["salt",null],["neutral",null]],[
"Ammolla i ceci secchi in frigorifero per una notte e scolali bene; non usare ceci già cotti per questa versione.|Soak dried chickpeas in the fridge overnight and drain well; don't use cooked chickpeas for this version.|Faites tremper les pois chiches secs au réfrigérateur toute la nuit et égouttez bien ; n’utilisez pas de pois chiches cuits.|Remoja garbanzos secos en la nevera toda la noche y escurre bien; no uses garbanzos cocidos en esta versión.|Getrocknete Kichererbsen über Nacht im Kühlschrank einweichen und gut abtropfen lassen; keine gekochten Kichererbsen verwenden.",
"Frulla a grana grossa con cipolla, aglio, erbe, cumino, lievito e sale. Forma palline compatte.|Pulse to a coarse mixture with onion, garlic, herbs, cumin, baking powder and salt. Form compact balls.|Mixez grossièrement avec oignon, ail, herbes, cumin, levure et sel. Formez des boulettes compactes.|Tritura grueso con cebolla, ajo, hierbas, comino, levadura y sal. Forma bolas compactas.|Mit Zwiebel, Knoblauch, Kräutern, Kreuzkümmel, Backpulver und Salz grob zerkleinern. Kompakte Bällchen formen.",
"Friggi in olio caldo a piccoli lotti finché dorate e completamente cotte all’interno. Scola e servi.|Fry in hot oil in small batches until golden and cooked through. Drain and serve.|Faites frire en petites quantités dans l’huile chaude jusqu’à ce qu’elles soient dorées et cuites à cœur. Égouttez et servez.|Fríe por tandas pequeñas en aceite caliente hasta dorar y cocer completamente por dentro. Escurre y sirve.|Portionsweise in heißem Öl goldbraun und vollständig durchgaren. Abtropfen lassen und servieren."
],"12 h"),
"Okonomiyaki": rbRecipe(30,"medium",[["cabbage",250,"g"],["flour",100,"g"],["egg",2,"piece"],["water",120,"ml"],["porkbelly",100,"g"],["spring",30,"g"],["neutral",15,"ml"],["okosauce",35,"g"],["mayo",20,"g"],["bonito",5,"g"]],[
"Affetta finemente il cavolo. Mescola farina, uova e acqua, poi aggiungi cavolo e cipollotto.|Finely shred cabbage. Mix flour, eggs and water, then stir in cabbage and spring onion.|Émincez finement le chou. Mélangez farine, œufs et eau puis ajoutez chou et oignon nouveau.|Corta el repollo fino. Mezcla harina, huevos y agua y añade repollo y cebolleta.|Kohl fein schneiden. Mehl, Eier und Wasser mischen, Kohl und Frühlingszwiebel unterrühren.",
"Forma due frittelle spesse in padella unta e disponi la pancetta sopra. Gira e cuoci su entrambi i lati finché pastella e carne sono cotte.|Form two thick pancakes in an oiled pan and lay pork belly on top. Flip and cook both sides until batter and pork are cooked through.|Formez deux crêpes épaisses dans une poêle huilée et posez le porc dessus. Retournez et cuisez jusqu’à cuisson complète de la pâte et du porc.|Forma dos tortitas gruesas en una sartén engrasada y coloca panceta encima. Da la vuelta y cocina hasta que la masa y el cerdo estén hechos.|Zwei dicke Pfannkuchen in geölter Pfanne formen und Schweinebauch darauflegen. Wenden und beidseitig braten, bis Teig und Fleisch gar sind.",
"Completa con salsa okonomiyaki, maionese e fiocchi di bonito.|Top with okonomiyaki sauce, mayonnaise and bonito flakes.|Garnissez de sauce okonomiyaki, mayonnaise et flocons de bonite.|Termina con salsa okonomiyaki, mayonesa y copos de bonito.|Mit Okonomiyaki-Sauce, Mayonnaise und Bonitoflocken servieren."
]),
"Wiener schnitzel": rbRecipe(25,"medium",[["pork",300,"g"],["flour",40,"g"],["egg",2,"piece"],["panko",100,"g"],["neutral",null],["salt",null],["lemonWedge",1,"piece"]],[
"Batti le fettine di vitello tra due fogli fino a renderle sottili e sala.|Pound veal cutlets between two sheets until thin and season.|Aplatissez les escalopes de veau entre deux feuilles et salez.|Golpea los filetes de ternera entre dos láminas hasta dejarlos finos y sala.|Kalbsschnitzel zwischen zwei Folien dünn klopfen und salzen.",
"Passa ogni fettina in farina, uovo sbattuto e pangrattato, senza pressare troppo.|Coat each cutlet in flour, beaten egg and breadcrumbs without pressing too hard.|Passez chaque escalope dans farine, œuf battu et chapelure, sans trop presser.|Pasa cada filete por harina, huevo batido y pan rallado sin presionar demasiado.|Schnitzel nacheinander in Mehl, verquirltem Ei und Paniermehl wenden, nicht festdrücken.",
"Friggi in abbondante olio caldo finché la crosta è dorata e il vitello è cotto. Scola e servi con limone.|Fry in plenty of hot oil until golden and the veal is cooked. Drain and serve with lemon.|Faites frire dans de l’huile chaude jusqu’à croûte dorée et veau cuit. Égouttez et servez avec du citron.|Fríe en abundante aceite caliente hasta dorar y cocinar la ternera. Escurre y sirve con limón.|In reichlich heißem Öl goldbraun braten, bis das Kalbfleisch gar ist. Abtropfen lassen und mit Zitrone servieren."
])
};
