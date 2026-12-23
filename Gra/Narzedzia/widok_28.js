function extraCredits(){
 return '<p>Archiwum projektu · Grzegorz Braun, Karol Nawrocki, Pałac Prezydencki i konferencja Konfederacji. </p><p>Jan Wolski jest postacią fikcyjną. Zdjęcie ilustracyjne · <a href="https://www.pexels.com/photo/an-elderly-man-in-blue-suit-wearing-eyeglasses-7366187/">Afshin Aliabadi, Pexels</a>.</p>'+
 '<p>Kancelaria Prezydenta RP · <a href="https://www.prezydent.pl/aktualnosci/wydarzenia/zaprzysiezenie-prezydenta-rp-karola-nawrockiego-,104583">Zaprzysiężenie Karola Nawrockiego, 6 sierpnia 2025</a> · Marek Borawski i Mikołaj Bujak, KPRP.</p>'+
 '<p>Kancelaria Senatu · <a href="https://www.senat.gov.pl/sklad/senatorowie/senator,1063,11,malgorzata-kidawa-blonska.html">Małgorzata Kidawa-Błońska</a> · <a href="https://www.senat.gov.pl/aktualnoscilista/marszalek-i-prezydium/art,15888,malgorzata-kidawa-blonska-marszalkiem-senatu-rp-xi-kadencji.html">Wybór marszałek</a>, fot. Łukasz Kamiński.</p>';
}
const portraits={
 bra:['Grzegorz Braun','braun.webp'],bos:['Krzysztof Bosak','sejm-bosak.jpg'],men:['Sławomir Mentzen','sejm-mentzen.jpg'],
 prezydent:['Karol Nawrocki','nawrocki.webp'],prez:['Jarosław Kaczyński','kaczynski.jpg'],mor:['Mateusz Morawiecki','sejm-morawiecki.jpg'],
 pl:['Szymon Hołownia','sejm-holownia.jpg'],psl:['Władysław Kosiniak-Kamysz','sejm-kosiniak-kamysz.jpg'],
 raz:['Adrian Zandberg','sejm-zandberg.jpg'],nl:['Włodzimierz Czarzasty','sejm-czarzasty.jpg'],
 tusk:['Donald Tusk','tusk.jpg'],trzask:['Rafał Trzaskowski','trzaskowski.jpg'],ko:['Małgorzata Kidawa-Błońska','kidawa.jpg'],
 wolski:['Jan Wolski','jan-wolski.jpg']
};
function photo28(k){
 const [name,file]=portraits[k];
 return '<img src="fotografie/'+file+'" alt="'+name+'">';
}
function illustration(s){
 const f=s.f,id=calendar[s.i].id;
 const doc={
  wotum:['sejm-chamber','Sala posiedzeń Sejmu'],odpowiedzPalacu:['palac','Pałac Prezydencki'],
  porzadek:['grzegorz-braun','Grzegorz Braun'],kongres:['zaprzysiezenie','Karol Nawrocki podczas zaprzysiężenia w Sejmie w 2025 roku'],
  konfa:['konf','Wspólna konferencja liderów Konfederacji'],majPalac:['nawrocki','Karol Nawrocki w Sejmie'],
  przerwa:['sejm-wiejska','Gmach Sejmu'],kandydatka:['senat','Małgorzata Kidawa-Błońska po wyborze na marszałka Senatu'],
  radaC:['palac','Pałac Prezydencki'],latoC:['prezydent','Karol Nawrocki w Sejmie'],final:['sejm-chamber','Sala posiedzeń Sejmu']
 }[id];
 if(doc)return '<img class="docPhoto" src="fotografie/'+doc[0]+'.jpg" alt="'+doc[1]+'">';
 const k={
  warunek:'prez',zaproszenie:'prezydent',izba:'bra',miasta:'trzask',lokale:'pl',gminy:'psl',godzina:'bos',
  kolejarze:'bra',podwykonawcy:'raz',zastepca:f.rotacja?'pl':null,przemysl:'bra',rada:'nl',ugody:'prezydent',
  mor:'mor',skladka:'men',antena:'prezydent',odpowiedz:'bra',archiwum:'bos',radaGmin:'psl',regiony:'trzask',
  liczenie:'psl',sukcesja:f.B?'bos':f.C?'wolski':'bra',lewica:f.pp?'mor':'nl',latoA:'bra',latoB:'bos',
  mentzen:'men',lipiecA:'bra',lipiecB:'bos',lipiecC:'wolski',td:f.upadek?'pl':'psl',
  pis:'prez',oferta:'prezydent',prawica:f.C?'prezydent':f.braunGora?'bra':f.B?'bos':'prez',
  archiwa:'nl',prezydentMiasta:'trzask','ustrój':f.przywroc&&!f.sr?'trzask':'tusk',razem:'raz',
  odpowiedzOpozycji:f.B?'bos':f.C?'prezydent':'bra',terminK:'ko'
 }[id];
 return k?'<figure class="portrait27">'+photo28(k)+'</figure>':'';
}
function mandates(n){return n+' <small class="share">'+(100*n/460).toFixed(1).replace('.0','').replace('.',',')+'%</small>'}
function voteHtml(v,s){
 const tags={'Grupa Morawieckiego':'mor','Narodowcy Bosaka':'bos','Posłowie Mentzena':'men','Działacze Izby i związkowcy':'izb','Katoliccy związkowcy':'kat','Związkowcy z PiS':'trz','PiS bez dziewięciu':'prez'};
 function row(k,n){
  if(k==='Kluby dawnej opozycji'){
   const sums={};
   for(const [u,[count,start]] of Object.entries(units))if(['KO','PL','PSL','R','NL'].includes(start)){
    const c=party(s,u);sums[c]=(sums[c]||0)+count;
   }
   return Object.entries(sums).map(([c,m])=>line(ink(c),m)).join('');
  }
  const u=tags[k];
  // Głosowanie poprzedza utworzenie PdR. Siedmiu głosuje jeszcze w dotychczasowym klubie.
  const key=u==='kat'&&s.f.C?party(s,'bra'):u?party(s,u):null;
  return line(key?ink(key,k):paint(k),n);
 }
 return '<div class="block">'+caps(v.label)+'<h2>'+v.total+' głosów za</h2>'+details('Kto poparł',Object.entries(v.rows).map(([k,n])=>row(k,n)).join(''))+'</div>';
}

function cabinet(s){
 const f=s.f,counts=seats(s),pm=f.win?'ko':f.B?'bos':f.C?'wolski':'bra';
 const actors=[];
 function add(k,weight,goal){
  if(k===pm||actors.some(a=>a.k===k))return;
  actors.push({k,weight,goal});
 }
 const isPresident=party(s,'prez')==='PdR';
 const later=s.i>=calendar.indexOf(scene('kongres'));
 const office={
  bra:f.stopList?'Zachować wpływ Izby na listy PiS mimo buntu okręgów.':later?'Zachować kontrolę nad wyborem delegatów, którzy mogą zatrzymać projekty ministrów.':'Utrzymać poparcie PiS do maja, a potem uzależnić zamówienia od zgody Izby.',
  bos:f.braunGora?'Po utracie przywództwa w Unii Narodowej zdobyć poparcie poza własnym klubem.':'Powierzyć klubom sejmowym wybór organizacji dopuszczanych do debaty.',
  wolski:'Przekonać gminy do wspólnych list w zamian za przejęcie ich długów. Zaplecze Pałacu ma '+counts.PdR+' mandatów.',
  ko:f.sto?'Uzyskać ponownie wotum zaufania za sto dni.':'Utrzymać większość do końca kadencji.'
 }[pm];
 if(f.win){
  add(f.trzask?'trzask':'tusk',3,f.ro?'Zapewnić poparcie komitetów dla nowego rządu.':'Utrzymać głosy klubu dla wybranej premier.');
  add('prezydent',2,f.C?'Ocalić porozumienia Pałacu z gminami.':'Zachować inicjatywę w sprawie konstytucji.');
  for(const u of ['psl','nl','raz','mor','men','pl']){
   if(!s.final.votes.find(v=>v.id===u)?.yes)continue;
   add(u,s.final.total-units[u][0]<231?3:2,({psl:'Zabezpieczyć poręczenia gmin.',nl:'Uzyskać dostęp do archiwum odmów.',raz:'Utrzymać kontrolę załóg nad zamówieniami.',mor:'Zachować krajowe zamówienia.',men:'Przywrócić dobrowolność składek.',pl:'Utrzymać niezależny czas antenowy.'})[u]);
  }
 }else{
  add('prezydent',f.C?3:f.B?1:f.palac||!later?2:1,f.C?'Przenieść kolejne kluby do PdR i uzyskać wspólną listę.':f.B?'Przekonać wójtów do ugód poza kolegium Bosaka.':f.palac?'Zebrać wokół Wolskiego miasta odrzucone przez ministra.':later?'Podważyć pełnomocnictwa zastępców Rudzkiego.':'Zamknąć Kongres 3 maja i samemu przedstawić projekt konstytucji.');
  if(!isPresident)add('prez',f.C?1:f.rp||f.stopList?2:3,f.B?'Zachować wpływ PiS na dobór gości.':f.C?'Utrzymać PiS poza klubem prezydenta.':later?'Odzyskać kontrolę okręgów nad listami PiS.':'Zabezpieczyć zamówienia i przygotować większość bez Brauna.');
  if(!s.route||f.A)add('bos',canBos(f)||f.unia||f.wetoBos?3:f.tylkoRzad||f.cech?2:1,f.wetoBos?'Utrzymać weto delegatów wobec list premiera.':canBos(f)&&!s.route?'Pozyskać PSL do zmiany premiera.':f.tylkoRzad?'Zjednoczyć krytyków obu rządów wokół własnego przesłuchania.':'Zastrzec dla klubów prawo do zapraszania gości na antenę.');
  if(f.B)add('bra',f.braunGora?3:f.unia?2:1,f.braunGora?'Narzucić premierowi warunki większością w Unii Narodowej.':f.unia?'Odebrać Bosakowi przewodnictwo w Unii Narodowej.':'Odzyskać dla delegatów prawo zatrzymywania ustaw.');
  if(f.C&&party(s,'bos')==='PdR')add('bos',3,'Zachować wpływ narodowców na obsadę list prezydenta.');
  if(f.C||canPal(f)||canBos(f)||f.lud)add('psl',f.C||f.lud?3:2,f.pslP?'Zapewnić gminom pieniądze przed podpisaniem list.':'Pozostawić wójtom ostatnie słowo w sprawie poręczeń.');
  if(f.C&&!isPresident)add('pl',party(s,'pl')==='PdR'?3:f.upadek?1:2,f.upadek?'Uzyskać zgodę okręgów na ponowne porozumienie.':party(s,'pl')==='PdR'?'Przenieść biura do zaplecza Pałacu.':'Zachować własne biura mimo porozumień z Pałacem.');
  if(!f.C)add('men',f.kolegium?3:f.unia?1:2,f.kolegium?'Pilnować, by organizacje mogły odwołać się od decyzji klubów.':'Odrzucić przymusowe składki na izby zawodowe.');
  if(f.rp||f.C)add('mor',party(s,'mor')==='PdR'||f.rp&&!s.route?3:2,f.pp?'Związać zamówienia z udziałem pracowników w zarządach.':'Zabezpieczyć krajowe zamówienia niezależnie od zmian rządu.');
 }
 const head=pm==='wolski'?'bezpartyjny':compactInk(party(s,pm));
 const people=actors.sort((a,b)=>(b.k==='prezydent')-(a.k==='prezydent')||b.weight-a.weight).slice(0,4).map(({k,weight,goal})=>{
  const role=k==='prezydent'?'Prezydent RP · bezpartyjny':compactInk(party(s,k==='trzask'||k==='tusk'?'ko':k));
  return '<article>'+photo28(k)+'<div><b>'+portraits[k][0]+'</b><small>'+role+'</small>Wpływ: <i class="'+['','dim','gold','good'][weight]+'">'+['','ograniczony','znaczny','decydujący'][weight]+'</i><p><em>Cel:</em> '+paint(goal)+'</p></div></article>';
 }).join('');
 return '<h2>Otoczenie premiera</h2><div class="chief">'+photo28(pm)+'<b>'+(f.win?'Premierka':'Premier')+' · '+portraits[pm][0]+'</b> ('+head+')<p><em>Cel:</em> '+paint(office)+'</p></div>'+
 '<div class="inner">'+people+'</div>';
}

// Zestawienie według klubu przy pierwszym wotum. Fuzje komitetów nie mnożą mandatów.
function paths28(s){
 const f=s.f;
 const td=f.td?'Oba kluby utrzymały federację Trzeciej Drogi.':f.bylaTD?'Trzecia Droga powstała w lipcu, lecz federacja nie przetrwała roku.':'Do odnowienia Trzeciej Drogi nie doszło.';
 const verdict={
  KO:(f.trzask?'Trzaskowski zastąpił Tuska. ':f.ro?'Komitety przekształciły KO w Ruch Obywatelski. ':f.kola?'Tusk pozostał przewodniczącym pod kontrolą kół. ':'Tusk otrzymał mandat do zawarcia umowy. ')+(f.win?'Kandydatka naszego klubu utworzyła rząd.':'Pozostaliśmy w opozycji.'),
  PS:party(s,'prez')==='PdR'?'Okręgi przystały na wspólny klub z Pałacem.':(f.rp?'Morawiecki wyprowadził dziewięciu posłów. ':'Morawiecki pozostał w PiS. ')+(s.final.votes.find(v=>v.id==='trz').yes?'Trzynastu związkowców poparło naszą kandydatkę.':f.dyscyplina?'Sierpniowa odmowa zakończyła rozmowy z trzynastoma posłami.':'Związkowcy nie poparli zmiany rządu.'),
  KF:(f.pozna?'Mentzen wycofał Nową Nadzieję po sporze o tajność odmów. ':party(s,'men')==='NN'?'Rozłam po Kongresie oddzielił narodowców od Nowej Nadziei. ':'Bosak i Mentzen utrzymali wspólny klub. ')+(f.B?'Bosak zastąpił Brauna 27 czerwca.':party(s,'bos')==='PdR'?'Narodowcy przyjęli ofertę Nawrockiego.':party(s,'bos')==='RN'?'Po upadku Unii Narodowej Ruch Narodowy odzyskał samodzielność.':''),
  KKP:(f.A?'Braun utrzymał urząd w czerwcu. ':'Braun utracił urząd w czerwcu. ')+(f.braunGora?'Odebrał Bosakowi przywództwo w Unii Narodowej.':f.unia?'W Unii Narodowej utrzymał się sojusz z Bosakiem.':f.C?'Katoliccy związkowcy założyli PdR.':'Konfederacja Korony Polskiej zachowała swój klub.'),
  NL:f.rozpadZL?'Po amnestii Razem wycofało posłów ze Zjednoczonej Lewicy.':f.zl?'Zjednoczona Lewica utrzymała wspólny klub.':f.post?'Z progresywistami z KO utworzono Partię Postępu.':'Nowa Lewica zachowała własny klub.',
  R:f.pp?'Razem i Rozwój Plus zawarły porozumienie o kontroli załóg nad zamówieniami.':f.rozpadZL?'Razem odzyskało samodzielność. '+(f.prosRaz?'Poparcie uzależniło od mandatu na sto dni.':'Nie zawarliśmy kolejnej umowy.'):f.zl?'Załogi zachowały reprezentację we wspólnym klubie lewicy.':'Razem zachowało niezależność od obu partnerów.',
  PSL:td+(f.pslP?' PSL podpisało z Pałacem umowę o wspólnych listach, zachowując własny klub.':f.lud?' W czerwcu ludowcy poparli porozumienie z '+(f.lud==='B'?'Bosakiem.':'Wolskim.'):' Ludowcy nie podpisali czerwcowej umowy.'),
  PL:td+' '+(f.upadek?'Po utracie biur i anteny klub został rozwiązany.':f.otwarta?'Liberałowie z KO pomogli utworzyć Polskę Otwartą.':party(s,'pl')==='PdR'?'Biura przeszły pod opiekę Pałacu.':'Polska 2050 utrzymała własną reprezentację.')
 };
 const origins=['KO','PS','KF','KKP','NL','R','PSL','PL'];
 const sections=origins.map(k=>{
  const groups=new Map();
  for(const [u,[n,first]] of Object.entries(units)){
   if(first!==k)continue;
   const steps=s.roads?.[u]||[],id=JSON.stringify(steps);
   if(!groups.has(id))groups.set(id,{steps,n:0});
   groups.get(id).n+=n;
  }
  const lines=[...groups.values()].sort((a,b)=>b.n-a.n).map(({steps,n})=>
   '<div class="flow"><b>'+n+'</b>　'+ink(k)+(steps.length?steps.map(([day,to])=>' → <small>'+day+'</small> '+ink(to)).join(''):' · bez zmiany klubu')+'</div>').join('');
  return '<section data-origin="'+k+'"><h3>'+ink(k,k==='KO'?'Koalicja Obywatelska':names(k))+'</h3>'+para(verdict[k])+lines+'</section>';
 }).join('');
 return '<div class="paths28">'+caps('Losy partii')+'<p class="tiny">Według przynależności w dniu wotum zaufania. Liczby oznaczają mandaty.</p>'+sections+'</div>';
}
