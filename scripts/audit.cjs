const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const env=vm.createContext({console});
const read=f=>fs.readFileSync(f,'utf8');
const load=f=>vm.runInContext(read(f),env,{filename:f});
const get=s=>vm.runInContext(s,env);
for(const f of ['world','italy','france','spain','japan','mexico','india'])load('data/dishes/'+f+'.js');
load('scripts/legacy.js');
for(const m of read('recipes/index.html').matchAll(/<script src="([^"?]+)/g)){
 const p=require('node:path').normalize('recipes/'+m[1]);
 if(p==='js/photo-archive.js')break;
 load(p);
}
const {sharedDishes:all,rbRecipes,rbIngredientRows:ing,rbCopy,dishReviews,LANGS,countryTranslations,foods}=get('({sharedDishes,rbRecipes,rbIngredientRows,rbCopy,dishReviews,LANGS,countryTranslations,foods})');
const photos=JSON.parse(read('images/manifest.json')).photos;
const counts={},canon=new Set(),routes=new Set(),pairs=[],rows=[],groups=new Map();
const multi=s=>typeof s==='string' && s.split('|').length===5 && s.split('|').every(x=>x.trim()&&!/\{\d+\}|\bundefined\b/.test(x));
const fold=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const built=new Map();
for(const f of foods)if(!built.has(f.name))built.set(f.name,f);
for(const d of all){
 const r=rbRecipes[d.key],review=dishReviews[d.id]||{},photo=photos[d.key],old=built.get(d.key);
 const check=(v,why)=>assert.ok(v,d.id+' '+why);
 for(const k of [d.id,d.legacy,d.externalId].filter(Boolean)){check(!routes.has(k),k);routes.add(k);}
 counts[d.iso]=(counts[d.iso]||0)+1;
 canon.add(d.canonicalId||d.id);
 check(countryTranslations[d.origin]?.length===5,'country '+d.origin);
 check(r.ingredients.length && r.steps.length && r.minutes>0 && Number.isInteger(r.base)&&r.base>0,'recipe');
 check(r.steps.every(multi),'steps');
 const tags=new Set(),keys=new Set();
 for(const [k,q,u] of r.ingredients){
   check(ing[k]&&multi(ing[k][0]),k);
   check(q===null || (Number.isFinite(q)&&q>0&&u&&Number.isFinite(q*8/r.base)),k+' quantity');
   for(const a of ing[k].slice(1)){check(multi(rbCopy[a]),a);tags.add(a);}
   keys.add(k);
 }
 for(const l of LANGS){
   const code=l[0].toUpperCase()+l[1];
   const text=d.description?d.description.split('|')[LANGS.indexOf(l)]:get('worldDescriptions'+code+'['+JSON.stringify(d.key)+'] || nationalDescriptions'+code+'['+JSON.stringify(d.key)+']');
   check(text?.trim(),'description '+l);
 }
 if(photo){
   check(/^dishes\/[a-z0-9-]+\.webp$/.test(photo.path)&&fs.statSync('images/'+photo.path).size===photo.bytes,'photo');
   check(photo.license&&photo.licenseUrl&&photo.source&&(photo.author||photo.attribution),'credits');
 }
 const bucket=fold(d.name).slice(0,4);
 for(const [prev,other] of groups.get(bucket)||[]){
   const intersection=[...keys].filter(k=>other.has(k)).length;
   if(fold(d.name)===fold(prev.name)||fold(d.name).startsWith(fold(prev.name))||fold(prev.name).startsWith(fold(d.name))||intersection/new Set([...keys,...other]).size>=.7)pairs.push([prev.name,d.name]);
 }
 if(!groups.has(bucket))groups.set(bucket,[]);
 groups.get(bucket).push([d,keys]);
 const state=key=>review[key]?.status || (old&&!old.provisional?'pending':'missing');
 rows.push([d.id,d.canonicalId||d.id,d.name,d.iso,d.region||'',review.origin?.status||'pending',review.region?.status||(d.region?'pending':'missing'),state('centuries'),review.centuries?.value?.join('/')||'',new Set(['cal','protein','fat','carbs'].map(state)).size>1?'partial':state('cal'),...['cal','protein','fat','carbs'].map(k=>review[k]?.value??''),review.reference||'',(review.cal?.source||review.protein?.source||review.fat?.source||review.carbs?.source||''),review.origin?.source||'',d.externalId||'',r.ingredients.length,r.steps.length,r.ingredients.filter(i=>i[1]===null).length,[...tags].join('|'),photo?.license||'',photo?.source||'',d.worldReady,review.note||'',review.cuisine?.status||'pending',review.cuisine?.source||'',r.difficulty,r.base]);
}
const plan=JSON.parse(read('recipes/geographic-plan-005.json')).countries;
assert.equal(new Set(plan.map(p=>p.iso)).size,195);
const csv=read('recipes/geographic-distribution-005.csv').replace(/^\uFEFF/,'').trim().split(/\r?\n/);
assert.equal(csv.length,196);
const header=csv.shift().split(',');
for(const p of plan){
 assert.equal(p.initial+p.b005,p.after005);
 assert.equal(p.after005+p.b006+p.b007+p.b008,p.final);
 if(all.length===730)assert.equal(counts[p.iso]||0,p.after005,p.iso);
 assert.equal(csv.shift(),header.map(k=>String(p[k]).includes(',')?'"'+p[k]+'"':p[k]).join(','));
}
const quote=v=>'"'+String(v).replaceAll('"','""')+'"';
if(process.argv.includes('--report')){
 fs.mkdirSync('audit',{recursive:true});
 fs.writeFileSync('audit/catalog.csv','\uFEFFid;canonical;name;iso;region;originState;regionState;centuryState;century;nutritionState;kcal;protein;fat;carbs;reference;nutritionURL;originURL;externalId;ingredients;steps;unspecified;indicativeAllergens;photoLicense;photoURL;world;note;cuisineState;cuisineURL;difficulty;servings\n'+rows.map(row=>row.map(quote).join(';')).join('\n')+'\n');
 fs.writeFileSync('audit/candidates.json',JSON.stringify(pairs,null,2)+'\n');
}
console.log({records:all.length,canonical:canon.size,countries:Object.keys(counts).length,candidates:pairs.length,photos:rows.filter(r=>r[22]).length});
// Independent full pair screen. Even identical ingredient lists need editorial review.
const features=all.map(d=>({d,name:fold(d.name),keys:new Set(rbRecipes[d.key].ingredients.map(i=>i[0]))}));
const matches=[];
let comparisons=0;
for(let i=0;i<features.length;i++){
 const a=features[i];
 for(let j=0;j<i;j++){
   const b=features[j];
   comparisons++;
   let same=0;
   for(const k of a.keys)if(b.keys.has(k))same++;
   const similarity=same/(a.keys.size+b.keys.size-same);
   if(a.name===b.name || similarity>=.75 || (a.d.canonicalId||a.d.id)===(b.d.canonicalId||b.d.id)){
     matches.push({a:b.d.id,b:a.d.id,similarity,canonical:(a.d.canonicalId||a.d.id)===(b.d.canonicalId||b.d.id)});
   }
 }
}
console.log({comparisons,matches:matches.length});
if(process.argv.includes('--report'))fs.writeFileSync('audit/ingredient-overlap.json',JSON.stringify(matches,null,2)+'\n');
// Report each category separately. Only the complete-world column requires all six answers.
const fields=['country','region','century','cal','fat','protein','carbs'];
const state=d=>d.worldReady?'complete':fields.some(k=>d.questions[k])?'partial':'pending';
const table=all.map(d=>{
 const review=dishReviews[d.id]||{};
 return [d.id,d.name,d.origin,d.region||'',...fields.map(k=>Number(d.questions[k])),state(d),Number(d.regionReady),review.origin?.source||'',review.region?.source||'',review.centuries?.source||review.year?.source||'',(review.cal?.source||review.protein?.source||review.fat?.source||review.carbs?.source||''),(review.additionalSources||[]).join(' ')];
});
if(process.argv.includes('--report')){
 fs.writeFileSync('audit/questions.csv','\uFEFFid;name;countryName;regionName;'+fields.join(';')+';worldStatus;fullRegional;countrySource;regionSource;centurySource;nutritionSource;additionalSources\n'+table.map(row=>row.map(quote).join(';')).join('\n')+'\n');
}
for(const [label,group] of [['original',all.slice(0,280)],['expansion',all.slice(280)],['total',all]]){
 console.log(label,Object.fromEntries([...fields.map(k=>[k,group.filter(d=>d.questions[k]).length]),...['complete','partial','pending'].map(k=>[k,group.filter(d=>state(d)===k).length])]));
}
