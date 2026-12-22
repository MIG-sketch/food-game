from pathlib import Path
import re, json, collections, sys
root=Path(__file__).resolve().parent
dest=Path(sys.argv[1]) if len(sys.argv)>1 else Path('recipes/recipe-data-expanded.js')
base=dest.parent/'recipe-data.js'
known=set(re.findall(r'\b(\w+):\[',base.read_text().split('function rbRecipe')[0]))
def read_rows(p):
    return [s.split('|') for s in p.read_text().splitlines() if s.strip()]
ingredients={}
for k,*args in read_rows(root/'ingredients.txt'):
    assert len(args)>=5 and all(args[:5]),k
    assert k not in ingredients and k not in known, k
    if k=='chapulines': args=args[:5]+['insectCross']
    if k=='wonton': args+=['eggs']
    ingredients[k]=['|'.join(args[:5]),*args[5:]]
known |= set(ingredients)
templates={}
for k,*parts in read_rows(root/'steps.txt'):
    assert len(parts)==5 and all(parts),k
    assert k not in templates,k
    expected=[set(re.findall(r'\{(\d+)\}',x)) for x in parts]
    assert all(x==expected[0] for x in expected),k
    templates[k]='|'.join(parts)
bases={'Peking duck':4,'Croissant':4,'Kouign-amann':4,'Pastiera napoletana':6,'Tarta de Santiago':6,'Canelé':4,'Far breton':4,'Fiadone':4,'Baklava':6,'Bebinca':4,'Mysore pak':6,'Ghevar':4,'Rosogolla':4,'Sasa dango':4,'Brioche vendéenne':4,'Pão de queijo':4,'Ensaimada':4,'Tarte Tatin':4,'Pitta \'mpigliata':4,'Chhena poda':4,'Gougères':4,'Mishti doi':4,'Dal baati churma':4,'Double ka meetha':4,'Dhokla':4,'Khandvi':4,'Cochinillo segoviano':3,'Zacahuil':4,'Horchata de chufa':3}
raw_fish={'whitefish','cod','fishWhole','saltCod','salmon','tuna','skipjack','hilsa','anago','dogfish','garfish','roe'}
poultry={'duck','chicken','chickenPieces','chickenWing','liver'}
ground={'beefMinced','porkMinced','lambMinced','sausage','chorizo','morcilla'}
egg_dishes={'Tortilla española','Quiche lorraine','Zarangollo','Piperade','Galette bretonne','Bobotie','Crema catalana','Far breton','Fiadone','Tarta de Santiago','Panna cotta'}
rows={}
for line in read_rows(root/'recipes.txt'):
    name,mins,diff,ingredient_spec,step_spec,*rest=line
    assert name not in rows,name
    assert diff in 'emh' and int(mins)>0,name
    listed={}
    for token in ingredient_spec.split():
        key,sep,q=token.partition('=')
        assert key in known and key not in listed,(name,key)
        if not sep or q=='?': listed[key]=[key,None];continue
        matched=re.fullmatch(r'(\d+(?:\.\d+)?)([mp]?)',q)
        assert matched,(name,token)
        number=float(matched[1]);number=int(number) if number.is_integer() else number
        assert number>0,(name,token)
        unit={'m':'ml','p':'piece','':'g'}[matched[2]]
        listed[key]=[key,number,unit]
    steps=[]
    for spec in step_spec.split(';'):
        key,sep,args=spec.partition(':')
        assert key in templates,(name,key)
        groups=[g.split(',') for g in args.split('/')] if sep else []
        count=max([int(i) for i in re.findall(r'\{(\d+)\}',templates[key])] or [-1])+1
        assert len(groups)==count,(name,key,groups,count)
        for group in groups:
            assert group,(name,key)
            for arg in group:
                if arg.startswith('#'):assert re.fullmatch(r'#\d+(?:\.\d+)?',arg),(name,key,arg)
                else: assert arg in known and arg in listed,(name,key,arg)
        steps.append([key,*groups])
    assert len(steps)>=3,name
    safety=[]
    ks=set(listed)
    if ks&poultry:safety.append(['safetyPoultry'])
    if ks&ground:safety.append(['safetyGround'])
    if ks&raw_fish:safety.append(['safetyFish'])
    if name in egg_dishes:safety.append(['safetyEgg'])
    if safety:steps.extend(safety)
    rows[name]=[int(mins),{'e':'easy','m':'medium','h':'hard'}[diff],list(listed.values()),steps,rest[0] if rest else "",bases.get(name,2)]
assert len(rows)==258,len(rows)
def j(v):return json.dumps(v,ensure_ascii=False,separators=(',',':'))
def obj_lines(obj):return '{\n'+',\n'.join('  '+j(k)+':'+j(v) for k,v in obj.items())+'\n}'
js='''"use strict";
// Original recipe drafts. 258 additions to the first 22 recipes.
// Data format: [minutes, difficulty, ingredients, instruction tokens, rest, servings].
// Five localized templates per step keep this archive compact.
Object.assign(rbIngredientRows, '''+obj_lines(ingredients)+''');
const rbStepTemplates = '''+obj_lines(templates)+''';
const rbExtraRecipes = '''+obj_lines(rows)+''';
(function () {
  const languages = [0,1,2,3,4];
  function phrase(group, languageIndex) {
    return group.map(token => token.startsWith("#")
      ? token.slice(1)
      : rbIngredientRows[token][0].split("|")[languageIndex]).join(", ");
  }
  function localizeStep([key,...args]) {
    const translations = rbStepTemplates[key].split("|");
    return languages.map(i => translations[i].replace(/\\{(\\d+)\\}/g,
      (_, index) => phrase(args[Number(index)], i))).join("|");
  }
  for (const [name, [minutes, difficulty, ingredients, steps, rest, servings]] of Object.entries(rbExtraRecipes)) {
    if (Object.prototype.hasOwnProperty.call(rbRecipes,name)) throw new Error("Duplicate recipe: "+name);
    rbRecipes[name] = rbRecipe(minutes,difficulty,ingredients,steps.map(localizeStep),rest,servings);
  }
  // Existing starter recipes share the same food-safety checks.
  const poultry = new Set(["duck","chicken","chickenPieces","chickenWing","liver"]);
  const ground = new Set(["beefMinced","porkMinced","lambMinced","sausage","chorizo","morcilla"]);
  const fish = new Set(["whitefish","cod","fishWhole","saltCod","salmon","tuna","skipjack","hilsa","anago","dogfish","garfish","roe"]);
  for (const [name, r] of Object.entries(rbRecipes)) {
    if (Object.prototype.hasOwnProperty.call(rbExtraRecipes,name)) continue;
    const keys=r.ingredients.map(([key])=>key);
    if(keys.some(key=>poultry.has(key))) r.steps.push(rbStepTemplates.safetyPoultry);
    if(keys.some(key=>ground.has(key))) r.steps.push(rbStepTemplates.safetyGround);
    if(keys.some(key=>fish.has(key))) r.steps.push(rbStepTemplates.safetyFish);
    if(name==="Tortilla española") r.steps.push(rbStepTemplates.safetyEgg);
  }
})();
'''
dest.write_text(js)
print(f"Generated {len(rows)} additions, {len(ingredients)} new ingredient labels, {len(templates)} multilingual steps, {dest.stat().st_size} bytes")
