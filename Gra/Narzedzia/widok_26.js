const glossary={
 'wotum zaufania':'Sejm potwierdza, że popiera powołany rząd.',
 'pełnomocnictwa':'Prawo do działania lub składania podpisów w cudzym imieniu.',
 'wotum nieufności':'Głosowanie nad odwołaniem ministra albo zastąpieniem rządu innym.',
 'Rada Ministrów':'Premier i ministrowie. Rząd prowadzi politykę państwa.',
 'Kongres Narodu':'W świecie gry jednodniowy zjazd zwołany przez prezydenta 3 maja.',
 'Izba Wspólnot':'Projekt Brauna. Delegaci organizacji mają kontrolować rządowe propozycje przed Sejmem.',
 'Cech':'Lokalne zrzeszenie rzemieślników.',
 'ratyfikacji':'Ostateczne zatwierdzenie wynegocjowanej umowy.',
 'rejestr':'Wykaz organizacji dopuszczonych przez ministra do wyboru delegatów.',
 'amnestia':'Zbiorowe zwolnienie z odpowiedzialności. W tej historii obejmuje urzędników rejestru.',
 'kolegium':'W projekcie Bosaka przedstawiciele klubów rozstrzygają o dostępie do debaty.'
};
const termPattern=new RegExp('(?<![\\p{L}])('+Object.keys(glossary).join('|')+')(?![\\p{L}])','giu');
function prose(t){
 return '<p>'+paint(t).replace(termPattern,m=>'<abbr tabindex="0" title="'+glossary[Object.keys(glossary).find(k=>k.toLowerCase()===m.toLowerCase())]+'">'+m+'</abbr>')+'</p>';
}
// W VII odtwarzacz i wykaz źródeł korzystają wyłącznie z tej listy.
const soundtrack={
 piechota:{file:'szara-piechota.mp3',name:'Szara Piechota',source:'Wersja instrumentalna · Zespół Szkół w Chojnicach',url:'https://zs-chojnice.pl/download/szara-piechota-instrumental/'},
 backroom:{file:'Backroom_Deal.ogg',name:'Backroom Deal',source:'The New Order Official Soundtrack · materiały Dynamic Social Democracy',loop:true},
 nation:{file:'Nation_building.mp3',name:'Nation Building',source:'The New Order Official Soundtrack · materiały Dynamic Social Democracy',loop:true},
 warszawa:{file:'warszawa.ogg',name:'Warszawianka 1905',source:'Jan Stern',url:'https://commons.wikimedia.org/wiki/File:Jan_Stern_-_Warszawianka_1905.ogg'},
 brygada:{file:'brygada.ogg',name:'My, Pierwsza Brygada',source:'Eugeniusz Mossakowski i chór Wacława Lachmana',url:'https://commons.wikimedia.org/wiki/File:Eugeniusz_Mossakowski,_Chór_Waclawa_Lechmana_-_My_Pierwsza_Brygada.ogg'}
};
function musicCredits(){
 return '<h2>Muzyka</h2>'+Object.values(soundtrack).map(t=>'<p>'+(t.url?'<a href="'+t.url+'">'+t.name+'</a>':'<b>'+t.name+'</b>')+' · '+t.source+'</p>').join('');
}
let renderedHash='';
function syncMusic(){
 toggle.textContent=enabled&&activated?'Wycisz muzykę':'Włącz muzykę';
 toggle.setAttribute('aria-pressed',String(enabled&&activated));
 const n=enabled&&activated&&soundtrack[cue]?cue:0;
 if((playing?.track||0)===n)return;
 if(playing)fade(playing,0);
 playing=null;
 if(!n)return;
 const t=soundtrack[n];
 if(!voices.has(n)){
  const a=new Audio('muzyka/'+t.file);
  a.track=n;
  a.loop=!!t.loop;
  voices.set(n,a);
 }
 const a=playing=voices.get(n);
 if(a.paused){a.volume=0;a.currentTime=0}
 a.play().catch(err=>{
  if(playing!==a||err.name==='AbortError')return;
  playing=null;enabled=false;
  syncMusic();
  if(err.name!=='NotAllowedError')toggle.textContent='Błąd muzyki · ponów';
 });
 fade(a,t.loop?.48:.32);
}
toggle.onclick=()=>{
 enabled=!activated||!enabled;
 activated=true;
 try{localStorage.setItem('braunov-music',enabled?'on':'off')}catch{}
 syncMusic();
};
// Dłuższe bloki muzyczne. Narady dziedziczą temat bieżącego rozdziału.
const themes=[
 ['miasta','nation'],['kolej','backroom'],['mor','nation'],
 ['dowod','backroom'],['kongres','nation'],['gwarancja','backroom'],
 ['latoA','nation'],['centrum','backroom'],['raty','nation'],['kopie','backroom'],
 ['prawica','nation'],['archiwa','backroom'],['prezydentMiasta','nation'],['termin','backroom']
];
const themesByScene={};
let currentTheme='backroom';
for(const ev of calendar){
 currentTheme=themes.find(([id])=>id===ev.id)?.[1]??currentTheme;
 themesByScene[ev.id]=currentTheme;
}
function score(s){
 const id=calendar[s.i].id;
 if(s.end)return s.f.win?'nation':s.f.C?'brygada':s.f.B?'piechota':'backroom';
 if(id.endsWith('Wynik')||id==='razem'&&s.f.rozpadZL)return 'backroom';
 if(id==='minister')return s.f.minister?'nation':'backroom';
 if(id==='sukcesja')return {A:'backroom',B:'piechota',C:'brygada'}[s.route];
 if(s.f.B&&['lewica','rada30.06','latoB','veto','mentzen','cenaB'].includes(id))return 'piechota';
 if(id==='lewica'&&(s.f.zl||s.f.pp))return 'warszawa';
 if(s.g<=-2&&['kraj','kryzys','krytycy','rada23.09'].includes(id))return 'backroom';
 return themesByScene[id];
}
function wallet(s){
 const remaining=untilIncome(s);
 const due=remaining===1?'po następnym stanowisku':'za '+remaining+' stanowiska';
 const status=s.end||calendar[s.i].id==='final'?'Koniec rozliczeń':'Składki +'+finances.income+' · '+due;
 const history=s.records.slice().reverse().map(r=>line(r.day+' · '+r.reason,(r.amount>0?'+':'')+r.amount)).join('');
 return '<h2>Budżet partii</h2><strong class="'+(s.cash>1?'good':s.cash?'warn':'bad')+'">'+s.cash+' / '+finances.limit+' pkt</strong>'+
 '<div class="tiny">'+status+'</div>'+
 details('Rozliczenia','<div class="tiny">'+para('Po każdych czterech stanowiskach partii wpływa punkt składek. Narady i komunikaty nie przesuwają terminu.')+history+line('Na początku',finances.start)+'</div>');
}
function paidChoice(s,o,url,label){
 const charge=expense(s,o);
 if(!charge)return choice(url,label,preview(s,o));
 const [cost,why]=charge;
 const costLine='<small class="fee">'+escape(why)+' · '+cost+' pkt</small>';
 if(!affordable(s,o))return '<div class="choice unavailable" aria-disabled="true">'+label+costLine+
  '<i>Brakuje '+(cost-s.cash)+' pkt w budżecie partii.</i></div>';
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
  return paidChoice(s,o,path+i.toString(36),'<b>'+o.label+'</b><small>'+desc+'</small>');
 }).join('');
 return para('Możemy powierzyć jedno zadanie. Po jego wykonaniu doradca będzie zajęty przez dwie kolejne narady.')+
  '<div class="roster">'+roster+'</div><div class="briefing"><h3>'+frakcje[active]+' · '+mood(s.n[active])+'</h3>'+(jobs||para('Trwają prace nad poprzednim zleceniem.'))+'</div>'+
  '<div class="archive"><a class="skip" href="#gra/'+path+'0">Zakończ naradę bez zlecenia →</a></div>'+
  details('Poręczenia frakcji',Object.keys(advisors).map(k=>line(frakcje[k],!retained(s,k)?'po rozłamie':guaranteed(s,k)?'zawarte':'bez umowy')).join('')+para('Odejście frakcji oznacza utratę doradcy i jego poręczenia.'));
}
function paragraphs(s){
 const body=resolve(calendar[s.i].body,s);
 return Array.isArray(body)?body:body?[body]:[];
}
function sections(items,tail){
 const blocks=[''],questions=[];
 for(const text of items){
  if(text.startsWith('?')){questions.push(text.slice(1));blocks.push('')}
  else blocks[blocks.length-1]+=prose(text);
 }
 let html=blocks.pop()+tail;
 while(blocks.length){
  const n=blocks.length;
  html=blocks.pop()+'<button type="button" class="choice" aria-controls="part-'+n+'">'+paint(questions.pop())+'</button><div class="passage" id="part-'+n+'" hidden tabindex="-1">'+html+'</div>';
 }
 return html;
}
function play(url){
 const [saved,selected]=url.split('~'),result=readGame(saved);
 if(!result)return panel('<h1>Niepełny zapis</h1>'+link('gra','Wróć do początku VII'));
 const path=saved.slice(0,result.blockedAt??saved.length);
 const {s,journal}=result,ev=calendar[s.i],opts=available(s),[left,right]=aside(s);
 cue=score(s);
 const mismatch=result.blockedAt==null?'':para('W tym zapisie zabrakło środków na kolejny krok. Wracamy do ostatniego możliwego stanowiska.');
 const info=(mismatch||s.note.length)?'<div class="notes">'+mismatch+s.note.map(para).join('')+'</div>':'';
 let tail=s.votes.map(voteHtml).join('')+impact(s.before,before(s),false,true);
 let title=resolve(ev.title,s),body;
 if(ev.type==='meeting')body=info+meetingUI(s,path,selected);
 else if(s.end){
  title=endings[s.route][+s.end[1]-1];
  body=endingText(s).map(para).join('')+tail+details('Głosy posłów i warunki',forecastHtml(s.final))+
   '<div class="notes">'+para('Decyzje z wyborem · '+s.count+'　 W tym prośby · '+s.requests)+para('Jedna możliwa odpowiedź · '+s.forced+'　 Narady · '+s.round)+'</div>'+
   '<div class="actions">'+link('gra','Nowa rozgrywka')+link('gra/'+path.slice(0,-1),'Wróć do głosowania')+'</div>';
 }else{
  if(ev.id==='final')tail+=details('Szacunek klubu przed głosowaniem',[true,false].map(short=>{
   const v=forecast(s,short);
   return '<h3>'+(short?'Sto dni':'Pełna kadencja')+' · '+v.total+' za</h3>'+forecastHtml(v);
  }).join(''));
  if(ev.type==='decision')tail+='<div class="block">'+caps(legal(s).length===1?'Jedyne możliwe stanowisko':party(s,'ko')==='RO'?'Stanowisko Ruchu':'Stanowisko KO')+
   opts.map((o,i)=>paidChoice(s,o,path+i.toString(36),paint(resolve(o.label,s)))).join('')+'</div>';
  else tail+=choice(path+'0',({wotum:'Pierwsze decyzje premiera →',minister:'Odpowiedź Brauna →',sukcesja:'Stanowisko lewicy →'})[ev.id]||'Dalej →','');
  body=info+sections(paragraphs(s),tail);
 }
 const tag=ev.type==='decision'&&s.f.ro?'Ruch Obywatelski':ev.tag;
 const mid=panel(caps(tag+'　·　'+dateFull(ev.day))+'<h1>'+paint(title)+'</h1>'+body+
  '<div class="progress"><i style="width:'+Math.round(100*(s.i+1)/calendar.length)+'%"></i></div>'+
  '<div class="archive">'+(path?link('gra/'+path.slice(0,-1),'← Cofnij'):'<span></span>')+'<span>Podjęte decyzje · '+s.count+'</span></div>'+
  (journal.length?historyLinks(journal):'')+'<p class="tiny">Adres strony zawiera przebieg gry. Zapisz go w zakładkach, żeby tu wrócić.</p>','scene'+(ev.type==='meeting'?' council':''));
 return '<div class="layout">'+left+mid+right+'</div>';
}
const bookPage=(title,body)=>'<article class="book wide plan">'+caps('Trzynaście głosów　 /　 VII')+'<h1>'+title+'</h1>'+body+'</article>';
const demoLink=(key,t)=>demos.paths[key]!=null?link('gra/'+demos.paths[key],t):'';
function manuscript(){
 let month='';
 return bookPage('Kalendarz wydarzeń',para('Szkielet całego roku. Otwórz wydarzenie z przykładowym przebiegiem. Poszczególne drogi wzajemnie się wykluczają.')+
 calendar.map(ev=>{
  const m=ev.day.slice(-2)+year(ev.day);
  let head=m!==month?'<h2>'+date(readGame(demos.paths[ev.id]).s)+'</h2>':'';month=m;
  const s=readGame(demos.paths[ev.id]).s;
  const t=resolve(ev.title,s);
  const variants=demos.variants[ev.id]||{};
  return head+details(ev.day+'　·　'+escape(t||'Wynik głosowania'),paragraphs(s).map(p=>p.startsWith('?')?'<h3>'+paint(p.slice(1))+'</h3>':para(p)).join('')+
   (ev.options||[]).map(o=>'<p>• '+paint(resolve(o.label,variants[o.key]!=null?readGame(variants[o.key]).s:s))+(price(s,o)?' · '+price(s,o)+' pkt':'')+(variants[o.key]!=null?'　'+link('gra/'+variants[o.key],'Przykład →'):'')+'</p>').join('')+
   '<p>'+demoLink(ev.id,'Otwórz w grze →')+'</p>');
 }).join('')+'<h2>Zakończenia</h2>'+Object.keys(demos.byEnd).sort().map(k=>'<p>'+link('gra/'+demos.byEnd[k],k+'　'+endings[k[0]][+k[1]-1])+'</p>').join(''));
}
function rulesPage(){
 return bookPage('Warunki i drogi partii',para('Uwaga na szczegóły fabuły. Kliknięcie nazwy otworzy przykładowy przebieg.')+
 '<h2>Budżet partii</h2>'+para('Na początku mamy 4 z 6 punktów. Po każdym czwartym stanowisku otrzymujemy 1 punkt ze składek. Liczy się również wymuszona odpowiedź. Przeczytanie komunikatu, odsłonięcie akapitu i narada nie przyspieszą wpływu. Koszt odejmujemy przed wpłatą. Wydatki państwa i gmin rozliczane są osobno.')+
 '<h2>Współpraca</h2>'+para('Relacje mają sześć poziomów od wrogich do dobrych. Prośby do partnerów korzystają z tych samych ocen co lewa kolumna. Potrzebny jest także konkretny wspólny interes. Po ujawnieniu świadków Polska 2050 odmówi pomocy nawet przy późniejszej poprawie relacji.')+
 '<h2>Władza</h2>'+para('4 czerwca do 218 głosów dochodzi dwunastu posłów PiS. Ostatni potrzebuje poufnej rozmowy lub pośrednika z Siedlec i gwarancji dla załóg. 27 czerwca obaj pretendenci potrzebują 190 głosów prawicy bez partii Brauna, 20 ludowców i 21 innych posłów. Dziewięciu Morawieckiego po rozłamie wymaga gwarancji zamówień.')+
 para('Bosak potrzebuje materiałów Senatu, legitymacji cechów lub delegatów oraz odwołania ministra lub kontroli mandatów. Wolski wymaga ugód Pałacu i jego anteny. PSL może podpisać tylko jeden projekt. Przy dwóch ofertach rozstrzyga forma gwarancji i nasze stanowisko.')+
 '<h2>Wewnątrz KO</h2>'+para('Ultimatum pojawia się przy niezadowoleniu co najmniej na poziomie „niezadowoleni” albo po złamaniu obietnicy w danej sprawie. Ugoda dotyczy tylko tego konfliktu. Po rozłamie posłowie i część poparcia przechodzą do nowego klubu.')+
 Object.keys(frakcje).map(k=>'<p>'+frakcje[k]+'　'+demoLink('spor'+k+1,'Pierwszy spór')+'　'+demoLink('spor'+k+2,'Drugi spór')+'</p>').join('')+
 para('Samodzielność regionów wymaga dwóch z trzech decyzji. Liczą się pełnomocnictwa miast, rola koła w sprawie burmistrza i czerwcowe nominacje regionalne. Po odejściu samorządowców odpadają przywództwo Trzaskowskiego i Ruch Obywatelski.')+
 '<h2>Wybrane przebiegi</h2>'+Object.entries({otwarta:'Polska Otwarta',td:'Trzecia Droga',pp:'Polska Pracująca',rozpad39:'Rozpad lewicy z 39 mandatami',rozpad54:'Rozpad lewicy z 54 mandatami',trzask:'Trzaskowski na czele KO',ro:'Ruch Obywatelski',pozna:'Jesienny rozpad Konfederacji',braunGora:'Braun odzyskuje Unię','C-RN':'Narodowcy w PdR','C-PS':'PiS w PdR'}).map(([k,t])=>demos.goals[k]?'<p>'+link('gra/'+demos.goals[k].slice(0,-1),t+' · stan przed finałem')+'</p>':'').join(''));
}
function changes(){
 return bookPage('Co się zmieniło w VII',para('Wersja VI sprawdzała jedną scenę. W VII cały rok działa na nowym kalendarzu. Decyzje rządu, negocjacje, głosowania i narady mają osobne terminy. Tekst pozostaje szkicem.')+
 '<h2>Trzy próby</h2><p>'+demoLink('kolej','Styczeń · O siedem minut')+'　'+demoLink('minister','Czerwiec · Odwołanie ministra')+'</p><p>'+demoLink('spork2Wynik','Sierpień · Rozłam konserwatystów')+'　'+demoLink('razem','Listopad · Głos załóg')+'</p><p>'+link('reguly','Warunki przemian')+'　'+link('tekst','Wszystkie wydarzenia i zakończenia')+'</p>'+
 para('Adresy zapisów są odrębne dla każdej wersji. Na ekranie końcowym liczymy tylko decyzje dające przynajmniej dwie odpowiedzi. Narady, informacje i wymuszone stanowiska nie podwyższają wyniku.'));
}
function render(){
 const hash=location.hash.slice(1)||'gra';
 if(hash===renderedHash)return;
 const same=hash.includes('~')&&hash.split('~')[0]===renderedHash.split('~')[0];
 renderedHash=hash;
 const pro=hash.match(/^prolog([1-6])$/);
 cue=hash==='start'||pro?'backroom':0;
 screenEl.innerHTML=pro?oath(+pro[1]):hash==='tekst'?manuscript():hash==='reguly'?rulesPage():hash==='zmiany'?changes():hash==='zrodla'?sources():hash==='kolej'?play(demos.paths.kolej):/^gra(\/[0-9a-z]*(~[lkps])?)?$/.test(hash)?play(hash.slice(4)):front();
 syncMusic();
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('current',a.hash==='#'+hash.split('/')[0]));
 screenEl.focus({preventScroll:true});
 if(!same)window.scrollTo(0,0);
}
