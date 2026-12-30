const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
const env=vm.createContext({console});
const run=p=>vm.runInContext(read(p),env,{filename:p});
run('js/helpers.js');
for(const n of ['world','italy','france','spain','japan','mexico','india']) run('data/dishes/'+n+'.js');
run('scripts/legacy.js');
const batches=fs.readdirSync('recipes').filter(n=>/^recipe-data-batch-\d+\.js$/.test(n)).sort();
for(const n of ['recipe-data.js','recipe-data-expanded.js',...batches]) run('recipes/'+n);
const rows=vm.runInContext('[...foods,...(typeof rbAdditionalCatalog==="undefined"?[]:rbAdditionalCatalog)]',env);
let nextId=Math.max(0,...Object.values(JSON.parse(read('data/dishes/registry.json'))).map(d=>Number(d.id.slice(5))))+1;
const {areas,codes}=JSON.parse(read('data/dishes/geography.json'));
const sources=new Map(), external=new Set(), sourceIds=new Set(), labels={};
for(const [idx,batch] of batches.entries()){
  assert.equal(Number(batch.slice(-6,-3)),idx+1,'Batch sequence gap');
  const n=batch.slice(-6,-3);
  if(+n<5)continue;
  const data=JSON.parse(read('recipes/batch-'+n+'-sources.json'));
  assert.equal(data.batch,+n);
  assert.equal(data.schemaVersion,1);
  assert.equal(data.languageOrder.join(','),'it,en,fr,es,de');
  for(const entry of data.records){
    const c=entry.primaryCuisineCountry;
    assert.ok(areas[c.iso2] && entry.recordId && !sources.has(entry.recordId));
    assert.ok(data.languageOrder.every(l=>c.labels[l]?.trim()));
    assert.ok(!codes[c.labels.it]||codes[c.labels.it]===c.iso2);
    codes[c.labels.it]=c.iso2;
    labels[c.labels.it]=data.languageOrder.map(l=>c.labels[l]);
    assert.ok(entry.sources.length);
    for(const ref of entry.sources){
      assert.ok(ref.sourceId && !sourceIds.has(ref.sourceId) && ref.title && /^https?:\/\/[^/]+/.test(ref.url));
      sourceIds.add(ref.sourceId);
    }
    for(const assoc of entry.traditionalConsumptionCountries)
      assert.ok(areas[assoc.iso2] && assoc.sourceIds.every(id=>entry.sources.some(x=>x.sourceId===id)));
    sources.set(entry.recordId,entry);
  }
}
const aliases=new Map();
for(const name of fs.readdirSync('recipes').filter(n=>/^semantic-duplicate-audit-\d+\.json$/.test(n)).sort()){
  for(const c of JSON.parse(read('recipes/'+name)).reviewedCases){
    if(c.classification==='duplicate_semantic_confirmed'){
      assert.ok(!aliases.has(c.recipeB.name)||aliases.get(c.recipeB.name)===c.recipeA.name);
      aliases.set(c.recipeB.name,c.recipeA.name);
    }
  }
}
const recipes=vm.runInContext('rbRecipes',env);
const file='data/dishes/registry.json';
const registry=JSON.parse(read(file));
const ids=new Set(), slugs=new Set(), records=new Map();
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
for(const row of rows){
  const {name,origin,region,emoji,description}=row;
  const iso=codes[origin];
  assert.ok(areas[iso],origin);
  if(row.recordId){
    const ref=sources.get(row.recordId);
    assert.ok(ref && ref.name===name && ref.primaryCuisineCountry.iso2===iso && ref.legacyRecipeId===row.legacyRecipeId && !external.has(row.recordId),name);
    external.add(row.recordId);
  }
  const previous=records.get(name);
  if(previous){
    assert.ok(!row.recipeOnly && !row.recordId && ["Takoyaki","Paella valenciana","Mole poblano","Chiles en nogada","Tacos al pastor","Masala dosa"].includes(name));assert.equal(previous.origin,origin);
    assert.ok(!region||!previous.region||region===previous.region);
    previous.region ||= region;
    continue;
  }
  assert.ok(Object.hasOwn(recipes,name),name);
  if(!Object.hasOwn(registry,name)){
    assert.ok(process.argv.includes('--append'),'Unknown key: '+name);
    registry[name]={id:'dish_'+String(nextId++).padStart(6,'0'),name,legacy:row.legacyRecipeId || slug(origin)+'--'+slug(name)};
  }
  const item=registry[name];
  assert.ok(item.name.trim() && typeof item.legacy==='string' && item.legacy);
  assert.ok(/^dish_\d{6}$/.test(item.id)&&!ids.has(item.id)&&!slugs.has(item.legacy));
  ids.add(item.id); slugs.add(item.legacy);
  records.set(name,{...item,key:name,iso,area:areas[iso],externalId:row.recordId,origin,region,emoji,description});
}
assert.equal(sources.size,external.size);
for(const [alias,canonical] of aliases){
  assert.ok(records.has(alias)&&records.has(canonical)&&!aliases.has(canonical));
  records.get(alias).canonicalId=records.get(canonical).id;
}
assert.equal(records.size,Object.keys(registry).length);
assert.equal(records.size,Object.keys(recipes).length);
const page='recipes/index.html';
const html=read(page).replace(/  <script src="\.\/recipe-data-batch-.*?script>\n/g,'').replace('  <script src="../js/photo-archive.js',batches.map(n=>'  <script src="./'+n+'"></script>\n').join('')+'  <script src="../js/photo-archive.js');
assert.ok(batches.every(b=>html.includes(b)));
fs.writeFileSync(page,html);
if(process.argv.includes('--append'))fs.writeFileSync(file,JSON.stringify(registry,null,2)+'\n');
fs.writeFileSync('data/dishes/records.js','// Generated by scripts/catalog.cjs\nconst dishRecords = '+JSON.stringify([...records.values()])+';\nconst batchLabels = '+JSON.stringify(labels)+';\n');
console.log(rows.length,ids.size,new Set(rows.map(f=>f.origin)).size);
if(process.argv.includes('--audit')){
  const csv=v=>'"'+String(v??'').replaceAll('"','""')+'"';
  const lines=['ID;Nome;Cucina;Regione;Anno_originale;Kcal_originali;Proteine_originali;Grassi_originali;Carboidrati_originali;Stato_iniziale'];
  const seen=new Set();
  for(const row of rows){
    if(seen.has(row.name)) continue;
    seen.add(row.name);
    const item=records.get(row.name);
    const status=row.recipeOnly?'Mancante':row.provisional?'Provvisorio':'Da verificare';
    lines.push([item.id,item.name,item.origin,item.region,...['year','cal','protein','fat','carbs'].map(k=>row.provisional||row.placeholderYear||row.placeholderNutrition?null:row[k]),status].map(csv).join(';'));
  }
  fs.writeFileSync('verifica-iniziale.csv','\ufeff'+lines.join('\r\n'));
}
