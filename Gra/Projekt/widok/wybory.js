// Jeden format dla wybranych list, bieżących klubów i głosowań.
function chamberGroups(s){
 const totals=seats(s);
 return Object.keys(totals).filter(k=>totals[k]>0).sort((a,b)=>{
  const rank=k=>seatOrder.includes(k)?seatOrder.indexOf(k):seatOrder.length;
  return rank(a)-rank(b);
 }).map(id=>({id,seats:totals[id],name:names(id),color:parties[id][1],player:id===party(s,'ko')}));
}
function presidentialBreakdown(s){
 const result=new Map();
 for(const [unit,[n,first]] of Object.entries(units)){
  if(party(s,unit)!=='PdR')continue;
  const [id,label]=unit==='mor'&&!s.f.rp?['PS','PiS']:(presidentialOrigins[unit]||[first,names(first)]);
  const entry=result.get(id)||{id,label,n:0};
  entry.n+=n;result.set(id,entry);
 }
 return [...result.values()].sort((a,b)=>b.n-a.n);
}
function plot(groups,label,number=chamberSize,caption='mandatów'){
 const data=groups.filter(g=>g.seats>0).map(g=>({...g,outline:g.player?'#fff5dc':g.id==='PS'||g.id==='RN'?'#77859e':'none'}));
 if(data.reduce((a,g)=>a+g.seats,0)!==chamberSize)throw Error('Niepełny skład Sejmu');
 const encoded=encodeURIComponent(JSON.stringify(data));
 return '<div class="chamberPlot"><svg role="img" aria-label="'+escape(label)+'" viewBox="-2 -2 504 254" data-chamber="'+encoded+'"></svg>'+
  '<div class="seatLabel" aria-hidden="true"><b>'+number+'</b>'+(caption?'<small>'+caption+'</small>':'')+'</div></div>';
}
const percent100=n=>(n/100).toFixed(2).replace('.',',')+'%';
function changeLabel(value,percent=false){
 if(value==null)return '<span class="neutral">—</span>';
 if(!value)return '<span class="neutral">0</span>';
 const digits=percent?Math.abs(value/100).toFixed(2).replace('.',','):Math.abs(value);
 return value>0?'<span class="good">▲ '+digits+'</span>':'<span class="bad">▼ '+digits+'</span>';
}
function swatch(id){
 return '<i class="swatch" aria-hidden="true" style="background:'+parties[id][1]+'"></i>'+compactInk(id);
}
function electionResults(){
 const state=fresh(),byParty=seats(state),groups=chamberGroups(state);
 const rows=election2027.map(([id,v,past])=>{
  const n=byParty[id]||0;
  return '<tr data-list="'+id+'"'+(n?' tabindex="0"':'')+'><th scope="row">'+swatch(id)+'</th><td>'+percent100(v)+'</td><td>'+
   changeLabel(past?v-past[0]:null,true)+'</td><td>'+n+'</td><td>'+changeLabel(past?n-past[1]:null)+'</td></tr>';
 }).join('');
 const right=byParty.PS+byParty.KF+byParty.KKP,left=chamberSize-right;
 return panel(caps('Październik 2027　·　XI kadencja')+'<h1>Wybory do Sejmu</h1>'+
  '<div class="chamberBoard">'+plot(groups,'Podział mandatów po wyborach do Sejmu')+
  '<table class="returns"><thead><tr><th>Lista</th><th>Głosy</th><th>Zmiana</th><th>Mandaty</th><th>Zmiana</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
  '<p class="tiny">Zmiana względem 2023 r. w punktach procentowych i mandatach. Kreska oznacza brak porównania. Składy list uległy zmianie.</p>'+
  '<div class="night">'+para('Cztery lata temu PiS zajęło pierwsze miejsce, a my utworzyliśmy rząd. Tym razem pierwsze miejsce przypadło nam.')+
  para('Z PSL, Polską 2050, Nową Lewicą i Razem mamy '+left+' mandatów. Do większości brakuje nam '+(majority-left===13?'trzynastu':majority-left)+'. PiS i Konfederacja mają razem '+(byParty.PS+byParty.KF)+'. Dopiero z KKP uzyskują '+right+'.')+
  '<a class="choice" href="#prolog1">Oddajemy władzę.　→</a></div>','electionNight');
}
function liveChamber(s){
 const groups=chamberGroups(s),origins=presidentialBreakdown(s);
 const share=n=>(100*n/chamberSize).toFixed(1).replace('.',',')+'%';
 const rows=groups.map(g=>'<tr data-list="'+g.id+'" tabindex="0"><th scope="row">'+swatch(g.id)+'</th><td>'+g.seats+'</td><td>'+share(g.seats)+'</td></tr>'+
  (g.id==='PdR'?origins.map(o=>'<tr class="sublist" data-list="PdR"><th scope="row">'+ink(o.id,o.label)+'</th><td>'+o.n+'</td><td>'+share(o.n)+'</td></tr>').join(''):'')).join('');
 return '<div class="chamberBoard block">'+caps('Skład Sejmu　·　'+dateFull(calendar[s.i].day))+plot(groups,'Kluby po zmianach w Sejmie')+
  '<table class="returns live"><thead><tr><th>Klub</th><th>Mandaty</th><th>% Sejmu</th></tr></thead><tbody>'+rows+'</tbody></table></div>';
}
function divisionChart(v){
 const n=v.total,others=chamberSize-n;
 const groups=Object.entries(votingColumns).map(([id,[name,color]])=>({id,name,color,seats:id==='yes'?n:others}));
 const label='Głosowanie. Za '+n+', pozostali '+others+', wymagane do większości '+majority+'.';
 return '<div class="divisionChart" title="'+label+'">'+plot(groups,label,n+' / '+majority,'')+'</div>';
}
function eventChamber(s){
 const id=calendar[s.i].id;
 if(id==='kongres')return communityResults(s.izba);
 if(id==='prawica')return liveChamber(s);
 if(id==='minister'||id==='koniec')return divisionChart(s.votes[0]);
 return '';
}

// Konfiguracja jak w election_1928.scene.dry. Losowane przez bibliotekę czasy
// lotu dotyczą wyłącznie grafiki. Skład Sejmu pochodzi z bieżącego zapisu.
function drawChamber(svg,animate){
 const groups=JSON.parse(decodeURIComponent(svg.dataset.chamber));
 const parliament=d3.parliament().width(500).height(500).innerRadiusCoef(.4);
 parliament.enter.fromCenter(animate).smallToBig(animate);
 parliament.exit.toCenter(false).bigToSmall(true);
 parliament.update.animate(false);
 d3.select(svg).datum(groups).call(parliament);
 const board=svg.closest('.chamberBoard');
 if(!board)return;
 const seatLabel=board.querySelector('.seatLabel'),counter=seatLabel.querySelector('b'),caption=seatLabel.querySelector('small');
 const rows=board.querySelectorAll('[data-list]');
 const dots=svg.querySelectorAll('circle');
 let current;
 function highlight(id){
  if(current===id)return;
  current=id;
  const group=groups.find(g=>g.id===id);
  counter.textContent=group?group.seats:chamberSize;
  caption.textContent=group?(shortLabels[id]||group.name):'mandatów';
  for(const dot of dots)dot.classList.toggle('mutedSeat',!!group&&!dot.classList.contains(id));
  for(const row of rows)row.classList.toggle('selectedList',!!group&&row.dataset.list===id);
 }
 for(const row of rows){
  for(const evt of ['pointerenter','focus'])row.addEventListener(evt,()=>highlight(row.dataset.list));
  for(const evt of ['pointerleave','blur'])row.addEventListener(evt,()=>highlight(null));
 }
 svg.addEventListener('pointerover',e=>highlight(e.target.__data__?.party?.id));
 svg.addEventListener('pointerleave',()=>highlight(null));
}
let chamberObserver;
function mountChambers(){
 if(typeof d3==='undefined')return;
 bindCommunityCharts();
 chamberObserver?.disconnect();
 const plots=screenEl.querySelectorAll?.('svg[data-chamber],svg.izbaHorseshoe')||[];
 if(!plots.length)return;
 const animate=!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 if(animate)for(const svg of plots)if(svg.classList.contains('izbaHorseshoe')){
  d3.select(svg).selectAll('.izbaSeat').attr('transform','scale(0)');
 }
 function draw(svg){
  if(svg.classList.contains('izbaHorseshoe')){
   if(animate)animateHorseshoe(svg);
  }else drawChamber(svg,animate);
 }
 if(!animate||!window.IntersectionObserver){
  for(const svg of plots)draw(svg);
  return;
 }
 chamberObserver=new IntersectionObserver((entries,observer)=>{
  for(const item of entries)if(item.isIntersecting&&item.target.isConnected){
   observer.unobserve(item.target);
   draw(item.target);
  }
 },{threshold:.12});
 for(const svg of plots)chamberObserver.observe(svg);
}
