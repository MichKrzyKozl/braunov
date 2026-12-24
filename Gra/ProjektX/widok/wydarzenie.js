function wallet(s){
 const left=untilIncome(s),due=left===1?'po następnym stanowisku':'za '+left+' stanowiska';
 const history=s.records.slice().reverse().map(r=>line(r.day+' · '+r.reason,(r.amount>0?'+':'')+r.amount)).join('');
 return '<details class="money"><summary>Budżet partii: '+s.cash+'</summary><div class="tiny">'+
 (s.end||calendar[s.i].id==='final'?'Koniec rozliczeń':'Składki +1 · '+due)+history+line('Na początku',finances.start)+'</div></details>';
}
function paidChoice(s,o,url,label){
 const charge=expense(s,o);
 if(!charge)return choice(url,label,preview(s,o));
 const [cost,why]=charge;
 const costLine='<small class="fee">'+paint(why)+' · −'+cost+' z budżetu</small>';
 if(!affordable(s,o))return '<div class="choice unavailable" aria-disabled="true">'+label+costLine+
  '<i>Brakuje '+(cost-s.cash)+' w budżecie partii.</i></div>';
 return choice(url,label+costLine,preview(s,o));
}
function preview(s,o){
 const copy=JSON.parse(JSON.stringify(s));
 execute(copy,o);
 const delta=impact(before(s),before(copy),!o.effects);
 return delta||'<span class="impact"><span class="story">Istotne fabularnie</span></span>';
}
function meetingUI(s,path,selected){
 const keys=Object.keys(advisors).filter(k=>retained(s,k)),opts=available(s);
 const active=keys.includes(selected)?selected:keys.find(k=>!(s.ready[k]>s.round))||keys[0];
 const roster=keys.map(k=>{
  const a=advisors[k],busy=s.ready[k]>s.round,delegate=k==='s'&&s.f.trzask;
  return '<a href="#gra/'+path+'~'+k+'" style="--tint:'+a.color+'" class="advisor'+(busy?' away':'')+(active===k?' chosen':'')+'">'+
   '<span class="portrait"><img src="fotografie/'+(delegate?'sejm-chamber':a.photo)+'.jpg" alt=""></span><b>'+(delegate?'Delegacja<br>regionów':a.name.replace(' ','<br>'))+'</b><small>'+frakcje[k]+'</small><i class="'+(busy?'warn':'good')+'">'+(busy?'W delegacji':'Do dyspozycji')+'</i></a>';
 }).join('');
 const a=advisors[active],jobs=opts.map((o,i)=>{
  if(![active,active.toUpperCase(),a.press].includes(o.key))return '';
  const desc=o.key===active?'Zmniejszy niezadowolenie frakcji.':o.key===a.press?'Poprawi poparcie naszego klubu kosztem środowiska PiS.':a.detail;
  return paidChoice(s,o,saveStep(path,calendar[s.i],o),'<b>'+paint(o.label)+'</b><small>'+paint(desc)+'</small>');
 }).join('');
 return para('Możemy powierzyć jedno zadanie. Po jego wykonaniu doradca będzie zajęty przez dwie kolejne narady.')+
  '<div class="roster">'+roster+'</div><div class="briefing"><h3>'+frakcje[active]+' · '+mood(s.n[active])+'</h3>'+(jobs||para('Trwają prace nad poprzednim zleceniem.'))+'</div>'+
  '<div class="archive"><a class="skip" href="#gra/'+saveStep(path,calendar[s.i],{key:'-'})+'">Zakończ naradę bez zlecenia →</a></div>'+
  details('Poręczenia frakcji',Object.keys(advisors).map(k=>line(frakcje[k],!retained(s,k)?'po rozłamie':guaranteed(s,k)?'zawarte':'bez umowy')).join('')+para('Odejście frakcji oznacza utratę doradcy i jego poręczenia.'));
}
function paragraphs(s){
 const body=resolve(calendar[s.i].body,s);
 return Array.isArray(body)?body:body?[body]:[];
}
function sections(items,tail,reveal=''){
 const blocks=[''],questions=[];
 for(const text of items){
  if(text.startsWith('?')){questions.push(text.slice(1));blocks.push('')}
  else blocks[blocks.length-1]+=prose(text);
 }
 let html=blocks.pop()+tail;
 while(blocks.length){
  const n=blocks.length;
  html=blocks.pop()+'<button type="button" class="choice" aria-controls="part-'+n+'">'+paint(questions.pop())+'</button><div class="passage" id="part-'+n+'" hidden tabindex="-1">'+(n===1?reveal:'')+html+'</div>';
 }
 return html;
}
function play(url){
 const [saved,selected]=url.split('~'),result=readCampaign(saved);
 if(!result)return panel('<h1>Niepełny zapis</h1>'+link('gra','Wróć do początku X'));
 const path=saved.slice(0,result.blockedAt??saved.length);
 const {s,journal}=result,ev=calendar[s.i],opts=available(s),[left,right]=aside(s);
 cue=score(s);
 const mismatch=result.blockedAt==null?'':para('W tym zapisie zabrakło środków na kolejny krok. Wracamy do ostatniego możliwego stanowiska.');
 const info=mismatch;
 let tail=s.votes.map(v=>voteHtml(v,s)).join('')+impact(s.before,before(s),false,true);
 let title=resolve(ev.title,s),body;
 if(ev.type==='meeting')body=info+meetingUI(s,path,selected);
 else if(s.end){
  title=endings[s.route][+s.end[1]-1];
  body=eventChamber(s)+endingText(s).map(para).join('')+tail+details('Głosy posłów i warunki',forecastHtml(s.final))+paths28(s)+
   '<div class="notes">'+para('Decyzje z wyborem · '+s.count+'　 W tym prośby · '+s.requests)+para('Jedna możliwa odpowiedź · '+s.forced+'　 Narady · '+s.round)+'</div>'+
   '<div class="actions">'+link('osiagniecia','Osiągnięcia')+link('wybory','Nowa rozgrywka')+link('gra/'+previousPath(path),'Wróć do głosowania')+'</div>';
 }else{
  if(ev.id==='final')tail+=details('Szacunek klubu przed głosowaniem',[true,false].map(short=>{
   const v=forecast(s,short);
   return '<h3>'+(short?'Sto dni':'Pełna kadencja')+' · '+v.total+' za</h3>'+forecastHtml(v);
  }).join(''));
  if(ev.type==='decision')tail+='<div class="block">'+(legal(s).length===1?caps('Jedyne możliwe stanowisko'):'')+
   decisionRows(s,path,opts)+'</div>';
  else tail+=choice(saveStep(path,ev,opts[0]),nextCaption(s)||({wotum:'Pierwsze decyzje premiera →',minister:'Odpowiedź Brauna →',sukcesja:'Stanowisko lewicy →'})[ev.id]||'Dalej →','');
  const photo=illustration(s),inCongress=ev.id==='kongres';
  body=info+(inCongress?'':photo)+eventChamber(s)+sections(paragraphs(s),tail,inCongress?photo:'');
 }
 const tag=paint(ev.type==='decision'&&s.f.ro?'Ruch Obywatelski':ev.tag);
 const mid=panel(caps(tag+'　·　'+dateFull(ev.day))+'<h1>'+paint(title)+'</h1>'+body+
  '<div class="progress"><i style="width:'+Math.round(100*(s.i+1)/calendar.length)+'%"></i></div>'+
  '<div class="archive">'+(path?link('gra/'+previousPath(path),'← Cofnij'):'<span></span>')+'<span>Podjęte decyzje · '+s.count+'</span></div>'+
  (journal.length?historyLinks(journal):'')+'<p class="tiny">Adres strony zawiera przebieg gry. Zapisz go w zakładkach, żeby tu wrócić.</p>','scene'+(ev.type==='meeting'?' council':''));
 return '<div class="layout">'+left+mid+right+'</div>';
}
