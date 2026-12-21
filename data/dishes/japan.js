"use strict";

// Dati regionali esistenti: valori nutrizionali e date provvisori.
const japanRegionalFoods = [
  {"name": "Okonomiyaki di Osaka", "emoji": "🍽️", "origin": "Giappone", "region": "Osaka", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Takoyaki", "emoji": "🍽️", "origin": "Giappone", "region": "Osaka", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Kitsune udon", "emoji": "🍽️", "origin": "Giappone", "region": "Osaka", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Monjayaki", "emoji": "🍽️", "origin": "Giappone", "region": "Tokyo", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Fukagawa meshi", "emoji": "🍽️", "origin": "Giappone", "region": "Tokyo", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Edomae sushi", "emoji": "🍽️", "origin": "Giappone", "region": "Tokyo", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Miso katsu", "emoji": "🍽️", "origin": "Giappone", "region": "Aichi", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Hitsumabushi", "emoji": "🍽️", "origin": "Giappone", "region": "Aichi", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Tebasaki", "emoji": "🍽️", "origin": "Giappone", "region": "Aichi", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Hakata ramen", "emoji": "🍽️", "origin": "Giappone", "region": "Fukuoka", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Motsunabe", "emoji": "🍽️", "origin": "Giappone", "region": "Fukuoka", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Mentaiko", "emoji": "🍽️", "origin": "Giappone", "region": "Fukuoka", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Hiroshima okonomiyaki", "emoji": "🍽️", "origin": "Giappone", "region": "Hiroshima", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Anago meshi", "emoji": "🍽️", "origin": "Giappone", "region": "Hiroshima", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Kaki no dotenabe", "emoji": "🍽️", "origin": "Giappone", "region": "Hiroshima", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Jingisukan", "emoji": "🍽️", "origin": "Giappone", "region": "Hokkaido", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Soup curry", "emoji": "🍽️", "origin": "Giappone", "region": "Hokkaido", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Ishikari nabe", "emoji": "🍽️", "origin": "Giappone", "region": "Hokkaido", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Goya champuru", "emoji": "🍽️", "origin": "Giappone", "region": "Okinawa", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Okinawa soba", "emoji": "🍽️", "origin": "Giappone", "region": "Okinawa", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Rafute", "emoji": "🍽️", "origin": "Giappone", "region": "Okinawa", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Yudofu", "emoji": "🍽️", "origin": "Giappone", "region": "Kyoto", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Nishin soba", "emoji": "🍽️", "origin": "Giappone", "region": "Kyoto", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Kyo-tsukemono", "emoji": "🍽️", "origin": "Giappone", "region": "Kyoto", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Sanuki udon", "emoji": "🍽️", "origin": "Giappone", "region": "Kagawa", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Katsuo no tataki", "emoji": "🍽️", "origin": "Giappone", "region": "Kochi", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Hoto noodles", "emoji": "🍽️", "origin": "Giappone", "region": "Yamanashi", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true},
  {"name": "Sasa dango", "emoji": "🍽️", "origin": "Giappone", "region": "Niigata", "year": 1900, "cal": 200, "protein": 8, "fat": 9, "carbs": 22, "provisional": true, "placeholderNutrition": true, "placeholderYear": true}
];
