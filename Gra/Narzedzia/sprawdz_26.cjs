const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.resolve(__dirname,'../Scenariusz',f),'utf8').replaceAll('\r','');
const nine=process.argv.includes('--ix'),eight=nine||process.argv.includes('--viii'),edition=nine?'IX':eight?'VIII':'VII';
const game=require(nine?'./zbuduj_28.cjs':eight?'./zbuduj_27.cjs':'./zbuduj_26.cjs'),page=read(nine?'28-Rok-IX.html':eight?'27-Rok-VIII.html':'26-Rok-VII.html');
assert(page.includes(game),'Przebuduj '+edition);
if(!nine)assert(page.includes(read('21-Rok.html').split('<style>')[1].split('</style>')[0]));
const screen={dataset:{},focus(){},addEventListener(k,fn){const prior=this[k];this[k]=prior?(e)=>{prior(e);fn(e)}:fn}};
const topics=['guide-ko','guide-vote','guide-state'].map(id=>({id,getAttribute:()=>id,setAttribute(){},addEventListener(k,fn){this[k]=fn}}));
const blocks={screen,musicToggle:{setAttribute(){}},guide:{querySelectorAll:()=>topics,querySelector:()=>({}),addEventListener(){},showModal(){this.open=true}},
 openGuide:{addEventListener(k,fn){this[k]=fn}}};
topics.forEach(t=>blocks[t.id]={});
const ctx=vm.createContext({window:{scrollTo(){},addEventListener(){},innerHeight:900},location:{hash:'#gra'},document:{
 getElementById:id=>blocks[id],querySelectorAll:()=>[],querySelector:()=>null}});
const run=code=>vm.runInContext(code,ctx);
run(page.split('<script>')[1].split('</script>')[0]);
const go=hash=>{
 ctx.location.hash='#'+hash;run('render()');
 const view=screen.innerHTML;
 assert(!/undefined|\bNaN\b|\[object Object\]|Niepełny zapis/.test(view),hash);
 for(const [,file] of view.matchAll(/<img [^>]*src="([^"]+)"/g))assert(fs.existsSync(path.resolve(__dirname,'../Scenariusz',file)),file);
 return view;
};
assert.match(screen.innerHTML,/242 głosy za/);
for(const hash of ['start','reguly','zmiany','tekst','zrodla',...Array.from({length:6},(_,i)=>'prolog'+(i+1))])assert(go(hash).length>150);
const demos=run('demos');
const files=Object.values(run('soundtrack')).map(t=>t.file);
assert.deepEqual(files.sort(),['Backroom_Deal.ogg','Nation_building.mp3','brygada.ogg','szara-piechota.mp3','warszawa.ogg']);
assert(!/op28-|polonez\.ogg|ase\.ogg|marsz\.ogg|fortepian\.mp3|chor\.ogg|Chopin|Grieg/i.test(page));
const checkMusic=()=>assert(run('Object.hasOwn(soundtrack,cue)'));
for(const h of ['start','prolog1','prolog2','prolog3','prolog4','prolog5','prolog6']){go(h);checkMusic()}
for(const [id,p] of Object.entries(demos.paths)){
 const html=go('gra/'+p);
 checkMusic();
 assert.equal(run("calendar[readGame('"+p+"').s.i].id"),id);
 assert.equal((html.match(/panel side/g)||[]).length,2);
 if(nine){
  assert(html.includes('class="sideTabs"')&&html.includes('class="share"'));
  assert(!html.includes('courtOpen')&&!html.includes('Wpływy i cele'));
  assert(!html.includes('Stanowisko KO')&&!html.includes('<figcaption>')&&!html.includes(' pkt'));
  const court=html.split('<section class="panel side cabinet">')[1];
  assert(court.includes('Karol Nawrocki')&&court.includes('Wpływ:'));
  assert.equal((court.match(/<em>Cel:<\/em>/g)||[]).length,1+(court.match(/<article>/g)||[]).length);
  assert(!court.includes('undefined'));
  for(const [,file] of court.matchAll(/<img [^>]*src="([^"]+)"/g))assert(fs.existsSync(path.resolve(__dirname,'../Scenariusz',file)),file);
  if(id.startsWith('lipiec'))assert(court.includes(({lipiecA:'Premier · Grzegorz Braun',lipiecB:'Premier · Krzysztof Bosak',lipiecC:'Premier · Jan Wolski'})[id]));

 }
 assert(html.includes('Budżet partii'),id);
 if(id!=='koniec')assert(html.includes('href="#gra/'+p),id);
 if(id.startsWith('rada')&&id.includes('.'))go('gra/'+p+'~l');
}
if(nine){
 assert(go('losy').includes('Losy partii'));
 assert(go('otoczenie').includes('Premier · Grzegorz Braun'));
 const opening=go('gra');
 assert(opening.includes('>KKP</span>')&&!opening.includes('>Konfederacja Korony Polskiej</span>'));
 assert(opening.includes('aria-labelledby="tab-polls" tabindex="0" hidden'));
 const tabs=['party','polls'].map(side=>({dataset:{side},getAttribute:()=> 'view-'+side,setAttribute(k,v){this[k]=v},focus(){this.focused=true}}));
 blocks['view-party']={hidden:false};blocks['view-polls']={hidden:true};
 screen.querySelectorAll=()=>tabs;
 screen.querySelector=()=>null;
 screen.click({target:{closest:q=>q.includes('sideTabs')?tabs[1]:null}});
 assert.equal(tabs[1]['aria-selected'],'true');
 assert(blocks['view-party'].hidden&&!blocks['view-polls'].hidden);
 assert(go('gra/0').includes('aria-labelledby="tab-party" tabindex="0" hidden'));
 screen.keydown({target:{closest:()=>tabs[1]},key:'ArrowLeft',preventDefault(){}});
 assert(!blocks['view-party'].hidden&&blocks['view-polls'].hidden);
 assert.equal(run('activeSide'),'party');
 assert(opening.includes('color:#1A2973">PiS</span>'));
 assert(opening.includes('31,5%')&&opening.includes('100%'));
 assert(run("ink('RN')").includes('color:#0B6037'));
 assert(run("ink('KKP','Katoliccy związkowcy')").includes('>Katoliccy związkowcy</span>'));
 assert(run("paint('Konfederacji Korony Polskiej')").includes('>KKP</span>'));
}
const rail=go('kolej');
for(const id of ['part-1','part-2']){
 assert(rail.includes('aria-controls="'+id+'"'));
 blocks[id]={hidden:true,focus(){},getBoundingClientRect:()=>({top:0,bottom:200})};
 screen.click({target:{closest:q=>q===(nine?'button.choice[aria-controls]':'button[aria-controls]')?({remove(){},getAttribute:()=>id}):null}});
 assert(!blocks[id].hidden);
}
blocks.openGuide.click();topics[1].click();assert(blocks.guide.open&&!blocks['guide-vote'].hidden);
assert.equal(screen.innerHTML,rail);
assert.equal(run('activated'),false);
for(const p of Object.values(demos.byEnd)){
 assert(go('gra/'+p).includes('Wróć do głosowania'));
 checkMusic();
}
for(const p of Object.values(demos.goals))go('gra/'+p.slice(0,-1));
const {readGame,calendar,available,step,party,seats,legal,price}=run('({readGame,calendar,available,step,party,seats,legal,price})');
const locked=demos.goals.brakSrodkow;
const failed=readGame(locked).s;
const slot=available(failed).findIndex(o=>price(failed,o)>failed.cash);
assert(slot>=0);
const denied=locked+slot.toString(36);
const low=go('gra/'+locked);
assert(low.includes('Brakuje ')&&low.includes('aria-disabled="true"'));
assert(!low.includes('href="#gra/'+denied+'"'));
assert.equal(readGame(denied).blockedAt,locked.length);
assert.deepEqual(failed,readGame(denied).s);
assert.throws(()=>step(failed,available(failed)[slot]),/Brak środków/);
assert.deepEqual(failed,readGame(locked).s);
assert(legal(failed).some(o=>!price(failed,o)));
for(const [id,track] of [['wotum','backroom'],['miasta','nation'],['dowod','backroom'],['kandydaci','backroom'],['latoB','piechota'],['ustrój','nation']]){
 go('gra/'+demos.paths[id]);assert.equal(run('cue'),track,id);
}
for(const file of files){
 const audio=fs.readFileSync(path.resolve(__dirname,'../Scenariusz/muzyka',file));
 assert(audio.length>1000000);
 assert(audio.subarray(0,4).toString().startsWith(file.endsWith('ogg')?'OggS':'ID3')||file.endsWith('.mp3')&&audio[0]===255&&(audio[1]&224)===224);
}
// Odtwarzacz testowy nie używa urządzenia dźwiękowego.
const played=[];
Object.assign(ctx,{performance:{now:()=>0},requestAnimationFrame:cb=>cb(1200),cancelAnimationFrame(){},
 Audio:class{
  constructor(file){this.file=file;this.paused=true}
  play(){this.paused=false;played.push(this.file);return Promise.resolve()}
  pause(){this.paused=true}
 }});
blocks.musicToggle.onclick();
go('gra/'+demos.paths.dowod);
go('gra/'+demos.paths.antena);
assert.deepEqual(played,['muzyka/Nation_building.mp3','muzyka/Backroom_Deal.ogg']);
blocks.musicToggle.onclick();
assert.equal(run('playing'),null);
if(eight){
 const at=k=>readGame(demos.goals[k]).s;
 const bosak=at('przesluchanieBosaka');
 assert(bosak.f.B&&bosak.f.tylkoRzad&&!bosak.f.cech&&!bosak.f.zjazd);
 assert.match(go('bosak'),/sejm-bosak.jpg/);
 assert.equal(run('cue'),'piechota');
 blocks.musicToggle.onclick();
 assert.equal(played.at(-1),'muzyka/szara-piechota.mp3');
 go('gra/'+demos.paths.lipiecB);
 assert.equal(run('cue'),'piechota');
 blocks.musicToggle.onclick();
 assert.match(go('gra/'+demos.goals.bezNagrania),/locked27[^>]*aria-disabled="true".*Polska 2050(?:<\/span>)? nie prowadziła audycji/);
 assert.equal(at('raport231').votes[0].total,231);
 assert.equal(at('zerwanie13').f.trzynastu,false);
 for(const route of 'ABC'){
  const s=at('deklaracja'+route);
  assert(s.f.prosTrzynastu&&s.f.obietnica&&s.f.trzynastu);
 }
 const a=at('decydujace13'),b=at('przegrana13');
 assert(a.f.win&&!b.f.win&&a.f.sto&&a.f.obietnica);
 assert.equal(a.final.total-b.final.total,13);
 assert.equal(a.final.votes.filter((v,k)=>v.yes!==b.final.votes[k].yes).map(x=>x.id).join(),'trz');
 assert.equal([...demos.goals.decydujace13].filter((c,i)=>c!==demos.goals.przegrana13[i]).length,1);
 assert.match(go('umowa'),/Podpisy pod cudzym wnioskiem/);
 assert(!page.includes('VIIII'));
 console.log(edition+' · Zmieniono tylko odpowiedź z 29 X ·',a.final.total,'lub',b.final.total,'głosów');
}
// Przy pustej kasie każda dostępna ścieżka pozostawia bezpłatną odpowiedź.
const broke=readGame(nine?'00000000000030':eight?'000000003':'00000003').s;
assert.equal(broke.cash,0);
assert.equal(broke.records.filter(r=>r.amount>0).length,1);
assert.equal(calendar[broke.i].id,'kolej');
while(!broke.end){
 const o=legal(broke).find(o=>price(broke,o)===0);
 assert(o);step(broke,o);
}
if(nine)assert(broke.cash>6);else assert.equal(broke.cash,6);
const rent=demos.paths.powiat;
const startCash=readGame(rent).s.cash;
assert.equal(readGame(rent+'0').s.cash,startCash-2);
assert.equal(readGame(rent).s.cash,startCash);
assert.equal(readGame(rent+'1').s.cash,startCash);
// Każdą odpowiedź wykonaj z autentycznego zapisu sprzed tej decyzji.
let performed=0;
for(const ev of calendar)for(const o of ev.options||[]){
 const save=demos.variants[ev.id]?.[o.key]??demos.paths[ev.id];
 const s=readGame(save).s;
 const offered=available(s),index=offered.indexOf(o);
 assert(index>=0,ev.id+' '+o.key);
 const old=s.count,can=legal(s);
 assert(can.includes(o));
 step(s,o);
 assert.equal(s.count,old+Number(can.length>1));
 assert.equal(Object.values(seats(s)).reduce((a,b)=>a+b),460);
 assert.equal(Object.values(s.poll).reduce((a,b)=>a+b),1000);
 assert.deepEqual(s,readGame(save+index.toString(36)).s);
 performed++;
}
console.log('Wykonano odpowiedzi z zapisów przed decyzją:',performed);
const single=readGame(demos.goals.wymuszone).s,initial=single.count;
assert.equal(available(single).length,1);
assert(go('gra/'+demos.goals.wymuszone).includes('Jedyne możliwe stanowisko'));
step(single,available(single)[0]);
assert.equal(single.count,initial);
assert.equal(single.forced,1);
// Porównanie dwóch odpowiedzi przy identycznej historii, aż do wyniku.
function choose(s,id){
 const o=available(s).find(x=>x.key===id);
 assert(o,calendar[s.i].id+' → '+id);
 step(s,o);
}
const beforeD=demos.variants.dowod.poufne;
const protect=readGame(beforeD).s,breach=readGame(beforeD).s;
choose(protect,'poufne');choose(breach,'zdrada');
assert.equal(calendar[breach.i].id,'zerwanie');
assert(protect.f.rel.PL>breach.f.rel.PL);
assert(!protect.f.zdrada);
for(const id of ['protest','rata']){
 const s=readGame(demos.paths.kolej).s;
 const g=s.g;
 choose(s,id);assert.equal(s.g,g);
}
for(const [id,n] of [['rozpad39',25],['rozpad54',40]]){
 const s=readGame(demos.goals[id]).s;
 assert.equal(seats(s).R,14);
 assert.equal(seats(s)[party(s,'nl')],n);
}
for(const id of ['B-UN','B-KF','C-PS','C-RN','otwarta','trzask','ro','l2','k2','s2','p2']){
 const s=readGame(demos.goals[id]).s;
 assert(!(s.f.trzask&&s.f.sr));
 assert(!(s.f.td&&s.f.otwarta));
 if(id==='C-RN')assert.equal(party(s,'bos'),'PdR');
 if(id==='C-PS')assert.equal(party(s,'prez'),'PdR');
 if(id==='ro')assert.equal(party(s,'ko'),'RO');
}
for(const [k,p] of Object.entries(demos.byEnd)){
 const s=readGame(p).s;assert.equal(s.end,k);
 assert.equal(s.final.votes.reduce((sum,v)=>sum+v.n,0),460);
 if(nine){
  const html=go('gra/'+p);
  assert.equal((html.match(/data-origin=/g)||[]).length,8);
  assert.equal([...html.matchAll(/class="flow"><b>(\d+)<\/b>/g)].reduce((a,m)=>a+Number(m[1]),0),460);
  for(const [unit,steps] of Object.entries(s.roads||{}))assert.equal(steps.at(-1)[1],party(s,unit));
 }
}
for(const [id,p] of Object.entries(demos.byEnd).filter(([id])=>id.endsWith('1'))){
 for(let i=0;i<p.length;i++){
  const h=go('gra/'+p.slice(0,i));
  const next=p.slice(0,i+1);
  if(!h.includes('href="#gra/'+next+'"')){
   assert(['l','k','p','s'].some(k=>go('gra/'+p.slice(0,i)+'~'+k).includes('href="#gra/'+next+'"')),next);
  }
 }
}
console.log('OK · interfejs '+edition+' w VM, sceny, narady, przewodnik, przejścia A/B/C, ilustracje i finały');
if(!process.argv.includes('--ui')){
 const {summary,goals}=require('./proby_26.cjs')(game,3000,true);
 assert.deepEqual(summary.missing,[]);assert.deepEqual(summary.missed,[]);assert.equal(summary.ends.length,12);
 for(const id of ['rozpad39','rozpad54','ro','trzask','C-RN','C-PS','B-UN','B-KF','prosRaz','bezRozlamu','slaby','p1','p2','s1','s2','l1','l2','k1','k2'])assert(goals[id],id);
}
