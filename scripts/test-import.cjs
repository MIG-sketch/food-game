// Isolated capacity and negative tests. The test only reuses existing rows.
// No fixture data is copied to the repository or to the live catalog.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {execFileSync}=require('node:child_process'),assert=require('node:assert/strict');
const work=fs.mkdtempSync(path.join(os.tmpdir(),'dishup-capacity-'));
const input=path.join(work,'input');
const read=f=>fs.readFileSync(path.join(work,f),'utf8');
const run=(file,...args)=>execFileSync(process.execPath,['scripts/'+file+'.cjs',...args],{cwd:work,encoding:'utf8',stdio:'pipe'});
try{
  for(const name of ['scripts','data','recipes','images','js','translations'])fs.cpSync(name,path.join(work,name),{recursive:true});
  fs.mkdirSync(input);
  const old=JSON.parse(read('data/dishes/registry.json'));
  let expected=Object.keys(old).length;
  const next=1+Math.max(...fs.readdirSync(path.join(work,'recipes')).map(p=>Number(p.match(/^recipe-data-batch-(\d+)\.js$/)?.[1]||0)));
  const base=JSON.parse(read('recipes/batch-005-sources.json'));
  for(let n=next;n<next+3;n++){
    const tag=String(n).padStart(3,'0');
    const data=structuredClone(base);
    data.batch=n;
    const script=['"use strict";'];
    data.records.forEach((r,i)=>{
      const name='test-'+tag+'-'+i;
      r.batch=n;
      r.recordId='test:'+tag+':'+i;
      r.legacyRecipeId=name;
      const key=r.name;
      r.name=name;
      r.sources.forEach(s=>s.sourceId=tag+'-'+s.sourceId);
      for(const a of r.traditionalConsumptionCountries)a.sourceIds=a.sourceIds.map(id=>tag+'-'+id);
      const fields={name,recordId:r.recordId,legacyRecipeId:name};
      const src='rbAdditionalCatalog.find(row=>row.name==='+JSON.stringify(key)+')';
      script.push('rbRecipes['+JSON.stringify(name)+']=rbRecipes['+JSON.stringify(key)+'];');
      script.push('rbAdditionalCatalog.push(Object.assign({},'+src+','+JSON.stringify(fields)+'));');
    });
    const target=path.join(input,'batch-'+tag+'-sources.json');
    fs.writeFileSync(path.join(input,'recipe-data-batch-'+tag+'.js'),script.join('\n'));
    const original=read('data/dishes/records.js');
    const invalid=structuredClone(data);
    invalid.records[0].sources=[];
    fs.writeFileSync(target,JSON.stringify(invalid));
    assert.throws(()=>run('import',input));
    assert.equal(read('data/dishes/records.js'),original);
    fs.writeFileSync(target,JSON.stringify(data));
    run('import',input);
    expected+=data.records.length;
    const registry=JSON.parse(read('data/dishes/registry.json'));
    assert.equal(Object.keys(registry).length,expected);
    for(const [key,value] of Object.entries(old))assert.deepEqual(registry[key],value);
    console.log('Isolated import',tag,expected);
  }
  const built=read('data/dishes/records.js');
  run('import',input);
  assert.equal(read('data/dishes/records.js'),built);
  run('test');
  console.log('Reimport stable, existing IDs unchanged, failed imports isolated');
}finally{fs.rmSync(work,{recursive:true,force:true});}
