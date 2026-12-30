const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const env=vm.createContext({console});
for(const f of ['js/selector','js/helpers','data/dishes/world','data/dishes/italy','data/dishes/france','data/dishes/spain','data/dishes/japan','data/dishes/mexico','data/dishes/india','data/dishes/catalog','data/dishes/records','data/dishes/reviews','data/dishes/verified','js/scoring']){
  vm.runInContext(fs.readFileSync(f+'.js','utf8'),env);
}
const get=s=>vm.runInContext(s,env);
get('let challenge="world"; const canonicalCountry=x=>x;');
const {balancedFive,eligibleDishes,scoreAnswer}=get('({balancedFive,eligibleDishes,scoreAnswer})');
const real=eligibleDishes();
for(const d of real){
  const a={...d,century:d.centuries[0]};
  assert.equal(scoreAnswer(a,d).pts,45);
  assert.equal(scoreAnswer({...a,century:a.century+1},d).pts,d.centuries.includes(a.century+1)?45:42);
}
assert.throws(()=>scoreAnswer({},get('sharedDishes.find(d=>!d.questions.country)')));
assert.equal(balancedFive(real.slice(0,4)).length,0);
let seed=123;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const test=Array.from({length:100},(_,id)=>({id,iso:id<65?'IT':String(id%10),area:id<65?0:id%10%5,region:id%8}));
for(let i=0;i<1000;i++){
 const a=balancedFive(test,false,[],rand);
 assert.equal(new Set(a.map(d=>d.id)).size,5);
 assert.equal(new Set(a.map(d=>d.iso)).size,5);
 assert.ok(new Set(a.map(d=>d.area)).size>=3);
 assert.equal(new Set(balancedFive(test,true,[],rand).map(d=>d.region)).size,5);
}
console.log('Scoring, threshold and 2000 simulated selections OK');
const {verifiedDish,questionPool,roundMaximum,sharedDishes}=get('({verifiedDish,questionPool,roundMaximum,sharedDishes})');
const fact=value=>({status:'verified',reviewer:'test',source:'https://example.invalid/test',value,basis:'100g',mapChecked:true});
const dish={origin:'X',region:'Y'};
const proof={origin:fact('X'),region:fact('Y'),centuries:fact([19,20]),cal:fact(40),protein:fact(10),fat:fact(0),carbs:fact(0)};
for(const key of Object.keys(proof)){
  const q=verifiedDish(dish,{...proof,[key]:{...proof[key],status:'estimated'}}).questions;
  const target={origin:'country',centuries:'century'}[key]||key;
  assert.equal(q[target],false);
  if(key!=='origin')assert.equal(q.country,true);
  if(key==='centuries')assert.equal(q.region,true);
}
assert.equal(verifiedDish(dish,{...proof,cal:fact(810)}).questions.cal,false);
assert.equal(verifiedDish(dish,{...proof,protein:fact(99),fat:fact(60)}).questions.fat,false);
assert.equal(verifiedDish({...dish,canonicalId:'parent'},proof).questions.country,false);
for(const key of Object.keys(sharedDishes[0].questions)){
  const pool=questionPool(key);
  assert.equal(pool.length,new Set(pool.map(d=>d.id)).size);
  console.log(key,pool.length);
}
for(const d of questionPool('country')){
  const answer={...d,century:d.centuries[0]??null};
  const result=scoreAnswer(answer,d);
  assert.equal(result.pts,roundMaximum(d));
  if(!d.questions.century) assert.equal(result.centuryPoints,0);
  for(const [k] of get('specs'))assert.equal(Object.hasOwn(result.values,k),d.questions[k]);
}
for(const c of ['Italia','Francia','Spagna','Giappone','Messico','India']){
  const pool=questionPool('region',c);
  assert.ok(pool.length>=5);
  assert.ok(pool.every(d=>d.origin===c && d.region && !d.canonicalId));
}
