# DISHUP Road to 1,000 — batch 003

550 distinct recipe entries, 61 associated national cuisines. 280 original dishes and 270 recipe-only additions. This batch adds 90, including 63 to bring each previously represented cuisine to at least five and 27 to introduce nine new cuisines (three each). The count refers to the local tested version, not a confirmed GitHub Pages deployment.

## Scope and future integration

- Recipes are original home-style editorial drafts in Italian, English, French, Spanish and German. Cooking times, ingredient quantities and methods are proposed rather than kitchen-tested; allergen information is indicative and needs review.
- Cuisine association is NOT a verified claim of invention or exclusive ownership. Related dishes can belong to several culinary traditions.
- New rows have no invented region, invention year, calories, fat, protein or carbohydrates. Until verified they remain excluded from game selection; images use the existing placeholder.
- Final unified catalog should use stable dish IDs, distinguish culinary association from historical origin, track sources and verification status at field level, and store the nutrition basis (per 100 g of edible prepared dish), photo attribution/license, translations, and recipe in one record. Game and recipe book should read the same catalog; do not duplicate data.
- If an origin or invention century is disputed or not documentable, retain unknown/uncertain and do not score a definitive answer for that field. Use measured cooked yield or a reputable matching nutrition dataset to derive estimates, label estimates, and cite the source.
- Do not use a photo unless the source identifies the correct dish and the license permits redistribution.

## References consulted in selecting dishes and safety checks

These are representative references, not an exhaustive audit, and do not certify every recipe or historical attribution.

- Irish culinary associations: https://www.askaboutireland.ie/learning-zone/primary-students/3rd-%2B-4th-class/geography/food-and-farming/food-in-ireland/
- Romania: https://www.euraxess.gov.ro/romania/information-assistance/daily-life/romanian-cuisine
- Czechia: https://www.visitczechia.com/en-us/things-to-do/places/gastronomic-tourism/czech-cuisine-and-regional-products/g-czech-winter-cuisine
- Cambodia: https://www.intrepidtravel.com/be/cambodia/things-to-eat-cambodia
- Laos: https://www.tourismlaos.org/welcome/food-flavours/
- Cameroon: https://tourismeouestcameroun.com/specialites-culinaires/ and https://www.fao.org/fileadmin/user_upload/inpho/docs/Post_Harvest_Compendium_-_Cowpeas.pdf (koki)
- Côte d’Ivoire: https://www.cotedivoiretourisme.ci/knowledges/01ktsxr6q137swz9v0kkvjfqzz/gastronomie
- Cuba: https://www.whats4eats.com/caribbean/cuba-cuisine
- Bolivia: https://jornadamonetaria.bcb.gob.bo/sites/default/files/images/brochure_JM_1.PDF
- Ukraine: https://kyivcity.travel/news/culture/musttry-dishes-in-kyiv and https://artsandculture.google.com/story/SQWhTGxuJSMFOQ
- Chile: https://www.chileparaninos.gob.cl/639/articles-647040_archivo_01.pdf
- Cooking temperatures: https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures

## Installation

Merge the recipes folder into the repository root, replacing the included index.html and recipes.js and adding the new batch file. Previous batch files are included unchanged for a cumulative update. Keep all other folders and files already on GitHub (including images and existing game data).
