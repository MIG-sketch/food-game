const vm=require('node:vm'), fs=require('node:fs'), assert=require('node:assert/strict');
const env=vm.createContext({console});
for(const p of ['js/helpers','data/dishes/world','data/dishes/italy','data/dishes/france','data/dishes/spain','data/dishes/japan','data/dishes/mexico','data/dishes/india','data/dishes/catalog','data/dishes/records','data/dishes/reviews','data/dishes/verified'])vm.runInContext(fs.readFileSync(p+'.js','utf8'),env);
const {sharedDishes,eligibleDishes,dishReviews,verifiedDish}=vm.runInContext('({sharedDishes,eligibleDishes,dishReviews,verifiedDish})',env);
const ids=new Set(sharedDishes.map(d=>d.id));
assert.equal(ids.size,sharedDishes.length);
for(const id in dishReviews) assert.ok(ids.has(id),id);
if(process.argv.includes('--test')){
  // Synthetic fixtures only. No assignment to real records.
  const fact=value=>({status:'verified',reviewer:'test',source:'https://example.invalid/test',value,basis:'100g',mapChecked:true});
  const proof={origin:fact('X'),region:fact('R'),year:fact(2000),cal:fact(40),protein:fact(10),fat:fact(0),carbs:fact(0)};
  const row={origin:'X',region:'R'};
  for(const field of Object.keys(proof)){
    const d=verifiedDish(row,{...proof,[field]:{...proof[field],status:'provisional'}});
    assert.equal(d.worldReady,field==='region');assert.equal(d.regionReady,false);
  }
  for(const bad of [null,NaN,-1,999])assert.equal(verifiedDish(row,{...proof,cal:fact(bad)}).worldReady,false);
  const sample=Array.from({length:730},(_,id)=>verifiedDish({...row,id},proof));
  assert.equal(eligibleDishes(null,sample).length,730);
  assert.equal(eligibleDishes('X',sample).length,730);
  assert.equal(eligibleDishes('Y',sample).length,0);
  console.log('Test OK');process.exit(0);
}
for(const mode of [null,'Italia','Francia','Spagna','Giappone','Messico','India']){
  const n=process.argv.includes("--adaptive") ? vm.runInContext("questionPool",env)(mode ? "region":"country",mode).length : eligibleDishes(mode).length;
  console.log(mode||'World',n, '/',sharedDishes.length);
  if(n<5)process.exitCode=1;
}
if(process.exitCode) console.error('STOP: fewer than five verified dishes in at least one mode');
