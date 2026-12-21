"use strict";

/* ===================================================
   PHOTOS
   =================================================== */

const photoCache = {};
let photoRequest = 0;

async function showDishPhoto(food) {
  const request = ++photoRequest;
  const img = $("dishPhoto");

  img.style.display = "none";
  img.removeAttribute("src");

  $("food").style.display = "block";
  show("photoCredit", false);

  try {
    let url = photoCache[food.name];

    if (!url) {
      const endpoint =
        "https://en.wikipedia.org/w/api.php" +
        "?action=query&format=json&origin=*" +
        "&prop=pageimages&piprop=thumbnail" +
        "&pithumbsize=900&redirects=1&titles=" +
        encodeURIComponent(food.name);

      const response = await fetch(endpoint);

      if (!response.ok) throw Error("Wikipedia unavailable");

      const data = await response.json();
      const page = Object.values(data.query?.pages || {})[0];

      url = page?.thumbnail?.source;

      if (!url) throw Error("No image");

      photoCache[food.name] = url;
    }

    await new Promise((resolve, reject) => {
      const probe = new Image();
      probe.onload = resolve;
      probe.onerror = reject;
      probe.src = url;
    });

    if (request !== photoRequest) return;

    img.src = url;
    img.alt = food.name;
    img.style.display = "block";

    $("food").style.display = "none";
    setText("photoCredit", t("photo"));
    show("photoCredit", true);

  } catch (error) {
    if (request !== photoRequest) return;
    $("food").style.display = "block";
  }
}
