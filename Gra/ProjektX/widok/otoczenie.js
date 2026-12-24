function cabinet(s){
 const f=s.f,counts=seats(s),pm=f.win?'ko':f.B?'bos':f.C?'wolski':'bra';
 const actors=[];
 const [decisive,reason]=decisiveInfluence(s);
 function add(k,weight,goal){
  if(k===pm||actors.some(a=>a.k===k))return;
  actors.push({k,weight:k===decisive?3:Math.min(2,weight),goal});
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
  add(f.trzask?'trzask':'tusk',2,f.ro?'Zapewnić poparcie komitetów dla nowego rządu.':'Utrzymać głosy klubu dla wybranej premier.');
  add('prezydent',2,f.C?'Ocalić porozumienia Pałacu z gminami.':'Zachować inicjatywę w sprawie konstytucji.');
  for(const u of ['psl','nl','raz','mor','men','pl']){
   if(!s.final.votes.find(v=>v.id===u)?.yes)continue;
   add(u,s.final.total-units[u][0]<majority?2:1,({psl:'Zabezpieczyć poręczenia gmin.',nl:'Uzyskać dostęp do archiwum odmów.',raz:'Utrzymać kontrolę załóg nad zamówieniami.',mor:'Zachować krajowe zamówienia.',men:'Przywrócić dobrowolność składek.',pl:'Utrzymać niezależny czas antenowy.'})[u]);
  }
 }else{
  add('prezydent',f.C?2:f.B?1:f.palac||!later?2:1,f.C?'Przenieść kolejne kluby do PdR i uzyskać wspólną listę.':f.B?'Przekonać wójtów do ugód poza kolegium Bosaka.':f.palac?'Zebrać wokół Wolskiego miasta odrzucone przez ministra.':later?'Podważyć pełnomocnictwa zastępców Rudzkiego.':'Zamknąć Kongres 3 maja i samemu przedstawić projekt konstytucji.');
  if(!isPresident)add('prez',f.C||f.stopList?1:2,f.B?'Zachować wpływ PiS na dobór gości.':f.C?'Utrzymać PiS poza klubem prezydenta.':later?'Odzyskać kontrolę okręgów nad listami PiS.':'Zabezpieczyć zamówienia i przygotować większość bez Brauna.');
  if(!s.route||f.A)add('bos',canBos(f)||f.unia||f.wetoBos||f.tylkoRzad||f.cech?2:1,f.wetoBos?'Utrzymać weto delegatów wobec list premiera.':canBos(f)&&!s.route?'Pozyskać PSL do zmiany premiera.':f.tylkoRzad?'Zjednoczyć krytyków obu rządów wokół własnego przesłuchania.':'Zastrzec dla klubów prawo do zapraszania gości na antenę.');
  if(f.B)add('bra',f.unia?2:1,f.braunGora?'Narzucić premierowi warunki większością w Unii Narodowej.':f.unia?'Odebrać Bosakowi przewodnictwo w Unii Narodowej.':'Odzyskać dla delegatów prawo zatrzymywania ustaw.');
  if(f.C&&party(s,'bos')==='PdR')add('bos',2,'Zachować wpływ narodowców na obsadę list prezydenta.');
  if(f.C||canPal(f)||canBos(f)||f.lud)add('psl',f.nadzor||f.pslP||(!s.route&&(canPal(f)||canBos(f)))||f.lud&&!f.C?2:1,f.pslP?'Zapewnić gminom pieniądze przed podpisaniem list.':'Pozostawić wójtom ostatnie słowo w sprawie poręczeń.');
  if(f.C&&!isPresident)add('pl',f.upadek||party(s,'pl')==='PdR'?1:2,f.upadek?'Uzyskać zgodę okręgów na ponowne porozumienie.':party(s,'pl')==='PdR'?'Przenieść biura do zaplecza Pałacu.':'Zachować własne biura mimo porozumień z Pałacem.');
  if(!f.C)add('men',f.unia&&!f.kolegium?1:2,f.kolegium?'Pilnować, by organizacje mogły odwołać się od decyzji klubów.':'Odrzucić przymusowe składki na izby zawodowe.');
  if(f.rp||f.C)add('mor',f.rp&&party(s,'mor')!=='PdR'?2:1,f.pp?'Związać zamówienia z udziałem pracowników w zarządach.':'Zabezpieczyć krajowe zamówienia niezależnie od zmian rządu.');
 }
 const head=pm==='wolski'?'bezpartyjny':compactInk(party(s,pm));
 const people=actors.sort((a,b)=>(b.k==='prezydent')-(a.k==='prezydent')||b.weight-a.weight).slice(0,4).map(({k,weight,goal})=>{
  const role=k==='prezydent'?'Prezydent RP · bezpartyjny':compactInk(party(s,k==='trzask'||k==='tusk'?'ko':k));
  return '<article>'+photo28(k)+'<div><b>'+portraits[k][0]+'</b><small>'+role+'</small>Wpływ: <i'+(k===decisive?' title="'+escape(reason)+'"':'')+' class="'+['','dim','gold','good'][weight]+'">'+['','ograniczony','znaczny','decydujący'][weight]+'</i><p><em>Cel:</em> '+paint(goal)+'</p></div></article>';
 }).join('');
 return '<h2>Otoczenie premiera</h2><div class="chief">'+photo28(pm)+'<b>'+(f.win?'Premierka':'Premier')+' · '+portraits[pm][0]+'</b> ('+head+')<p><em>Cel:</em> '+paint(office)+'</p></div>'+
 '<div class="inner">'+people+'</div>';
}

// Zestawienie według klubu przy pierwszym wotum. Fuzje komitetów nie mnożą mandatów.
