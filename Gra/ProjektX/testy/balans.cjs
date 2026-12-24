// Generator wyłącznie do testów. W grze wybór nigdy nie jest losowany.
const assert=require('node:assert/strict');
const {game}=require('../buduj.cjs').assemble();
const {calendar,begin,step,legal,price,saveStep,readGame,forecast,achievements,units,party,seats,scene,sceneKey,available,guaranteed,resolve,finances,parties}=Function(game+';return {calendar,begin,step,legal,price,saveStep,readGame,forecast,achievements,units,party,seats,scene,sceneKey,available,guaranteed,resolve,finances,parties}')();
const modes=['mieszana','bezNarad','liberalna','progresywna','konserwatywna','samorzadowa','oszczedna'];
function trial(mode,n,awards,edges){
 const result={mode,n,wins:0,losses:0,split:0,choices:0,spent:0,A:0,B:0,C:0,onlyShort:0,onlyLong:0,both:0,neither:0,less:0,more:0,equal:0,short:0,long:0,min:Infinity,max:0,ends:{}};
 const faction='lpks'[modes.indexOf(mode)-2];
 let seed=51731;
 const draw=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)};
 for(let run=0;run<n;run++){
  const s=begin();let spent=0,path='';
  for(;;){
   const ev=calendar[s.i],a=legal(s),f=s.f;
   if(awards.size!==achievements.length)for(const [id,,,judge] of achievements)if(!awards.has(id)&&judge(s,f))awards.add(id);
   if(s.end)break;
   assert(a.length,ev.id);
   let opts=a;
   if(ev.type==='meeting'&&(!modes.includes(mode)||mode==='bezNarad'))opts=a.slice(0,1);
   if(mode==='oszczedna'||mode==='darmowa')opts=opts.filter(o=>!price(s,o));
   if(faction&&s.n[faction]!=null){
    const value=o=>{
     const change=(o.effects||'').split(' ').find(t=>t[0]===faction);
     return o.key==='spor'+faction+ev.id.at(-1)+'Nie'?-10:o.key===faction.toUpperCase()?2:change?(change[1]==='-'?1:-1)*(change.length-1):0;
    };
    const best=Math.max(...opts.map(value));opts=opts.filter(o=>value(o)===best);
   }
   const o=mode==='ostatnia'?opts.at(-1):!modes.includes(mode)?opts[0]:opts[draw(opts.length)];
   if(ev.type==='decision')spent+=price(s,o);
   if(ev.type==='meeting')spent+=price(s,o);
   if(n===1||run%500===0)path=saveStep(path,ev,o);
   step(s,o);
  }
  if(path)assert.deepEqual(readGame(path).s,s);
  const a=forecast(s,true),b=forecast(s,false);
  result[a.total>=231?b.total>=231?'both':'onlyShort':b.total>=231?'onlyLong':'neither']++;
  result[a.total>b.total?'more':a.total===b.total?'equal':'less']++;
  result.short+=a.total;result.long+=b.total;
  result[s.route]++;result[s.f.win?'wins':'losses']++;result.split+=Number(Object.values(s.n).includes(null));
  result.choices+=s.count;result.spent+=spent;
  result.min=Math.min(result.min,s.count);result.max=Math.max(result.max,s.count);
  result.ends[s.end]=(result.ends[s.end]||0)+1;
  for(const [u,road] of Object.entries(s.roads||{})){
   let from=units[u][1];for(const [day,to] of road){edges.add([u,day,from,to].join('|'));from=to}
  }
 }
 return result;
}
function validate(){
 assert.equal(new Set(calendar.map(sceneKey)).size,calendar.length);
 for(const e of calendar){
  assert.match(sceneKey(e),/^[a-zA-Z0-9_.-]+$/);
  const opts=e.options||[];
  assert.equal(new Set(opts.map(o=>o.key)).size,opts.length);
  for(const o of opts)assert.match(o.key,/^[a-zA-Z0-9_-]+$/);
 }
 assert.equal(new Set(achievements.map(a=>a[0])).size,achievements.length);
 assert.equal(readGame('000'),null);assert.equal(readGame('x1,wotum:fałsz'),null);
 const paths=require('./proby.cjs')(game,12000);
 assert.deepEqual(paths.summary.awardsMissing,[]);assert.deepEqual(paths.summary.missed,[]);assert.deepEqual(paths.summary.missing,[]);
 assert.equal(paths.summary.ends.length,18);
 for(const p of [...Object.values(paths.paths),...Object.values(paths.variants).flatMap(Object.values),...Object.values(paths.goals),...Object.values(paths.byEnd)])assert(readGame(p));
 const yes=paths.goals.decydujace13,no=paths.goals.przegrana13;
 assert.equal(yes.replace('poprawka13:prosTrzynastu','poprawka13:naszTermin'),no);
 assert.deepEqual([no,yes].map(p=>readGame(p).s.final.total),[218,231]);
 function play(to,keys){
  const s=begin(),selected=keys.split(' ');let path='';
  while(calendar[s.i].id!==to){
   assert(!s.end,to);const a=legal(s),o=a.find(o=>selected.includes(o.key))||a[0];
   path=saveStep(path,calendar[s.i],o);step(s,o);
  }
  assert.deepEqual(readGame(path).s,s);return {s,path}
 }
 const head='wolnosc limit aktaBos protokoly trzynasty bezZgody senat odwolanieBurmistrza kancelarie miejskie rownosc przemysl ';
 const l=play('sukcesja',head+'cech'),r=play('sukcesja',head+'powtorka');
 assert.equal(l.s.route,'B');assert.equal(r.s.route,'A');
 assert.equal(l.path.replace('cech:cech','cech:powtorka'),r.path);
 assert.deepEqual([l,r].map(x=>x.s.izba.lists[1].delegates),[27,18]);
 assert(!l.s.f.odwolanie&&l.s.f.odwolanieBurmistrza);
 const m=play('minister',head),q=m.path.replace('gwarancja:trzynasty','gwarancja:dwanascie');
 assert.deepEqual([readGame(q).s,m.s].map(s=>s.votes[0].total),[230,231]);
 let six,eight;
 for(const p of [paths.paths.kongres,...Object.values(paths.byEnd),...Object.values(paths.goals),...Object.values(paths.paths)]){
  if(!p.includes(',zjazd:'))continue;
  const u=p.split(',kongres:')[0],v=u.replace(/zjazd:(limit|zjazd)/,(_,x)=>'zjazd:'+(x==='limit'?'zjazd':'limit'));
  const pair=[u,v].map(p=>[readGame(p).s.izba?.allies,p]).sort((a,b)=>a[0]-b[0]);
  if(pair[0][0]===6&&pair[1][0]===8){six=pair[0][1];eight=pair[1][1];break}
 }
 assert(six&&eight);
 const tests={siedlce:[l.path,r.path],minister:[q,m.path],izba:[six,eight],final:[no,yes]};
 const order=scene('cech').options;order.reverse();assert.deepEqual(readGame(l.path).s,l.s);order.reverse();
 return tests;
}
function audit(){
 const pairs=validate(),awards=new Set(),edges=new Set();
 const runs=[...modes,'pierwsza','ostatnia','darmowa'].map((m,i)=>{
  const t=trial(m,i===0?20000:i<modes.length?2000:1,awards,edges);
  console.log(m,t.wins,t.split,t.short/t.n,t.long/t.n,t.choices/t.n);return t;
 });
 const missing=achievements.filter(([id])=>!awards.has(id)).map(([id])=>id);
 console.log('Brak odznak',missing);
 assert.deepEqual(missing,[]);
 return {runs,pairs,edges:[...edges].sort(),awards:awards.size};
}
module.exports={audit,validate};
if(require.main===module)audit();
