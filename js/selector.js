"use strict";
// Choose a macroarea, then a country (or a region in a national game), then a dish.
function balancedFive(pool,regional=false,recent=[],random=Math.random){
  const remaining=new Map(pool.map(d=>[d.canonicalId||d.id,d]));
  if(remaining.size<5)return [];
  const selected=[],areas=new Set(),places=new Set(),familiarity=['iconic','familiar','discovery','familiar','discovery'];
  function pick(list,weight){
    const w=list.map(weight);
    let cursor=random()*w.reduce((a,b)=>a+b,0);
    return list.find((_,i)=>(cursor-=w[i])<0)||list.at(-1);
  }
  while(selected.length<5){
    let candidates=[...remaining.values()];
    const place=d=>regional?d.region:d.iso;
    const unused=candidates.filter(d=>!places.has(place(d)));
    if(unused.length)candidates=unused;
    if(!regional){
      const distinct=candidates.filter(d=>!areas.has(d.area));
      if(areas.size<3&&distinct.length)candidates=distinct;
      const countries=new Map();
      for(const d of candidates){
        if(!countries.has(d.area))countries.set(d.area,new Set());
        countries.get(d.area).add(d.iso);
      }
      const total=[...countries.values()].reduce((s,c)=>s+c.size,0);
      const area=pick([...countries.keys()],a=>1/countries.size+countries.get(a).size/total);
      candidates=candidates.filter(d=>d.area===area);
    }
    const groups=new Map();
    for(const d of candidates){
      const key=place(d);
      if(!groups.has(key))groups.set(key,[]);
      groups.get(key).push(d);
    }
    const group=pick([...groups.keys()],k=>Math.pow(groups.get(k).length,.25)/(1+recent.slice(-10).filter(x=>x.place===k).length));
    const bucket=groups.get(group);
    const fresh=bucket.filter(d=>!recent.slice(-30).some(x=>x.id===d.id));
    const dish=pick(fresh.length?fresh:bucket,d=>(d.familiarity===familiarity[selected.length]?2:1)/(1+recent.filter(x=>x.id===d.id).length));
    selected.push(dish);
    areas.add(dish.area);
    places.add(group);
    remaining.delete(dish.canonicalId||dish.id);
  }
  return selected;
}
function chooseRoundSet(pool,country){
  const key='dishup-history-v1-'+(country||'world');
  let recent=[];
  try {
    const saved=JSON.parse(localStorage.getItem(key));
    if(Array.isArray(saved))recent=saved.filter(x=>x&&typeof x.id==='string').slice(-100);
  }catch{}
  const picks=balancedFive(pool,!!country,recent);
  try{
    localStorage.setItem(key,JSON.stringify(recent.concat(picks.map(d=>({id:d.id,place:country?d.region:d.iso}))).slice(-100)));
  }catch{}
  return picks;
}
