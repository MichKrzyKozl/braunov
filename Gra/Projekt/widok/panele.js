const funds=['załamanie','recesja','przestoje','spowolnienie','stabilna','ożywienie','wzrost','dobra','rozkwit'];
function economy(g){
 const tone=v=>v<0?'bad':v>0?'good':'warn';
 const ticks=funds.map((_,i)=>'<span class="'+tone(i-4)+(i===g+4?' now':'')+'"></span>').join('');
 return '<section class="economy"><h2>Gospodarka</h2><strong class="'+tone(g)+'">'+funds[g+4]+'</strong><div class="cycle" aria-hidden="true">'+ticks+'</div></section>';
}
// Następcy klubów zajmują miejsce poprzedników na liście partnerów KO.
const partners=['PL','POt','WD','PSL','NL','PaP','ZL','R','PP','SR','CH','RP','PS','NN','KF','PdR','RN','UN','N','KKP'];
const relationTone={'dobre':'good','rozmowy':'warn','ostrożne':'warn','chłodne':'bad','napięte':'bad','wrogie':'bad'};

function impact(old,next,story=false,event=false){
 const rows=[];
 function arrow(name,d,inverse=false){
  if(!d)return;
  const good=(d>0)!==inverse;
  rows.push('<span><strong class="'+(good?'good':'bad')+'" aria-label="'+(d>0?'Wzrost':'Spadek')+'">'+(d>0?'↑':'↓')+'</strong>'+paint(name)+'</span>');
 }
 arrow('Gospodarka',next.g-old.g);
 for(const k in frakcje)if(old.n[k]!=null&&next.n[k]!=null)
  arrow('Niezadowolenie · '+frakcje[k],next.n[k]-old.n[k],true);
 const scale=['wrogie','napięte','chłodne','ostrożne','rozmowy','dobre'];
 for(const k of partners)if(old.clubs[k]&&next.clubs[k])
  arrow('Relacje · '+parties[k][0],scale.indexOf(relation(next.f,k))-scale.indexOf(relation(old.f,k)));
 if(story)rows.push('<span class="story">Istotne fabularnie</span>');
 return rows.length?'<span class="impact'+(event?' event':'')+'">'+rows.join('')+'</span>':'';
}

function choice(url,text,hint){
 return '<a class="choice'+(hint?' hinted':'')+'" href="#gra/'+url+'">'+text+hint+'</a>';
}
// Widok panelu nie jest decyzją i nie należy do zapisu kampanii.
let activeSide='party';
function aside(s){
 const f=s.f,mine=party(s,'ko'),num=seats(s);
 const ids=Object.keys(num).sort((a,b)=>num[b]-num[a]);
 const polls=ids.slice().sort((a,b)=>s.poll[b]-s.poll[a]).concat('inni');
 const relations=partners.filter(k=>k!==mine&&num[k]>0).map(k=>{
  const state=relation(f,k);
  return line(compactInk(k),'<i class="'+relationTone[state]+'">'+state+'</i>');
 }).join('');
 const status=f.win?'Większość parlamentarna':f.stol&&!f.ujawniamy?'Opozycja przy stole Pałacu':f.fotel&&!f.kolegium?'Opozycja z prawem weta':'W opozycji';
 const partyInfo='<strong>'+compactInk(mine)+'</strong><br><i>'+status+'</i><span class="info">Przywództwo partii</span>'+
  (f.trzask?'Rafał Trzaskowski':'Donald Tusk')+(f.ro?'<br><i>Pod kontrolą komitetów</i>':'')+wallet(s)+
  '<h2>Nastroje frakcji</h2>'+Object.entries(frakcje).map(([k,v])=>line(v,mood(s.n[k]))).join('')+
  '<h2>Relacje z partiami</h2>'+relations+(f.td?'<p class="tiny">'+paint('Trzecia Droga')+' • dwa odrębne kluby</p>':'')+economy(s.g);
 const polling='<h2>Poparcie partii</h2>'+polls.map(k=>line(compactInk(k),(s.poll[k]/10).toFixed(1).replace('.',',')+'%')).join('')+
  '<h2>Sejm XI kadencji</h2><div class="bar" aria-hidden="true">'+ids.map(k=>'<b style="background:'+parties[k][1]+';flex:'+num[k]+'"></b>').join('')+'</div>'+
  ids.map(k=>line(compactInk(k),mandates(num[k]))).join('')+line('Ogółem',mandates(460));
 const tabs=[['party','Partia i relacje',partyInfo],['polls','Sondaże i Sejm',polling]];
 const controls=tabs.map(([key,title])=>'<button type="button" role="tab" data-side="'+key+'" id="tab-'+key+'" aria-controls="view-'+key+'" tabindex="'+(activeSide===key?0:-1)+'" aria-selected="'+(activeSide===key)+'">'+title+'</button>').join('');
 const views=tabs.map(([key,,body])=>'<div role="tabpanel" id="view-'+key+'" aria-labelledby="tab-'+key+'" tabindex="0"'+(activeSide===key?'':' hidden')+'>'+body+'</div>').join('');
 return [panel('<h2>'+date(s)+'</h2><div class="sideTabs" role="tablist" aria-label="Informacje o partiach">'+controls+'</div>'+views,'side stats'),panel(cabinet(s),'side cabinet')];
}
function selectSide(key){
 activeSide=key;
 for(const tab of screenEl.querySelectorAll('.sideTabs [role="tab"]')){
  const on=tab.dataset.side===key;
  tab.setAttribute('aria-selected',String(on));
  tab.tabIndex=on?0:-1;
  document.getElementById(tab.getAttribute('aria-controls')).hidden=!on;
  if(on)tab.focus({preventScroll:true});
 }
}
screenEl.addEventListener('click',event=>{
 const tab=event.target.closest('.sideTabs [role="tab"]');
 if(tab)selectSide(tab.dataset.side);
});
screenEl.addEventListener('keydown',event=>{
 const tab=event.target.closest('.sideTabs [role="tab"]');
 if(!tab||!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;
 event.preventDefault();
 selectSide(event.key==='Home'?'party':event.key==='End'?'polls':tab.dataset.side==='party'?'polls':'party');
});
