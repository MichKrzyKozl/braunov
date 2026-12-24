function forecast(s,short){
 const f=s.f,votes=[],ledger={};
 const local=!f.brakZgody,heard=!!(!f.am||f.hearing||f.sporp2Tak||f.publikacja&&f.roszczenia);
 const lud=!!(f.przed||(!f.pslP||f.ustepstwo)&&(guaranteed(s,'s')||f.gminy||f.rezerwaMiast||f.ratunek||f.trzask||f.nadzor||f.lokalne||good(f,'PSL')));
 const air=!!(f.wspolneRadio||f.wydanieSpecjalne||f.samodzielna||f.duet||f.wspolnyGlos||f.pasmo||f.radio||f.dziennik||f.kolegium||f.sprzeciw||f.zgodaC);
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
 A:[
  'Braun odwołany. Izba Wspólnot traci wpływ na rząd',
  'Braun odwołany. Izba Wspólnot zachowuje głos doradczy',
  'Braun zostaje. Senat ujawnia, które projekty blokuje Izba',
  'Braun zostaje. Każdy projekt rządu wymaga zgody Izby'
 ],
 B:[
  'Bosak odwołany. Organizacje zabiorą głos bez zgody klubów',
  'Bosak odwołany. Pierwsze słowo nadal należy do klubów',
  'Bosak zostaje. Niezależne audycje przetrwały',
  'Bosak zostaje. Tylko kluby mogą zapraszać do konsultacji'
 ],
 C:[
  'Wolski odwołany. Gminy mogą wystąpić o pomoc z pominięciem Pałacu',
  'Wolski odwołany. Ugody z Nawrockim pozostają w mocy',
  'Wolski zostaje. Gminy mogą wspólnie zaskarżyć umowy z Pałacem',
  'Wolski zostaje. Nawrocki decyduje o pomocy dla gmin'
 ]
};
function finish(f,s){
 const v=s.final=forecast(s,!!f.sto);
 vote(s,'13 XII · Zmiana rządu',v.ledger);
 f.win=v.total>=231;f.obrona=!!(f.pierwszyCzwartek||f.wydanieSpecjalne||f.sprzeciw||f.dziennik||f.kolegium||f.ujawniamy);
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
 return [intro,fate,f.czwartek,...(w?[(named[w.id]||names(w.u))+' · '+w.n+' głosów. '+(f.win?'Bez tej grupy mielibyśmy '+(v.total-w.n)+' głosów.':'Z jej poparciem mielibyśmy '+(v.total+w.n)+' głosów.')+' '+w.reason]:[])];
}
function threat(f){return f.A?'Braun uzależni wniesienie każdego rządowego projektu od zgody Izby Wspólnot.':f.B?'Bosak odda kierownictwom klubów wyłączne prawo zapraszania do konsultacji rządowych.':'Wolski powierzy biuru Nawrockiego decyzje o pomocy dla zadłużonych gmin na kolejne lata.'}
