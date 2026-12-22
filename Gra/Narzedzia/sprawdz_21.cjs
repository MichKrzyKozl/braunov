'use strict';
// node Gra/Narzedzia/sprawdz_21.cjs [liczba ścieżek]
const {scenes,parties,units,party,seats,at,run,decide,forecast,endings,badges,matches}=require('../Scenariusz/21-Rok.js');
const assert=require('node:assert/strict');
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const trials=Number(process.argv[2]||12000);
const coverage=new Set(), chapters=new Set(), used=new Set(), seen=new Set(), awards=new Set(), examples={}, counts={};
function validate(s){
 const seatsNow=seats(s);
 assert.equal(sum(seatsNow),460);
 assert.equal(sum(s.poll),1000);
 for(const [k,v] of Object.entries(s.poll)){
   assert(v>=0&&Number.isInteger(v)&&parties[k],k);
   if(v>0&&k!=='inni')assert(seatsNow[k]>0,k);
 }
 for(const v of s.votes)assert(v.total>=0&&v.total<=460);
 for(const name in seatsNow)seen.add(name);
 for(const flag in s.f)if(s.f[flag])coverage.add(flag);
 if(s.t===14)assert.equal(!!s.f.A+!!s.f.B+!!s.f.C,1);
 assert(!(s.f.td&&s.f.lib));assert(!(s.f.pp&&s.f.zl));
 assert(!(s.f.lib&&s.f.wd&&s.f.otwarta));
 if(s.f.rozpadUN)assert(!seatsNow.UN&&s.f.unia);
 if(s.f.komisja&&party(s,'pl')==='POt')assert(s.f.lib||s.f.osobno&&s.f.czlonkowie);
 if(s.end){
  assert.equal(s.history.length,47);
  assert(endings[s.end]);
  assert.equal(s.final.votes.reduce((a,v)=>a+v.n,0),460);
  assert.equal(new Set(s.final.votes.map(v=>v.id)).size,Object.keys(units).length);
  assert.equal(s.final.total,sum(s.final.ledger));
  assert.equal(s.f.win,s.final.total>=231);
 }
}
for(let j=0;j<trials;j++){
 // Stały zestaw wektorów testowych. Generator gry nie korzysta z liczb losowych.
 let v=j+7;
 const s=run();
 while(!s.end){
  const scene=at(s);assert(scene);
  if(s.step===0){
   chapters.add(scene.key);
   for(const p of scene.text)if(p.when&&matches(s,p.when))used.add(scene.key+p.when);
   if(j<250)validate(s);
  }
  v=(Math.imul(v,1664525)+1013904223)>>>0;
  const n=scene.steps[s.step].options.length;
  const idx=j<2?j:(v>>>12)%n;
  const expected=s.t===24?forecast(s,idx===0).total:null;
  decide(s,idx);
  if(expected!==null)assert.equal(expected,s.final.total);
 }
 validate(s);
 if(!examples[s.end]){examples[s.end]=s.history.join('');assert.deepEqual(run(s.history),s)}
 counts[s.end]=(counts[s.end]||0)+1;
 for(const [name,,earned] of badges)if(earned(s))awards.add(name);
}
const missing=Object.values(scenes).flatMap(sc=>sc.text.filter(p=>p.when&&!used.has(sc.key+p.when)).map(p=>sc.key+' '+p.when));
console.log('Sceny',chapters.size,'/ warianty akapitów',used.size,'/ ścieżki',trials,'/ osiągnięcia',awards.size);
console.log(counts, 'Brak',missing, badges.filter(([n])=>!awards.has(n)).map(b=>b[0]),Object.keys(parties).filter(k=>!seen.has(k)&&k!=='inni'));
if(process.argv.includes('--przyklady'))console.log(examples);
assert.equal(chapters.size,Object.keys(scenes).length);
assert.equal(Object.keys(counts).length,Object.keys(endings).length);
assert.equal(awards.size,badges.length);
assert.equal(missing.length,0);
for(const k of ['unia','rp','pp','zl','post','chd','td','wd','otwarta','ro','sr','gdansk','pdr','rozpadUN','koniecTD','lib'])assert(coverage.has(k),k);
// Dwa przejścia różnią się jednym kliknięciem. Po zmianie rządu położenie opcji
// może znaczyć coś innego, dlatego sukcesję porównujemy tylko do 27 czerwca.
const sample=Array(47).fill(0);
const routePair=sample.slice(0,26);routePair[25]=1;
assert.equal(run(sample.slice(0,26)).route,'B');
assert.equal(run(routePair).route,'C');
const absent=sample.slice(0,26);absent[6]=1;absent[24]=1;
assert.equal(run(absent).route,'A');
const withPresident=absent.slice();withPresident[24]=0;
assert.equal(run(withPresident).route,'C');
const flagChecks=[
 [3,'gdansk',4],[8,'rp',12],[6,'unia',20],[12,'pp',26],[23,'zl',26],
 [30,'lib',32],[30,'wd',32],[31,'otwarta',32],[31,'td',32],
 [34,'chd',36],[38,'post',40],[40,'ro',42],[40,'sr',42],[37,'rozpadUN',44],
 [32,'pdrPis',44]
];
function present(s,flag){return flag==='pdrPis'?party(s,'prez')==='PdR':!!s.f[flag]}
for(const [index,flag,length] of flagChecks){
 let ok=false;
 for(let j=0;j<3000&&!ok;j++){
   let x=j+17;
   const path=Array.from({length},(_,i)=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return (x>>>14)%([24,40].includes(i)?3:2)});
   const val=[0,1];if(index===40)val.push(2);
   const states=val.map(v=>run(path.map((k,i)=>i===index?v:k)));
   ok=states.some(s=>present(s,flag))&&states.some(s=>!present(s,flag));
 }
 assert(ok,'Brak pary dla '+flag);
}
console.log('Pary decyzji sprawdzone:',flagChecks.length+2);

// Narady. Pozycje w adresie oznaczają te same wybory także po powrocie z zakładki.
const {advisors,duties,guaranteed,readGame,recess}=require('../Scenariusz/21-Rok.js');
const game=path=>readGame(path).s;
assert.equal(game('00~').t,1);
assert.equal(game('00~').meeting,true);
assert.equal(game('00l').n.l,game('00-').n.l-1);
assert.equal(game('00a').poll.KO,game('00-').poll.KO+3);
assert.equal(readGame('0L'),null);
assert.equal(readGame('00L00l'),null);
assert.equal(readGame('00L00-00a'),null);
assert.equal(game('00L00-00-00a').t,5);
assert.equal(readGame('00L00-00-00L'),null);
assert.equal(readGame('00l00-00-00l'),null);
for(const [k,path] of Object.entries({
 l:'11001000100011010101001110011110', k:'110010001000110101010011100111100010',
 p:'1111110001101101001011000010001101111010',s:'101101000000011011101110000000110000110120'
})){
 const s=game(path+'~');
 assert.equal(s.n[k],null);
 assert.deepEqual(duties(s,k),[]);
 assert.equal(readGame(path+advisors[k].press),null);
 const withDeal=path.slice(0,2)+k.toUpperCase()+path.slice(2);
 assert(guaranteed(game(withDeal.slice(0,3)),k));
 assert.equal(guaranteed(game(withDeal+'~'),k),false);
}
for(const path of Object.values(examples)){
 const legacy=game(path),skipped=game(path.replace(/../g,p=>p+'-'));
 assert.deepEqual(legacy,run([...path].map(Number)));
 assert.deepEqual(skipped.final,legacy.final);
 assert.equal(skipped.end,legacy.end);
}
const paths=new Set();
for(let j=0;j<180;j++){
 let code='',v=j+17;
 const next=n=>{v=(Math.imul(v,1664525)+1013904223)>>>0;return (v>>>10)%n};
 const s=run();
 while(!s.end){
  const i=next(at(s).steps[s.step].options.length);
  decide(s,i,'~');code+=i;
  if(!s.meeting)continue;
  const opts=['-',...Object.keys(advisors).flatMap(k=>duties(s,k)).filter(d=>!d.blocked).map(d=>d.id)];
  const act=opts[next(opts.length)];paths.add(act);
  code+=act;s.log=[];recess(s,act);
 }
 validate(s);assert.deepEqual(game(code),s);
}
assert.equal(paths.size,13);
console.log('Narady: 180 zapisów, wszystkie 12 zleceń, pomijanie i 4 rozłamy.');

