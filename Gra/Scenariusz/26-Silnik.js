// VII. Zapis to droga przez kalendarz. Wejście w zdarzenie wywołuje jego skutek tylko raz.
// Funkcje warunku, tekstu i reakcji otrzymują (fakty, stan). Bez losowania.
const calendar=[], always=()=>true;
const resolve=(x,s)=>typeof x==='function'?x(s.f,s):x;
const opt=(key,label,effects='',when=always,apply=null)=>({key,label,effects,when,apply});
function decision(id,day,title,body,options,when=always,enter=null){
 calendar.push({id,day,title,body,options,when,enter,type:'decision',tag:'Koalicja Obywatelska'});
}
function news(id,day,tag,title,body,enter=null,when=always){
 calendar.push({id,day,tag,title,body,enter,when,type:'news'});
}
const government=(id,day,...args)=>news(id,day,'Rada Ministrów',...args);
const congress=(id,day,...args)=>news(id,day,'Życie polityczne',...args);
function meeting(day){
 calendar.push({type:'meeting',day,id:'rada'+day,title:'Narada klubu',tag:'Praca partii',
  when:(f,s)=>Object.keys(advisors).some(k=>retained(s,k)),enter:(f,s)=>s.round++});
}
const blocksKO={l:'lib',k:'ch',p:'prog',s:'sam'};

const names=k=>parties[k][0];
const tones=['wrogie','napięte','chłodne','ostrożne','rozmowy','dobre'];
const rel=(f,k)=>f.rel[k]??2;
const good=(f,k)=>rel(f,k)>=5;
const relation=(f,k)=>tones[rel(f,k)];
function clamp(x,max=5){return Math.max(0,Math.min(x,max))}
function effects(s,list){
 for(const token of list.split(' ').filter(Boolean)){
  const key=token.replace(/[+-]+$/,''),d=(token.length-key.length)*(token.endsWith('+')?1:-1);
  if(!d)throw Error(token);
  if(key in frakcje){if(retained(s,key))s.n[key]=clamp(s.n[key]+d,6)}
  else if(parties[key])s.f.rel[key]=clamp(rel(s.f,key)+d);
  else throw Error('Nieznany skutek '+token);
 }
}
function transfer(s,a,b,n){
 const from=party(s,a),to=party(s,b);
 if(from!==to)gain(s,from,to,Math.min(n,Math.max(0,s.poll[from]-5)));
}
// Przepływy preferencji wyłącznie między aktywnymi klubami. Stan gospodarki zmienia gabinet.
function macro(s,d,loser,winner,n=9){
 s.g=Math.max(-4,Math.min(4,s.g+d));
 transfer(s,loser,winner,n);
 s.note.push('Sondaż　·　'+names(party(s,winner))+' zyskuje kosztem ugrupowania '+names(party(s,loser))+'.');
}
function assemble(s,ids,k,attitude){
 move(s,ids,k);
 if(attitude!=null)s.f.rel[k]=clamp(attitude);
 s.note.push(names(k)+'　·　'+seats(s)[k]+' mandatów.');
}
function nationalUnion(s){
 const f=s.f;
 f.unia=true;
 assemble(s,'men','NN',f.wolnosc?4:1);
 assemble(s,'bra izb kat bos','UN',f.cech?2:0);
}
function unionLeft(s){
 const f=s.f;
 f.zl=true;
 f.rBefore=rel(f,'R'); f.nlBefore=rel(f,f.post?'PaP':'NL');
 assemble(s,f.post?'nl raz prog':'nl raz','ZL',Math.floor((f.rBefore+f.nlBefore)/2));
}
function realLeft(s){return party(s,'nl')}
function allyLeft(s){return good(s.f,realLeft(s))}
function splitKO(s,k){
 const f=s.f,from=party(s,'ko'),u=blocksKO[k],old=seats(s)[from];
 const a=advisors[k],promise=guaranteed(s,k);
 s.n[k]=null;delete s.deals[k];delete s.ready[k];
 if(k==='l'){
  f.lib=true;
  if(party(s,'pl')==='PL'&&f.biura&&!f.zdrada&&rel(f,'PL')>=3){
   f.otwarta=true;
   if(f.td){s.note.push('PSL wypowiada umowę Trzeciej Drogi.');f.td=false}
   assemble(s,'pl lib','POt',rel(f,'PL')-2);
  }else assemble(s,'lib','WD',1);
 }
 if(k==='p'){
  f.post=true;
  if(f.zl){f.nlBefore=1;assemble(s,'prog','ZL',rel(f,'ZL')-2)}
  else assemble(s,'nl prog','PaP',rel(f,'NL')-2);
 }
 if(k==='k'){f.chd=true;assemble(s,'ch','CH',1)}
 if(k==='s'){f.sr=true;assemble(s,'sam','SR',1)}
 s.note.push(names(from)+'　·　'+old+' → '+seats(s)[from]+' mandatów. Odchodzi '+a.name+'.'+(promise?' Poręczenie frakcji wygasa.':''));
}
// Osobna próba i osobny komunikat. Ustępstwo rozwiązuje wyłącznie bieżący spór.
function dispute(k,no,day,why,deal,reject,cost,broken=()=>false){
 const id='spor'+k+no,ok=id+'Tak',out=id+'Nie',u=blocksKO[k];
 decision(id,day,frakcje[k]+' żądają ustępstwa',(f,s)=>[
  resolve(why,s), broken(f,s)?'Wcześniej daliśmy im w tej sprawie słowo. Dziś żądają wykonania umowy.':'Po kolejnych sporach z kierownictwem frakcja postawiła ultimatum.',
  'W razie odmowy z klubu odejdzie '+units[u][0]+' posłów.'],
  [opt(ok,deal,k+'-- '+cost,always,(f,s)=>{f['ugoda'+k]=true;s.note.push('Ugoda. '+frakcje[k]+' pozostają w partii.')}),opt(out,reject,'',always,(f,s)=>splitKO(s,k))],
  (f,s)=>retained(s,k)&&(s.n[k]>=3||broken(f,s)));
 congress(id+'Wynik',day,(f,s)=>frakcje[k]+' poza KO',(f,s)=>{
  const change=k==='l'?(f.otwarta?'Polska 2050 przyjmuje liberałów. Polska Otwarta odrzuca wspólną listę z PSL.':'Wolni Demokraci będą żądać jawności umów przed każdym wspólnym głosowaniem.'):
   k==='p'?(f.zl?'Progresywiści dołączają do Zjednoczonej Lewicy. Z dawną Nową Lewicą tworzą w niej wspólną grupę na rzecz jawnych przesłuchań.':'Progresywiści i Nowa Lewica tworzą Partię Postępu. Wspólne głosowanie uzależniają od wysłuchania poszkodowanych.'):
   k==='k'?'Chrześcijańska Demokracja rozpoczyna rozmowy z katolickimi związkowcami. Oba środowiska żądają uznania wyborów załóg.':
   'Samorządna Rzeczpospolita odmawia centrali prawa do podpisywania umów w imieniu gmin. Ludowcy zapraszają burmistrzów do osobnych negocjacji.';
  return ['Nasz klub opuściło '+units[u][0]+' posłów. '+change,resolve(why,s)+' Odrzuciliśmy ich żądanie.','Do zmiany rządu wciąż potrzeba 231 głosów. Po odejściu frakcji naszemu klubowi brakuje do tego '+(231-seats(s)[party(s,'ko')]) +'.'];
 },null,f=>f[out]);
}
function year(day){return day.endsWith('.12')&&parseInt(day)>=14?2027:2028}
function date(s){const day=calendar[s.i].day;return year(day)===2027?daty[0]:daty[Number(day.slice(-2))]+' 2028'}
function dateFull(day){return parseInt(day)+' '+['','stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'][+day.slice(-2)]+' '+year(day)}
function before(s){return {n:{...s.n},g:s.g,clubs:seats(s),f:{rel:{...s.f.rel}}}}
// Punkty finansują działalność partii. Gwarancje gmin i wydatki państwa nie obciążają tej kasy.
const finances={start:4,limit:6,period:4,income:1};
const expenses={
 biura:[2,'Czynsz za biura powiatowe'],
 osobno:[1,'Utrzymanie odrębnych dyżurów'],
 prosPSL:[1,'Konferencja gmin'],
 inspekcja:[1,'Pomoc prawna dla podwykonawców'],
 prosPL:[1,'Zebranie i ochrona dokumentów'],
 sady:[2,'Obsługa odwołań'],
 zbiorowe:[2,'Koszty procesu'],
 wglad:[1,'Kontrola pełnomocnictw'],
 radio:[2,'Produkcja audycji regionalnych'],
 protokoly:[1,'Weryfikacja upoważnień'],
 wejsc:[1,'Praca obserwatorów przy Izbie'],
 regiony:[1,'Sieć pełnomocników'],
 porady:[2,'Prawnicy dla gmin'],
 hala:[2,'Wynajem sal na zjazdy'],
 skarga:[1,'Wspólna obsługa skarg'],
 goscie:[1,'Nagrania organizacji społecznych'],
 oslonimy:[2,'Obsługa pozwów gmin'],
 samodzielna:[2,'Niezależna redakcja radiowa'],
 duet:[1,'Wspólna redakcja radiowa'],
 skargiOb:[1,'Publiczny rejestr skarg'],
 zjazdy:[1,'Obsługa zjazdów okręgowych'],
 komisja:[1,'Organizacja przesłuchań'],
 wlasna:[2,'Prawnicy niezależnej rady'],
 wspolnyGlos:[1,'Debaty w powiatach'],
 audyt:[2,'Niezależny audyt spisów'],
 ro:[2,'Utworzenie federacji komitetów'],
 zgoda:[1,'Zebranie podpisów w kołach'],
 dziennik:[2,'Niezależne pasmo regionalne'],
 publikacja:[1,'Przygotowanie publikacji'],
 mandaty:[2,'Głosowania w okręgach']
};
function expense(s,o){
 const type=calendar[s.i].type;
 if(type==='meeting'&&/^[abcd]$/.test(o.key))return [1,'Organizacja wystąpienia'];
 return type==='decision'?expenses[o.key]:undefined;
}
const price=(s,o)=>expense(s,o)?.[0]||0;
const affordable=(s,o)=>price(s,o)<=s.cash;
const untilIncome=s=>finances.period-(s.count+s.forced)%finances.period;
function post(s,amount,reason){
 s.cash+=amount;
 s.records.push({day:calendar[s.i].day,amount,reason,balance:s.cash});
}
function begin(){
 const s=fresh();
 Object.assign(s,{i:-1,round:0,count:0,forced:0,requests:0,note:[],records:[],cash:finances.start});
 s.f.rel={PL:3,PSL:3,NL:4,R:4,PS:1,KF:1,KKP:0};
 return advance(s);
}
function advance(s){
 while(++s.i<calendar.length){
  const ev=calendar[s.i];
  if(!ev.when(s.f,s))continue;
  s.before=before(s);s.votes=[];
  ev.enter?.(s.f,s);
  return s;
 }
 throw Error('Brak epilogu');
}
function orders(s){
 const entries=[{key:'-',label:'Bez zlecenia'}];
 for(const [k,a] of Object.entries(advisors)){
  if(!retained(s,k)||s.ready[k]>s.round)continue;
  const job=(code,label,desc,fx,act)=>entries.push(opt(code,label,fx,always,(f,state)=>{
   state.ready[k]=state.round+3;act(f,state);
   state.note.push(f.trzask&&k==='s'?'Delegacja regionów. '+label+'.':a.name+' · '+label+'.');
  }) );
  if(s.n[k]>0)job(k,a.peace,'',k+'--',()=>{});
  if(!s.deals[k])job(k.toUpperCase(),a.deal,'',k+'+',(_,state)=>state.deals[k]=true);
  job(a.press,a.tour,'',k+'+',(_,state)=>transfer(state,'prez','ko',4));
 }
 return entries;
}
function available(s){
 const ev=calendar[s.i];
 if(ev.type==='meeting')return orders(s);
 if(ev.type==='decision')return ev.options.filter(o=>o.when(s.f,s));
 return ev.type==='end'?[]:[{key:'_',label:ev.next||'Dalej →'}];
}
// Numery w adresie odpowiadają pełnej liście ofert. Brak środków nie przesuwa pozostałych.
function legal(s){return available(s).filter(o=>affordable(s,o))}
// Odpowiedź partnera jest widoczna przed następnym wydarzeniem.
const replies={
 osobno:'Polska 2050 przyjmuje skargi pod własnym szyldem. Zachowa swoje biura nawet bez porozumienia z PSL.',
 gminy:'PSL podpisuje deklarację. Ogólnokrajowe poręczenie bez zgody rad będzie teraz złamaniem umowy.',
 zalogi:'Razem wskaże przedstawicieli podwykonawców. Dostali od nas gwarancję publicznego wysłuchania.',
 gdansk:'Podpisy złożyli posłowie trzech klubów. Wspólne zobowiązanie obejmuje także zakłady należące do naszych miast.',
 akta:'Otrzymaliśmy kopie odmów z całego kraju. Obiecaliśmy Polsce 2050 ochronę danych świadków.',
 kontrolaMiast:'Nowa Lewica udostępnia poradnie. Załogi mają teraz wspólnych pełnomocników w sporach z rządem i miastami.',
 wyjatek:'Szkoły poprą własne przedstawicielstwo w Izbie. Progresywiści sprzeciwiają się prawu weta.',
 wolnosc:'Mentzen powołał się na nasze stanowisko i odmówił finansowania izb z obowiązkowych składek.',
 trzynasty:'Ostatni związkowiec potwierdził poparcie dla odwołania Rudzkiego. Nie zobowiązał się do głosowania przeciw premierowi.',
 zgodaSR:'Burmistrzowie zgadzają się wystąpić razem z wójtami. Pałac nie może liczyć na ich wspólną listę.',
 protokol:'Podwykonawcy mogą teraz zwołać wysłuchanie niezależnie od decyzji klubu.',
 trzask:'Rafał Trzaskowski wygrał wybory na przewodniczącego KO. Na naradach zastąpi go delegacja regionów. Wcześniejsze poręczenia obowiązują.',
 ro:'Komitety utworzyły Ruch Obywatelski. Donald Tusk zachowuje przewodnictwo, lecz potrzebuje ratyfikacji umowy przez członków.',
 kola:'Donald Tusk pozostaje przewodniczącym. Koła otrzymają umowę do zatwierdzenia.',
 prosRaz:'Razem potwierdza czternaście głosów wyłącznie za rządem na sto dni.',
 nowyPakt:'Dziewięcioro z Wybrzeża przyjęło nową gwarancję odroczenia.'
};
function execute(s,o){
 if(o.effects)effects(s,o.effects);
 if(o.key!=='_'&&o.key!=='-')s.f[o.key]=true;
 o.apply?.(s.f,s);
}
function step(s,o){
 const ev=calendar[s.i];
 if(!affordable(s,o))throw Error('Brak środków na '+o.key);
 s.note=[];
 if(ev.type==='decision'){if(legal(s).length>1)s.count++;else s.forced++;if(o.key.startsWith('pros'))s.requests++}
 const charge=expense(s,o);
 if(charge)post(s,-charge[0],charge[1]);
 execute(s,o);
 if(ev.type==='decision'&&untilIncome(s)===finances.period&&ev.id!=='final'){
  const credit=Math.min(finances.income,finances.limit-s.cash);
  if(credit)post(s,credit,'Wpływ składek');
 }
 if(replies[o.key])s.note.push(replies[o.key]);
 return advance(s);
}
function readGame(path){
 const s=begin(),journal=[];
 for(let i=0;i<path.length;i++){
  const ev=calendar[s.i],opts=available(s),index=parseInt(path[i],36);
  if(!opts[index]||index.toString(36)!==path[i])return null;
  if(!affordable(s,opts[index]))return {s,journal,blockedAt:i};
  if(ev.type==='decision')journal.push([path.slice(0,i),ev.day,resolve(opts[index].label,s)]);
  step(s,opts[index]);
 }
 return {s,journal};
}

function forecast(s,short){
 const f=s.f,votes=[],ledger={};
 const local=!f.brakZgody,heard=!!(!f.am||f.hearing||f.sporp2Tak||f.publikacja&&f.roszczenia);
 const lud=!!(f.przed||(!f.pslP||f.ustepstwo)&&(guaranteed(s,'s')||f.gminy||f.rezerwaMiast||f.ratunek||f.trzask||f.nadzor||f.lokalne||good(f,'PSL')));
 const air=!!(f.samodzielna||f.duet||f.wspolnyGlos||f.pasmo||f.radio||f.dziennik||f.kolegium||f.sprzeciw||f.zgodaC);
 const open=!!(f.jawnie||guaranteed(s,'l')||f.audyt);
 const za=!!(f.zalogi||f.wetaZalog||f.odszkodowania||f.regionalne||f.przemysl||f.pomoc||f.wykup||guaranteed(s,'p'));
 const labor=f.pp?f.wykup||f.przemysl&&s.g>=0:f.zl?heard&&za:f.rozpadZL?f.prosRaz&&short:za||good(f,'R');
 const pact=!f.td||lud&&air,teresa=f.teresa||f.spork2Tak;
 function add(id,yes,reason){
  const u=party(s,id),n=units[id][0];
  if(u==='PdR'){yes=false;reason='Klub prezydenta popiera Wolskiego.'}
  votes.push({id,u,n,yes:!!yes,reason});
  const label=names(u);
  if(yes)ledger[label]=(ledger[label]||0)+n;
 }
 const mandate='Mandat klubu. Po odrzuceniu ratyfikacji Wybrzeże i samorządowcy odmawiają.';
 add('ko',true,'Wnioskodawcy.');
 add('gd',local&&!f.bezPaktu2,f.sprzedaz?'Dziewięcioro z Wybrzeża wymaga odnowienia Porozumienia Gdańskiego i zgody kół.':mandate);
 add('lib',!f.lib||open&&air,'Po odejściu wymagają jawności i niezależnej anteny.');
 add('sam',f.sr?f.zgodaSR||f.przed&&f.mandaty:local,f.sr?'Wspólny nadzór lub wypłata z góry i ratyfikacja okręgów.':mandate);
 add('ch',!f.chd||short&&teresa&&f.przed,'Po rozłamie wymagają stu dni, mandatu Wójcik i wypłaty z góry.');
 add('prog',!f.post||!!(f.zl?labor:heard),'Po rozłamie obowiązują warunki klubu lewicy.');
 add('nl',f.zl?labor:!f.post||heard,f.zl?'Reprezentacja i wysłuchanie załóg.':'Partia Postępu wymaga wysłuchania lub jawnego dochodzenia roszczeń.');
 add('raz',labor,f.pp?'Wykup albo zamówienia przy stabilnej gospodarce.':f.rozpadZL?'Po rozpadzie wymaga nowej umowy na sto dni.':f.zl?'Reprezentacja i wysłuchanie załóg.':'Współpraca z załogami lub dobre relacje.');
 add('psl',lud&&pact,'Poręczenie gmin. W Trzeciej Drodze także antena.');
 add('pl',air&&pact&&(!f.otwarta||open)&&(!f.upadek||f.mandaty||f.regionalne),'Antena. W federacji również gminy, w Polsce Otwartej jawność, bez klubu podpisy okręgów.');
 add('trz',f.trzynastu&&(short||f.jawnie),f.trzynastu?'Zgoda okręgów oraz krótki mandat lub jawne podpisy.':f.powod13);
 add('mor',f.pp?labor:f.rp&&f.przemysl&&(s.g>=0||f.wplata),f.pp?'Wspólna decyzja Polski Pracującej.':'Poza PiS wymagają zamówień i pokrycia ich kosztów.');
 add('men',party(s,'men')==='NN'&&f.wolnosc&&short&&f.przed&&(f.kolegium||s.g>=0&&s.poll[party(s,'ko')]>=270),'Nowa Nadzieja wymaga dobrowolności składek, stu dni, wypłat z góry i otwarcia debaty lub stabilnej gospodarki przy 27% poparcia naszych list.');
 add('kat',short&&teresa&&(f.parafie||guaranteed(s,'k')),'Związkowcy wymagają stu dni, mandatu Wójcik i parafii lub poręczenia konserwatystów.');
 add('izb',f.A&&short&&!f.jawnie&&f.ustepstwo&&(f.slaby||f.rewizja&&f.protokoly),'Za Brauna przy spadku poniżej 6,5% lub kontroli mandatów od środka. Żądają stu dni, dyskrecji i zachowania biura.');
 add('bos',false,'Środowisko Bosaka broni udziału narodowców we władzy.');
 add('bra',false,'Zwolennicy zwierzchnictwa Izby.');
 add('prez',false,'Kierownictwo PiS odrzuca kandydatkę opozycji.');
 return {votes,ledger,total:votes.reduce((a,v)=>a+(v.yes?v.n:0),0)};
}
const endings={
 A:['Koniec weta Izby','Biuro zostaje','Senat publikuje sprzeciwy','Rząd za zgodą Izby'],
 B:['Otwarta debata','Pierwszeństwo klubów','Głos poza kolegium','Tylko za poręczeniem'],
 C:['Gminy bez patrona','Umowy zostają','Umowy do wglądu','Podpis prezydenta']
};
function finish(f,s){
 const v=s.final=forecast(s,!!f.sto);
 vote(s,'13 XII · Zmiana rządu',v.ledger);
 f.win=v.total>=231;f.obrona=!!(f.sprzeciw||f.dziennik||f.kolegium||f.ujawniamy);
 s.end=s.route+(f.win?f.ustepstwo?2:1:f.obrona?3:4);
}
function endingText(s){
 const f=s.f,v=s.final,need=231-v.total;
 const intro=f.win?'Sejm odwołał rząd i wybrał Małgorzatę Kidawę-Błońską. Wniosek poparło '+v.total+' posłów. '+(f.sto?'Za sto dni kandydatka ma ponownie wystąpić o zaufanie.':'Uzyskała poparcie dla programu do końca kadencji.'):
 'Wniosek upadł. Za zmianą rządu padło '+v.total+' głosów. Do 231 zabrakło '+need+'. Premierem pozostaje '+(f.A?'Grzegorz Braun.':f.B?'Krzysztof Bosak.':'Jan Wolski.');
 const fate=f.win?(f.A?'Rząd nie przyjmie obowiązku uzyskiwania zgody Izby. '+(f.ustepstwo?'Zgodnie z naszą umową delegaci zachowają biuro i prawo do opiniowania projektów.':'Delegaci utracili wpływ na kolejność prac rządu.'):
 f.B?'Kluby nie uzyskają wyłączności na zgłaszanie gości. '+(f.ustepstwo?'Wynegocjowane pierwszeństwo pozwoli im nadal ustalać początek każdej debaty.':'Organizacje mogą występować bez ich zgody.'):
 'Pałac traci wyłączność na podział pomocy. '+(f.ustepstwo?'Podpisane ugody zachowują moc. Gminy, które je odrzuciły, nadal czekają na pieniądze.':'Rady gmin mogą zwrócić się bezpośrednio do rządu.')):
 'Po głosowaniu rząd przyjmuje zapowiedziane porozumienie. '+threat(f)+(f.obrona?(f.A?' Senat zachował prawo publicznego dokumentowania odmów Izby.':f.B?' Niezależne audycje przetrwają poza konsultacjami gabinetu.':' Gminy zachowały dostęp do treści umów i mogą wspólnie je zaskarżać.'):' Opozycja nie zabezpieczyła niezależnego trybu ogłaszania sprzeciwu.');
 const swing=v.votes.filter(x=>!['prez','bra','bos','ko'].includes(x.id)&&x.u!==party(s,'ko')&&x.yes===f.win||!f.win&&!x.yes&&['sam','gd'].includes(x.id));
 const pivotal=swing.filter(x=>x.n>=(f.win?1-need:need)).sort((a,b)=>a.n-b.n);
 const named={gd:'Posłowie z Wybrzeża',trz:'Związkowcy z PiS',kat:'Katoliccy związkowcy',izb:'Posłowie Izby',men:'Posłowie Mentzena',mor:'Grupa Morawieckiego'};
 const w=pivotal[0]||swing.find(x=>['trz','ch','mor','psl','pl','raz','prog'].includes(x.id))||swing[0];
 return [intro,fate,...(w?[(named[w.id]||names(w.u))+' · '+w.n+' głosów. '+(f.win?'Bez tej grupy mielibyśmy '+(v.total-w.n)+' głosów.':'Z jej poparciem mielibyśmy '+(v.total+w.n)+' głosów.')+' '+w.reason]:[])];
}
