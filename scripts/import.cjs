// Run only on reviewed local batch scripts. Work on a staging copy until validation passes.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const dir=process.argv[2],tmp=fs.mkdtempSync(path.join(os.tmpdir(),'dishup-'));
const paths=[];
try {
 for(const part of ['scripts','data','recipes','translations','images','js']) fs.cpSync(part,path.join(tmp,part),{recursive:true});
 for(const name of fs.readdirSync(dir).sort()){
   if(!/^(recipe-data-batch-\d{3}\.js|batch-\d{3}-sources\.json|semantic-duplicate-audit-\d{3}\.json|geographic-plan-\d{3}\.json|geographic-distribution-\d{3}\.csv)$/.test(name))continue;
   const dest='recipes/'+name,src=path.join(dir,name);
   if(fs.existsSync(dest))assert.ok(fs.readFileSync(dest).equals(fs.readFileSync(src)), 'Changed existing batch: '+name);
   else {fs.copyFileSync(src,path.join(tmp,dest));paths.push(dest);}
 }
 for(const script of ['catalog','audit'])execFileSync(process.execPath,['scripts/'+script+'.cjs','--append'],{cwd:tmp,stdio:'inherit'});
 if(!process.argv.includes('--dry-run'))for(const p of [...paths,'recipes/index.html','data/dishes/registry.json','data/dishes/records.js'])fs.copyFileSync(path.join(tmp,p),p);
 console.log('New files:',paths);
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
