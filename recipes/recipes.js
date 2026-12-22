"use strict";
(function () {
  const regions = {Italia:"IT",Giappone:"JP",Cina:"CN","Corea del Sud":"KR",Thailandia:"TH",Vietnam:"VN",Indonesia:"ID",Filippine:"PH","Regno Unito":"GB",India:"IN",Pakistan:"PK",Nepal:"NP","Sri Lanka":"LK",Bangladesh:"BD",Libano:"LB",Egitto:"EG",Tunisia:"TN",Marocco:"MA",Turchia:"TR",Iran:"IR",Etiopia:"ET",Nigeria:"NG",Ghana:"GH",Senegal:"SN",Sudafrica:"ZA",Messico:"MX","El Salvador":"SV","Perù":"PE",Brasile:"BR",Argentina:"AR",Colombia:"CO",Venezuela:"VE",Spagna:"ES",Francia:"FR",Grecia:"GR","Stati Uniti":"US",Canada:"CA",Austria:"AT",Germania:"DE",Polonia:"PL",Ungheria:"HU",Giamaica:"JM",Australia:"AU"};
  const descriptions = {
    it:[worldDescriptionsIt,nationalDescriptionsIt], en:[worldDescriptionsEn,nationalDescriptionsEn],
    fr:[worldDescriptionsFr,nationalDescriptionsFr], es:[worldDescriptionsEs,nationalDescriptionsEs],
    de:[worldDescriptionsDe,nationalDescriptionsDe]
  };
  const clean = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
  const slug = s => clean(s).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const flag = name => regions[name] ? [...regions[name]].map(c => String.fromCodePoint(c.charCodeAt(0)+127397)).join("") : "🌍";
  const dedup = new Map();
  for (const food of foods) {
    const key = clean(food.origin)+"::"+clean(food.name);
    if (!dedup.has(key)) {
      dedup.set(key, {...food, id:slug(food.origin)+"--"+slug(food.name)});
    } else {
      const current = dedup.get(key);
      // The first (world) record is retained for data and emoji; fill its missing region
      // from the regional mode. Never replace actual world values with a placeholder.
      if (!current.region && food.region) current.region = food.region;
    }
  }
  const catalog = Array.from(dedup.values());
  const byId = new Map(catalog.map(f=>[f.id,f]));
  const countrySet = [...new Set(catalog.map(f=>f.origin))];
  const recipe = food => Object.prototype.hasOwnProperty.call(rbRecipes, food.name) ? rbRecipes[food.name] : null;
  const fullCount = catalog.filter(recipe).length;
  const favKey = "dishup-recipes-favorites-v1";
  let favorites = new Set();
  try {
    const stored = JSON.parse(localStorage.getItem(favKey) || "[]");
    if (Array.isArray(stored)) favorites = new Set(stored.filter(id => byId.has(id)));
  } catch(e) {}
  const state = {limit:24, selected:null, servings:2, activeTab:"cook", scroll:0, checked:new Set()};
  const esc = escapeHTML;
  const el = $;
  function desc(food) {
    const [world,national] = descriptions[language] || descriptions.it;
    return world[food.name] || national[food.name] || rbT("noDescription");
  }
  function metadata(food) {
    return [flag(food.origin)+" "+countryName(food.origin),food.region].filter(Boolean).join(" · ");
  }
  function text(id,key){el(id).textContent=rbT(key);}
  function imageFor(food) {
    const entry = DishupPhotoArchive.entry(food.name);
    const src = DishupPhotoArchive.url(entry);
    return src ? {src,credit:entry.attribution||entry.author||"CC0",
      source:entry.source,license:entry.license,licenseUrl:entry.licenseUrl} : null;
  }
  function photo(food, detail=false) {
    const img=imageFor(food);
    return `<div class="photo"><span class="emoji" aria-hidden="true">${esc(food.emoji||"🍽️")}</span>${img?`<img ${detail?"":"loading=lazy"} src="${esc(img.src)}" alt="${esc(food.name)}" decoding="async">`:""}</div>`;
  }
  function imgFallback(container) {
    container.querySelectorAll("img").forEach(img=>{
      const hide=()=>{img.hidden=true;};
      img.addEventListener("error",hide);
      if(img.complete && !img.naturalWidth) hide();
    });
  }
  function credit(food,compact=false) {
    const im=imageFor(food);
    if (!im || !im.credit) return "";
    const link=(label,url)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
    // Each photo's attribution and license remain accessible on both the cards and details.
    return `<div class="photo-credit${compact?" compact":""}">${link(im.credit,im.source)} · ${link(im.license,im.licenseUrl)}${compact?"":` · ${link(rbT("photoCredits"),DishupPhotoArchive.creditsURL)}`}</div>`;
  }
  function favoriteButton(food) {
    const active=favorites.has(food.id);
    return `<button type="button" class="favorite" data-favorite="${esc(food.id)}" aria-pressed="${active}" aria-label="${esc(rbT(active?"favoriteRemove":"favoriteAdd"))}" title="${esc(rbT(active?"favoriteRemove":"favoriteAdd"))}">${active?"♥":"♡"}</button>`;
  }
  function bindFavorites(container) {
    container.querySelectorAll("[data-favorite]").forEach(btn=>btn.addEventListener("click",()=>{
      const id=btn.dataset.favorite;
      if(favorites.has(id)) favorites.delete(id); else favorites.add(id);
      try{localStorage.setItem(favKey, JSON.stringify([...favorites]));}catch(e){}
      if(state.selected) {
        const active=favorites.has(id);
        btn.setAttribute("aria-pressed",String(active));
        btn.setAttribute("aria-label",rbT(active?"favoriteRemove":"favoriteAdd"));
        btn.title=rbT(active?"favoriteRemove":"favoriteAdd");
        btn.textContent=active?"♥":"♡";
      } else if (el("favoritesOnly").checked) renderCatalog();
      else {
        const active=favorites.has(id);
        btn.setAttribute("aria-pressed",String(active));
        btn.setAttribute("aria-label",rbT(active?"favoriteRemove":"favoriteAdd"));
        btn.title=rbT(active?"favoriteRemove":"favoriteAdd");
        btn.textContent=active?"♥":"♡";
      }
    }));
  }
  function options(select, choices, all, preserve=true) {
    const prev=preserve?select.value:"";
    select.replaceChildren(new Option(all,""),...choices.map(([value,label])=>new Option(label,value)));
    select.value=choices.some(([v])=>v===prev)?prev:"";
  }
  function updateCountryOptions() {
    options(el("country"),countrySet.map(c=>[c,flag(c)+" "+countryName(c)]).sort((a,b)=>a[1].slice(5).localeCompare(b[1].slice(5),language)),rbT("allCountries"));
    updateRegionOptions();
  }
  function updateRegionOptions(preserve=true) {
    const country=el("country").value;
    const items=[...new Set(catalog.filter(f=>(!country||f.origin===country)&&f.region).map(f=>f.region))].sort((a,b)=>a.localeCompare(b,language));
    options(el("region"),items.map(r=>[r,r]),rbT("allRegions"),preserve);
    el("region").disabled=items.length===0;
  }
  function filteredFoods() {
    const query=clean(el("search").value);
    const country=el("country").value, region=el("region").value;
    return catalog.filter(f=>{
      if(country && country!==f.origin || region && region!==f.region) return false;
      if(el("readyOnly").checked && !recipe(f) || el("favoritesOnly").checked && !favorites.has(f.id)) return false;
      const text=clean([f.name,f.origin,countryName(f.origin),f.region,desc(f)].join(" "));
      return !query || query.split(/\s+/).every(word=>text.includes(word));
    }).sort((a,b)=>Number(!!recipe(b))-Number(!!recipe(a))||a.name.localeCompare(b.name,language,{sensitivity:"base"}));
  }
  function renderCatalog() {
    const results=filteredFoods();
    el("resultCount").textContent=`${results.length} / ${catalog.length} ${rbT("dishes")}`;
    el("empty").hidden=results.length!==0;
    el("loadMore").hidden=results.length<=state.limit;
    el("dishGrid").innerHTML=results.slice(0,state.limit).map(food=>`<article class="dish-card"><a class="card-link" href="#${encodeURIComponent(food.id)}" data-food="${esc(food.id)}">${photo(food)}<div class="card-body"><h2 class="card-title">${esc(food.name)}</h2><p class="meta">${esc(metadata(food))}</p><p class="card-status">${esc(rbT(recipe(food)?"available":"pending"))}</p></div></a>${credit(food,true)}${favoriteButton(food)}</article>`).join("");
    const grid=el("dishGrid");
    bindFavorites(grid); imgFallback(grid);
    grid.querySelectorAll("[data-food]").forEach(link=>link.addEventListener("click",()=>{state.scroll=scrollY;}));
  }
  function fmt(number) { return new Intl.NumberFormat(language,{maximumFractionDigits:2}).format(number); }
  function nutrition(food) {
    if (food.placeholderNutrition || !["cal","protein","fat","carbs"].every(k=>Number.isFinite(food[k]))) return `<p class="warning">${esc(rbT("noNutrition"))}</p>`;
    return `<div class="nutrients">${[["cal","calories","kcal"],["protein","protein","g"],["fat","fat","g"],["carbs","carbs","g"]].map(([key,label,unit])=>`<div class="nutrient"><strong>${fmt(food[key])} ${unit}</strong><span>${esc(t(label).replace(/\s*\([^)]*\)/,""))}</span></div>`).join("")}</div><p class="muted">${esc(rbT("approximate"))}</p>${food.provisional?`<p class="warning">${esc(rbT("provisional"))}</p>`:""}`;
  }
  function renderDetail() {
    const food=state.selected;
    if(!food) return;
    const r=recipe(food);
    const history=food.placeholderYear || !Number.isFinite(food.year) ? rbT("noDate") : `${rbT("date")}: ${roman(century(food.year))}`;
    el("dishDetail").innerHTML=`<div class="detail-hero"><div>${photo(food,true)}${credit(food)}</div><div class="detail-title"><div class="detail-heading"><h1 id="dishName">${esc(food.name)}</h1>${favoriteButton(food)}</div><p class="meta">${esc(metadata(food))}</p><p class="description">${esc(desc(food))}</p>${r?`<div class="detail-stats"><span>⏱ ${r.minutes} ${rbT("minutes")}</span><span>${esc(rbT(r.difficulty))}</span>${r.rest?`<span>${esc(rbT("rest"))}: ${esc(r.rest)}</span>`:""}</div>`:""}<div class="action-row"><button type="button" class="button primary" id="cookButton">${rbT("cook")}</button><button type="button" class="button secondary" id="eatButton">${rbT("eat")}</button></div></div></div>
    <div class="detail-panel"><h2>${esc(rbT("history"))}</h2><p><strong>${esc(history)}</strong></p><p class="muted">${esc(rbT("dateNote"))}</p><h3>${esc(rbT("nutrition"))}</h3>${nutrition(food)}</div>`;
    bindFavorites(el("dishDetail")); imgFallback(el("dishDetail"));
    el("cookButton").addEventListener("click",()=>switchTab("cook",true));
    el("eatButton").addEventListener("click",()=>switchTab("eat",true));
    renderCook();
    switchTab(state.activeTab);
  }
  function renderCook(){
    const food=state.selected,r=recipe(food);
    const panel=el("cookPanel");
    if(!r){
      const url="https://www.google.com/search?q="+encodeURIComponent(food.name+" "+rbT("recipesQuery"));
      panel.innerHTML=`<h2>${esc(rbT("cook"))}</h2><p class="warning">${esc(rbT("missing"))}</p><p style="margin-top:14px"><a class="button secondary" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(rbT("external"))} ↗</a></p><p class="muted" style="margin-top:8px">${esc(rbT("externalNote"))}</p>`;
      return;
    }
    const allergens=[...new Set(r.ingredients.flatMap(([key])=>rbIngredientRows[key].slice(1)))];
    panel.innerHTML=`<h2>${esc(rbT("cook"))}</h2><p class="muted">${esc(rbT("recipeNote"))}</p><div class="portion-row"><h3 style="margin:0">${esc(rbT("ingredients"))}</h3><label for="servings">${esc(rbT("portions"))}: <select id="servings">${Array.from({length:8},(_,i)=>`<option value="${i+1}" ${state.servings===i+1?"selected":""}>${i+1}</option>`).join("")}</select></label></div><ul class="ingredients" id="ingredientList"></ul><h3>${esc(rbT("preparation"))}</h3><ol class="steps">${r.steps.map(step=>`<li>${esc(rbTranslate(step))}</li>`).join("")}</ol><h3>${esc(rbT("allergens"))}</h3><p>${esc(allergens.length?allergens.map(rbT).join(", "):rbT("allergenNone"))}</p><p class="muted">${esc(rbT("allergenNote"))}</p>`;
    el("servings").addEventListener("change",()=>{state.servings=+el("servings").value; renderIngredients(r);});
    renderIngredients(r);
  }
  function renderIngredients(r){
    const list=el("ingredientList");
    list.innerHTML=r.ingredients.map(([key,qty,unit],i)=>{
      const amount=qty==null?rbT("taste"):`${fmt(qty*state.servings/r.base)} ${unit==="piece"?rbT("piece"):unit}`;
      return `<li><label><input type="checkbox" data-ingredient="${i}" ${state.checked.has(i)?"checked":""}><span>${esc(rbTranslate(rbIngredientRows[key][0]))}</span></label><strong>${esc(amount)}</strong></li>`;
    }).join("");
    list.querySelectorAll("[data-ingredient]").forEach(input=>input.addEventListener("change",()=>{
      const i=+input.dataset.ingredient;
      if(input.checked)state.checked.add(i); else state.checked.delete(i);
    }));
  }
  function switchTab(tab,scroll=false){
    state.activeTab=tab;
    el("eatPanel").hidden=tab!=="eat";
    el("cookPanel").hidden=tab!=="cook";
    for (const [id,value] of [["cookButton","cook"],["eatButton","eat"]]){
      const btn=el(id); if(!btn)continue;
      btn.classList.toggle("primary",value===tab); btn.classList.toggle("secondary",value!==tab);
      btn.setAttribute("aria-pressed",String(value===tab));
    }
    if(scroll) el(tab==="cook"?"cookPanel":"eatPanel").scrollIntoView({behavior:"smooth",block:"start"});
  }
  function mapSearch(city){
    if(!state.selected)return;
    const near={it:"vicino a me",en:"near me",fr:"près de moi",es:"cerca de mí",de:"in meiner Nähe"};
    const query=[state.selected.name,rbT("restaurant"),city||near[language]].filter(Boolean).join(" ");
    window.open("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(query),"_blank","noopener,noreferrer");
  }
  function updateLanguage(){
    language=rbLanguages.includes(el("languageSelect").value)?el("languageSelect").value:"it";
    try{localStorage.setItem("foodgame-language",language);}catch(e){}
    document.documentElement.lang=language;
    document.title=rbT("title")+" | DISHUP!";
    for(const [id,key] of [["bookTitle","title"],["bookSubtitle","subtitle"],["randomButton","random"],["searchLabel","search"],["countryLabel","country"],["regionLabel","region"],["readyLabel","readyOnly"],["favoritesLabel","favorites"],["empty","noResults"],["loadMore","more"],["backButton","back"],["eatTitle","eat"],["eatIntro","eatIntro"],["cityLabel","city"],["mapsButton","maps"],["nearButton","near"],["eatNote","eatNote"],["photoCreditsLink","photoCredits"]])text(id,key);
    el("catalogStats").textContent=`${catalog.length} ${rbT("dishes")} · ${countrySet.length} ${rbT("countries")} · ${fullCount} ${rbT("ready")}`;
    el("search").placeholder=rbT("placeholder");
    el("cityInput").placeholder=rbT("cityPlaceholder");
    el("randomButton").disabled=fullCount===0;
    updateCountryOptions(); renderCatalog();
    if(state.selected)renderDetail();
  }
  function route(){
    let id="";
    try{id=decodeURIComponent(location.hash.slice(1));}catch(e){}
    const food=byId.get(id);
    if(food){
      if(state.selected?.id!==food.id){
        state.selected=food; state.servings=recipe(food)?.base||2; state.checked.clear();state.activeTab="cook";
        el("catalogView").hidden=true;el("detailView").hidden=false;
        renderDetail(); window.scrollTo(0,0);
        el("backButton").focus({preventScroll:true});
      }
    } else {
      const wasDetail=!!state.selected;
      state.selected=null;el("detailView").hidden=true;el("catalogView").hidden=false;
      renderCatalog();
      if(wasDetail) requestAnimationFrame(()=>window.scrollTo(0,state.scroll));
    }
  }
  function resetResults(){state.limit=24;renderCatalog();}
  el("languageSelect").value=rbLanguages.includes(language)?language:"it";
  el("languageSelect").addEventListener("change",updateLanguage);
  el("search").addEventListener("input",resetResults);
  el("country").addEventListener("change",()=>{updateRegionOptions(false);resetResults();});
  for(const id of ["region","readyOnly","favoritesOnly"]) el(id).addEventListener("change",resetResults);
  el("loadMore").addEventListener("click",()=>{state.limit+=24;renderCatalog();});
  el("randomButton").addEventListener("click",()=>{
    const available=filteredFoods().filter(recipe);
    const pool=available.length?available:catalog.filter(recipe);
    if(pool.length){state.scroll=scrollY;location.hash=encodeURIComponent(pool[Math.floor(Math.random()*pool.length)].id);}
  });
  el("backButton").addEventListener("click",()=>{location.hash="";});
  el("eatForm").addEventListener("submit",event=>{event.preventDefault();mapSearch(el("cityInput").value.trim());});
  el("nearButton").addEventListener("click",()=>mapSearch(""));
  window.addEventListener("hashchange",route);
  window.addEventListener("pageshow",()=>{
    try {
      const saved=localStorage.getItem("foodgame-language");
      if(rbLanguages.includes(saved)&&saved!==language){el("languageSelect").value=saved;updateLanguage();}
    }catch(e){}
  });
  updateLanguage();route();
  // Fetch only the shared manifest; images are loaded lazily per visible card.
  DishupPhotoArchive.load().then(()=>{ if(state.selected) renderDetail(); else renderCatalog(); });
})();
