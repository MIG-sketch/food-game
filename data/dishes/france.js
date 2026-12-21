"use strict";

// Dati regionali esistenti: valori nutrizionali e date provvisori.
const franceRegionalFoods = [
  {"name": "Bouillabaisse", "emoji": "🍽️", "origin": "Francia", "region": "Provence-Alpes-Côte d’Azur", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Socca", "emoji": "🍽️", "origin": "Francia", "region": "Provence-Alpes-Côte d’Azur", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Salade niçoise", "emoji": "🍽️", "origin": "Francia", "region": "Provence-Alpes-Côte d’Azur", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Quiche lorraine", "emoji": "🍽️", "origin": "Francia", "region": "Grand Est", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Choucroute garnie", "emoji": "🍽️", "origin": "Francia", "region": "Grand Est", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Flammekueche", "emoji": "🍽️", "origin": "Francia", "region": "Grand Est", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Tarte flambée", "emoji": "🍽️", "origin": "Francia", "region": "Grand Est", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Galette bretonne", "emoji": "🍽️", "origin": "Francia", "region": "Bretagne", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Kouign-amann", "emoji": "🍽️", "origin": "Francia", "region": "Bretagne", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Far breton", "emoji": "🍽️", "origin": "Francia", "region": "Bretagne", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Cassoulet", "emoji": "🍽️", "origin": "Francia", "region": "Occitanie", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Aligot", "emoji": "🍽️", "origin": "Francia", "region": "Occitanie", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Canelé", "emoji": "🍽️", "origin": "Francia", "region": "Nouvelle-Aquitaine", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Piperade", "emoji": "🍽️", "origin": "Francia", "region": "Nouvelle-Aquitaine", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Tartiflette", "emoji": "🍽️", "origin": "Francia", "region": "Auvergne-Rhône-Alpes", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Gratin dauphinois", "emoji": "🍽️", "origin": "Francia", "region": "Auvergne-Rhône-Alpes", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Bœuf bourguignon", "emoji": "🍽️", "origin": "Francia", "region": "Bourgogne-Franche-Comté", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Gougères", "emoji": "🍽️", "origin": "Francia", "region": "Bourgogne-Franche-Comté", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Tarte Tatin", "emoji": "🍽️", "origin": "Francia", "region": "Centre-Val de Loire", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Rillettes du Mans", "emoji": "🍽️", "origin": "Francia", "region": "Pays de la Loire", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Welsh rarebit du Nord", "emoji": "🍽️", "origin": "Francia", "region": "Hauts-de-France", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Ficelle picarde", "emoji": "🍽️", "origin": "Francia", "region": "Hauts-de-France", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Brioche vendéenne", "emoji": "🍽️", "origin": "Francia", "region": "Pays de la Loire", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Fiadone", "emoji": "🍽️", "origin": "Francia", "region": "Corse", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true}
];
