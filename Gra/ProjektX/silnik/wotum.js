function groupName(g){return ({gd:'Wybrzeże',trz:'Związkowcy z PiS',kat:'Związki katolickie',izb:'Posłowie Izby',men:'Posłowie Mentzena',mor:'Grupa Morawieckiego',sam:'Samorządowcy',prog:'Progresywiści',lib:'Liberałowie',ch:'Konserwatyści',nl:'Posłowie Nowej Lewicy',raz:'Posłowie Razem'})[g.id]||names(g.u)}
function forecast(s,short){
 const f=s.f,votes=[],ledger={};
 const local=!f.brakZgody,heard=!!(!f.am||f.prosRaport||f.sporp3Tak||f.pelneAkta||f.prosProtokol||f.hearing||f.sporp2Tak||f.publikacja&&f.roszczenia);
 const lud=(!f.rowneC||!short||f.prosGminyC)&&(!f.wyjatekRO||f.przed)&&!!(f.przed||f.prosGminyC||f.utrzymajC&&!short||(!f.pslP||f.ustepstwo)&&(guaranteed(s,'s')||f.gminy||f.rezerwaMiast||f.ratunek||f.trzask||f.nadzor||f.lokalne||good(f,'PSL')));
 const air=!!(f.prosDyzur||f.czasPL||f.prosSiecPL||f.czasOtwartej||f.porownanie||f.prosTD||f.prosRewident||f.prosGdansk||f.mikrofon||f.prosEmisja||f.wspolneRadio||f.wydanieSpecjalne||f.samodzielna||f.duet||f.wspolnyGlos||f.pasmo||f.radio||f.dziennik||f.kolegium||f.sprzeciw||f.zgodaC);
 const open=!!(f.odpisyPL||f.otwarteWD||f.porownanie||f.jawnie||guaranteed(s,'l')||f.audyt);
 const za=!!(f.prosHuty||f.prosHuta||f.prosZaloga||f.ochronaDelegata||f.zalogi||f.wetaZalog||f.odszkodowania||f.regionalne||f.przemysl||f.pomoc||f.wykup||guaranteed(s,'p'));
 const labor=f.pp?f.rezolucja||f.dlugaPP&&!short&&(f.wykup||f.przemysl||f.kontrakt)||f.czasowaPP&&short&&f.wykup:
  f.zl?heard&&za&&(f.prosWspolna||(f.stabilnaZL?!short:short)):f.rozpadZL?f.prosRaz&&short:(!f.krotkaNL||short)&&(za||good(f,'R'));
 const pact=!f.td||lud&&air&&(!f.kadencjaTD||!short)&&(!f.stoTD||short);
 const teresa=(f.teresa||f.spork2Tak)&&(!f.zmianaDelegata||f.spork3Tak);
 const postVote=heard&&(!f.ciszaPost||short);
 const loyal=!!(f.prosDawni||f.zgodaSR||f.przed&&(f.powrotSR||f.mandaty))&&(!f.srP||f.ujawniamy);
 const industry=f.kontrakt||f.prosHuty||f.wieloletnie&&!short;
 const leftReason=f.zl?'Wysłuchanie, głos załóg i '+(f.stabilnaZL?'pełna kadencja.':f.komisjaZL?'sto dni.':'zgoda na oba terminy.'):f.post?'Wysłuchanie poszkodowanych. Po zastrzeżeniu spraw miast tylko sto dni.':f.pelnaNL?'Wyłącznie pełna kadencja.':'Deklaracja Nowej Lewicy obejmuje oba terminy.';
 const ppReason=f.rezolucja?'Załogi zaakceptowały obydwa terminy.':f.dlugaPP?'Pełna kadencja i gwarancja wykupu, zamówień lub wycena.':'Tylko sto dni i wcześniejsza zgoda na wykup.';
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
 add('sam',f.sr?loyal:local,f.sr?'Samodzielna reprezentacja lub wypłata z nadzorem rad albo ratyfikacją. Po umowie z Pałacem również jawność ugód.':mandate);
 add('ch',!f.chd||short&&teresa&&f.przed&&!f.bezCh,!f.chd?'Pozostali w klubie.':f.bezCh?'Odmówiliśmy wspólnej gwarancji dla szkół.':'Chadecy wymagają stu dni, mandatu Wójcik i wypłaty z góry.');
 add('prog',!f.post||(f.zl?labor:postVote),f.post?leftReason:'Pozostali w klubie.');
 add('nl',f.zl?labor:f.post?postVote:!f.pelnaNL||!short,leftReason);
 add('raz',labor,f.pp?ppReason:f.rozpadZL?'Ponowna umowa na sto dni.':f.zl?leftReason:'Współpraca z załogami lub dobre relacje.'+(f.krotkaNL?' Tylko sto dni.':''));
 const centerReason=f.td?' Oba kluby wymagają anteny i poręczenia gmin.'+(f.kadencjaTD?' Tylko pełna kadencja.':f.stoTD?' Tylko sto dni.':''):'';
 add('psl',lud&&pact,'Gwarancja gmin lub wypłata z góry.'+(f.rowneC?' Potrzebują pełnej kadencji albo poręczenia wójtów.':'')+(f.wyjatekRO?' Wyłączenie gminy wymaga wypłaty z góry.':'')+centerReason);
 add('pl',air&&pact&&(!f.otwarta||open)&&(!f.upadek||f.regionalnyDruk||f.prosPowiaty||f.mandaty||f.regionalne),'Antena. W federacji również gminy, w Polsce Otwartej jawność, bez klubu podpisy okręgów.'+centerReason);
 add('trz',f.trzynastu&&(short||f.jawnie),f.trzynastu?'Zgoda okręgów oraz krótki mandat lub jawne podpisy.':f.powod13);
 add('mor',f.pp?labor:f.rp&&!f.bezHut&&industry&&f.przemysl&&(s.g>=0||f.prosHuty||f.wplata||f.kontrakt),f.pp?ppReason:'Po wyjściu z PiS chcą zamówień i pokrycia kosztów. Pełny mandat, wycena lub poręczenie hutników. Wyłączenie hut kończy rozmowy.');
 add('men',party(s,'men')==='NN'&&(!f.B||f.rozmowyNN||f.prosCechNN)&&f.wolnosc&&short&&f.przed&&(f.prosCechNN||f.kolegium||s.g>=0&&s.poll[party(s,'ko')]>=270),'Za Bosaka potrzebna jest też osobna umowa bez klubowego weta. Nowa Nadzieja wymaga dobrowolności składek, stu dni, wypłat z góry i otwarcia debaty lub stabilnej gospodarki przy 27% poparcia naszych list.');
 add('kat',short&&teresa&&!f.zerwanyMost&&(f.parafie||f.prosBiskup||f.apelKurii||f.prosParafie||f.prosCh||guaranteed(s,'k')),'Związkowcy wymagają stu dni, mandatu Wójcik oraz kontaktu z kurią i pomocy parafii, chadeków lub poręczenia konserwatystów.');
 add('izb',f.A&&(f.ofertaIzby||f.prosBiuro)&&short&&!f.jawnie&&f.ustepstwo&&(f.slaby||f.rewizja&&f.protokoly),'Za Brauna przy spadku poniżej 6,5% lub kontroli mandatów od środka. Żądają stu dni, dyskrecji i umowy o zachowaniu biura.');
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
  'Braun zostaje. Każdy projekt rządu wymaga zgody Izby',
  'Braun odwołany na sto dni. Kandydatka wróci po zaufanie',
  'Braun utrzymuje rząd, lecz traci kontrolę nad listami PiS'
 ],
 B:[
  'Bosak odwołany. Organizacje zabiorą głos bez zgody klubów',
  'Bosak odwołany. Pierwsze słowo nadal należy do klubów',
  'Bosak zostaje. Niezależne audycje przetrwały',
  'Bosak zostaje. Tylko kluby mogą zapraszać do konsultacji',
  'Bosak odwołany. Rząd na sto dni otwiera konsultacje',
  'Bosak zostaje premierem, Braun kontroluje jego klub'
 ],
 C:[
  'Wolski odwołany. Gminy mogą wystąpić o pomoc z pominięciem Pałacu',
  'Wolski odwołany. Ugody z Nawrockim pozostają w mocy',
  'Wolski zostaje. Gminy mogą wspólnie zaskarżyć umowy z Pałacem',
  'Wolski zostaje. Nawrocki decyduje o pomocy dla gmin',
  'Wolski odwołany. Rząd na sto dni przegląda ugody',
  'Wolski zostaje. PdR przejmuje posłów PiS'
 ]
};
function finish(f,s){
 const v=s.final=forecast(s,!!f.sto);
 vote(s,'13 XII · Zmiana rządu',v.ledger);
 f.win=v.total>=231;f.obrona=!!(f.prosBank||f.prosEmisja||f.prosPowiatC||f.pierwszyCzwartek||f.wydanieSpecjalne||f.sprzeciw||f.dziennik||f.kolegium||f.ujawniamy);
 const revolt=f.A?f.stopList:f.B?f.braunGora:party(s,'prez')==='PdR';
 s.end=s.route+(f.win?f.ustepstwo?2:f.sto?5:1:revolt?6:f.obrona?3:4);
}
function endingText(s){
 const f=s.f,v=s.final,need=231-v.total;
 const intro=f.win?'Sejm odwołał '+(f.A?'Grzegorza Brauna':f.B?'Krzysztofa Bosaka':'Jana Wolskiego')+' i wybrał Małgorzatę Kidawę-Błońską. Wniosek poparło '+v.total+' posłów. '+(f.sto?'Za sto dni kandydatka ma ponownie wystąpić o zaufanie.':'Uzyskała poparcie dla programu do końca kadencji.'):
 'Wniosek upadł. Za zmianą rządu padło '+v.total+' głosów. Do 231 zabrakło '+need+'. Premierem pozostaje '+(f.A?'Grzegorz Braun.':f.B?'Krzysztof Bosak.':'Jan Wolski.');
 const fate=f.win?(f.A?'Rząd nie przyjmie obowiązku uzyskiwania zgody Izby. '+(f.ustepstwo?'Zgodnie z naszą umową delegaci zachowają biuro i prawo do opiniowania projektów.':'Delegaci utracili wpływ na kolejność prac rządu.'):
 f.B?'Kluby nie uzyskają wyłączności na zgłaszanie gości. '+(f.ustepstwo?'Wynegocjowane pierwszeństwo pozwoli im nadal ustalać początek każdej debaty.':'Organizacje mogą występować bez ich zgody.'):
 'Pałac traci wyłączność na podział pomocy. '+(f.ustepstwo?'Podpisane ugody zachowują moc. Gminy, które je odrzuciły, nadal czekają na pieniądze.':'Rady gmin mogą zwrócić się bezpośrednio do rządu.')):
 'Po głosowaniu rząd przyjmuje zapowiedziane porozumienie. '+threat(f)+(f.obrona?(f.A?' Senat zachował prawo publicznego dokumentowania odmów Izby.':f.B?' Niezależne audycje przetrwają poza konsultacjami gabinetu.':' Gminy zachowały dostęp do treści umów i mogą wspólnie je zaskarżać.'):' Opozycja nie zabezpieczyła niezależnego trybu ogłaszania sprzeciwu.');
 const swing=v.votes.filter(x=>!['prez','bra','bos','ko'].includes(x.id)&&x.yes===f.win&&(x.u!==party(s,'ko')||!f.win));
 const pivotal=swing.filter(x=>x.n>=(f.win?1-need:need)).sort((a,b)=>a.n-b.n);

 const w=pivotal[0]||swing.find(x=>['trz','ch','mor','psl','pl','raz','prog'].includes(x.id))||swing[0];
 const edge=s.end.endsWith('6')?(f.A?'Okręgi PiS wybrały jednak własnych kandydatów. Premier musi odtąd zabiegać o poparcie ludzi, których chciał usunąć z list.':f.B?'O tym, kogo zaprosi klub premiera, zadecyduje Grzegorz Braun. Wygrane głosowanie nie przywróciło Bosakowi przywództwa w Unii.':'Dawne kierownictwo PiS wystąpiło po raz pierwszy w imieniu PdR. Prezydent ma już w klubie '+seats(s).PdR+' posłów.'):null;
 const alt=forecast(s,!f.sto);
 const absent=[...new Set(v.votes.filter(g=>!g.yes&&['gd','sam','lib','prog','ch','nl','raz','pl','psl','trz'].includes(g.id)).map(g=>groupName(g)+' ('+g.n+')'))];
 const missing=absent.length?'Poparcia odmówili '+absent.join(', ')+'.':'Dawna opozycja i trzynastu związkowców poparli wniosek.';
 return [intro,fate,missing,...(edge?[edge]:[]),f.czwartek,(f.sto?'Przy pełnej kadencji':'Przy stu dniach')+' za wnioskiem padłoby '+alt.total+' głosów.'+((alt.total>=231)!==f.win?' Sam termin zmieniłby wynik.':''),...(w?[groupName(w)+' · '+w.n+' głosów. '+(f.win?'Bez tej grupy mielibyśmy '+(v.total-w.n)+' głosów.':'Z jej poparciem mielibyśmy '+(v.total+w.n)+' głosów.')+' '+w.reason]:[])];
}
function threat(f){return f.A?'Braun uzależni wniesienie każdego rządowego projektu od zgody Izby Wspólnot.':f.B?'Bosak odda kierownictwom klubów wyłączne prawo zapraszania do konsultacji rządowych.':'Wolski powierzy biuru Nawrockiego decyzje o pomocy dla zadłużonych gmin na kolejne lata.'}
