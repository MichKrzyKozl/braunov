// Generator przykładowych zapisów i sprawdzenie osiągalności. Nie trafia do silnika gry.
const assert=require('node:assert/strict');
module.exports=function sample(source,n=1100,verify=false){
 const sim=Function(source+';return {calendar,begin,step,available,legal,price,finances,seats,party,resolve,units,readGame,guaranteed,forecast}')();
 const {calendar,begin,step,available,legal,price,finances,seats,party,resolve,units,readGame,guaranteed,forecast}=sim;
 const paths={},byEnd={},seen=new Set(),variants={},goals={},counts={A:[],B:[],C:[]};
 let seed=1057,minimum=100,maximum=0,tally=0;
 const index=limit=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*limit/4294967296)};
 assert.equal(new Set(calendar.map(x=>x.id)).size,calendar.length);
 // Osobny przypadek. Współpracujemy z wójtami mimo czerwcowego rozłamu w KO.
 const municipal=['miasta','biura','osobno','prosPSL','gminy','palac','antena','poufne','fundusz','przemysl','prosLud','kraj','spors1Nie','zgodaC','prosWies','nadzor'];
 const witness=(id,path)=>{if(!goals[id])goals[id]=path};
 for(let attempt=0;attempt<n;attempt++){
  let s=begin(),path='',m=0,seenLoss={},lastG=0,lastDay=0,offerAt=-1;
  while(true){
   const ev=calendar[s.i],{type,id}=ev,offers=available(s),opts=legal(s),f=s.f;
   paths[id]??=path;
   if(id==='poprawka13')offerAt=path.length;
   if(id==='sukcesja'&&f.B&&(f.minuty||f.rotacja)){
    witness('premierBosak',path);
    if(f.tylkoRzad&&!f.cech&&!f.zjazd)witness('przesluchanieBosaka',path);
   }
   if(id==='zastepca'&&f.minuty)witness('bezNagrania',path);
   if(id==='minister'&&f.sygnatura&&f.minister)witness('raport231',path);
   if(id==='terminK'){
    if(f.dyscyplina&&party(s,'trz')==='PS')witness('zerwanie13',path);
    if(f.prosTrzynastu&&f.trzynastu)witness('deklaracja'+s.route,path);
   }
   if(type==='decision'){
    if(offers.length===1)witness('wymuszone',path);
    if(offers.length!==opts.length)witness('brakSrodkow',path);
    assert(offers.some(o=>price(s,o)===0),id+' bez bezpłatnej odpowiedzi');
    assert(opts.length>=1,id+' '+path+' '+opts.map(o=>o.key));
    for(const o of opts){
     seen.add(id+':'+o.key);
     if(price(s,o)||o.when.name!=='always'&&o.when.toString()!=='()=>true') (variants[id]??={})[o.key]??=path;
    }
   }
   if(verify){
    const [day,month]=ev.day.split('.').map(Number);
    const stamp=month*100+day+(month===12 && day>=14?0:1200);
    assert(stamp>=lastDay,'Niezgodne daty '+id+' '+path);lastDay=stamp;
    assert.equal(Object.values(seats(s)).reduce((x,y)=>x+y),460);
    assert.equal(Object.values(s.poll).reduce((x,y)=>x+y),1000);
    for(const [club,p] of Object.entries(s.poll))if(club!=='inni')assert.equal(p>0,!!seats(s)[club],club+' '+path);
    for(const k of Object.keys(s.n))if(s.n[k]===null){
     if(!seenLoss[k]){seenLoss[k]=id;assert.equal(id,'spor'+k+id[5]+'Wynik')}
     assert(!guaranteed(s,k)&&!s.ready[k]);
    }
    if(s.g!==lastG)assert.equal(ev.tag,'Rada Ministrów');
    assert(!JSON.stringify(resolve(ev.body,s)||'').includes('undefined'),id);
    assert(!s.votes.some(x=>x.total>460));
    if(id==='minister')assert.equal(s.votes[0].total,f.minister?231:230);
    if(id==='sukcesja')assert.equal(Math.max(...s.votes.map(x=>x.total))>=231,!f.A);
   }
   lastG=s.g;
   if(type==='end')break;
   let ix=type==='meeting'?(attempt%3===0?0:index(opts.length)):type==='news'?0:attempt<2?Math.min(opts.length-1,attempt):index(opts.length);
   if(attempt===2){
    const select=opts.findIndex(o=>municipal.includes(o.key));
    ix=select<0?0:select;
   }
   if(type==='meeting')m++;
   if(type==='decision'&&attempt%5===3&&opts.some(o=>o.key.startsWith('pros')))ix=opts.findIndex(o=>o.key.startsWith('pros'));
   const due=price(s,opts[ix]),cash=s.cash;
   path+=offers.findIndex(o=>o.key===opts[ix].key).toString(36);step(s,opts[ix]);
   if(verify){
    const earned=type==='decision'&&id!=='final'&&(s.count+s.forced)%finances.period===0?finances.income:0;
    assert.equal(s.cash,Math.min(finances.limit,cash-due+earned));
    assert(s.cash>=0&&s.cash<=finances.limit);
    assert.equal(s.records.reduce((v,r)=>v+r.amount,finances.start),s.cash);
   }
  }
  const f=s.f;
  minimum=Math.min(minimum,s.count);maximum=Math.max(maximum,s.count);
  counts[s.route].push(s.count);tally+=s.count;
  byEnd[s.end]??=path;
  if(offerAt>=0&&f.prosTrzynastu&&f.trzynastu&&s.final.votes.find(v=>v.id==='trz').yes){
   const other=path.slice(0,offerAt)+'1'+path.slice(offerAt+1),t=readGame(other)?.s;
   if(t?.end&&t.f.naszTermin&&s.final.total-t.final.total===13){
    witness('glosy13',path);witness('bez13',other);
    if(f.win&&!t.f.win){witness('decydujace13',path);witness('przegrana13',other)}
   }
  }
  if(verify){
   assert.equal(s.final.votes.reduce((t,v)=>t+v.n,0),460);
   assert.equal(s.final.total,Object.values(s.final.ledger).reduce((t,v)=>t+v,0));
   assert.equal(f.win,s.final.total>=231);
   assert.equal(f.win,forecast(s,!!f.sto).total>=231);
   if(attempt%50===0)assert.deepEqual(s,readGame(path).s);
  }
  for(const key of ['otwarta','rozpadZL','pp','td','pozna','trzask','ro','zdrada','poufne','braunGora','slaby','prosRaz','srP','upadek','prosWies','prosNN','prosTrz','protokol'])if(f[key])witness(key,path);
  if(f.rozpadZL&&f.post)witness('rozpad54',path);
  if(f.rozpadZL&&!f.post)witness('rozpad39',path);
  if(f.B)witness(f.unia?'B-UN':'B-KF',path);
  if(f.C&&party(s,'bos')==='PdR')witness('C-RN',path);
  if(f.C&&party(s,'prez')==='PdR')witness('C-PS',path);
  if(f.td&&!f.duet)witness('samodzielnePSL',path);
  if(!f.gminy&&!f.osobno&&!f.duet&&!f.samodzielna)witness('bezCentrum',path);
  if(!Object.values(s.n).includes(null))witness('bezRozlamu',path);
  for(const k of 'lkps'){
   if(f['spor'+k+'1Nie'])witness(k+'1',path);
   if(f['spor'+k+'1Tak']&&f['spor'+k+'2Nie'])witness(k+'2',path);
  }
 }
 const missing=calendar.filter(ev=>!(ev.id in paths)).map(ev=>ev.id);
 const options=calendar.flatMap(ev=>(ev.options||[]).map(o=>ev.id+':'+o.key));
 const missed=options.filter(key=>!seen.has(key));
 const summary={n,scenes:Object.keys(paths).length,choices:seen.size,minimum,maximum,average:(tally/n).toFixed(1),missing,missed,
  routes:Object.entries(counts).map(([k,a])=>[k,a.length,Math.min(...a),Math.max(...a)]),ends:Object.keys(byEnd).sort(),goals:Object.keys(goals)};
 if(verify)console.log(summary);
 return {paths,byEnd,variants,goals,summary};
}
if(require.main===module)module.exports(require('./zbuduj_26.cjs'),Number(process.argv[2])||2000,true);

