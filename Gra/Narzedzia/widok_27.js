const photos27={
 bosak:[33,'Krzysztof Bosak'],czarzasty:[58,'Włodzimierz Czarzasty'],holownia:[133,'Szymon Hołownia'],
 'kosiniak-kamysz':[174,'Władysław Kosiniak-Kamysz'],mentzen:[241,'Sławomir Mentzen'],
 morawiecki:[246,'Mateusz Morawiecki'],zandberg:[442,'Adrian Zandberg']
};
function photoCredits(){
 return '<p>Sejm RP, X kadencja · Portrety poselskie</p><p>'+Object.values(photos27).map(([id,name])=>
  '<a href="https://api.sejm.gov.pl/sejm/term10/MP/'+id+'/photo">'+name+'</a>').join(' · ')+'</p>';
}
function illustration(s){
 const id=calendar[s.i].id,f=s.f;
 const key=({godzina:'bosak',zastepca:f.rotacja?'holownia':null,lokale:'holownia',mor:'morawiecki',
  konfa:'mentzen',liczenie:'kosiniak-kamysz',sukcesja:f.B?'bosak':null,archiwa:'czarzasty',razem:'zandberg',
  mentzen:'mentzen',lipiecB:'bosak'})[id];
 if(!key)return '';
 const name=photos27[key][1];
 return '<figure class="portrait27"><img src="fotografie/sejm-'+key+'.jpg" alt="'+name+'"><figcaption>'+name+'</figcaption></figure>';
}
function nextCaption(s){
 return ({izba:'Odpowiedzmy na zaproszenie →',przerwa:'Kogo dopuścimy do pytań? →',liczenie:'Kto ma szansę na 231 głosów? →',
  stanowisko:'Stanowisko pozostałych klubów →'})[calendar[s.i].id];
}
// Zostawiamy numery tylko przy dostępnych ofertach, zgodnie z zapisem gry.
// Nie zdradzamy przyszłych rozłamów, nazw partii ani progów liczbowych.
function whyBlocked(s,key){
 const f=s.f;
 switch(key){
  case 'prosPL':return !f.biura?'W grudniu wybraliśmy kancelarię. Nie otworzyliśmy wspólnych biur.':'Polska 2050 odmówiła udostępnienia sieci biur. Potrzebne są dobre relacje.';
  case 'prosNagranie':return !f.rotacja?'Zachowaliśmy czterdzieści minut. Polska 2050 nie prowadziła audycji.':'Po ostatnich sporach Polska 2050 odmówiła nam kopii. Potrzebne są dobre relacje.';
  case 'prosProwadzenie':return !f.rotacja?'Przy podziale według mandatów PSL ma tylko kilka minut.':!(f.depozyt||f.stenogram)?'Nie mamy nagrania, na którym słychać odpowiedź Rudzkiego.':'Ludowcy nie wezmą odpowiedzialności za przebieg obrad. Potrzebne są dobre relacje z PSL.';
  case 'zgodaB':return f.kraj?'Związaliśmy już miasta poręczeniem krajowym.':!f.aktaBos?'Bosak nie dostał od nas materiałów Senatu.':!f.minister&&!f.protokoly?'Rudzki pozostał na stanowisku, a mandaty nie zostały sprawdzone.':'Bosak nie zyskał poparcia delegatów ani wyłączności na marcowe przesłuchanie.';
  case 'zgodaC':return f.lokalne?'Miasta zastrzegły sobie prawo do osobnych umów.':!f.palac?'Nie zawarliśmy ugód z Pałacem.':'Prezydent nie uzyskał stałego czasu na antenie.';
  case 'prosMniejszosc':return !f.prosProwadzenie?'Ludowcy nie prowadzili marcowego wysłuchania.':'Od marca straciliśmy zaufanie ludowców. Potrzebne są dobre relacje z PSL.';
  case 'apelacja':return 'W grudniu i marcu zachowaliśmy kontrolę nad wystąpieniami. Nie ma też umowy z Mentzenem o odwołaniach.';
  case 'prosRady':return !f.nadzor?'Nie wywalczyliśmy udziału rad w nadzorze nad ugodami.':f.sr&&!f.zgodaSR?'Po rozłamie nie uzyskaliśmy zgody samorządowców.':'Wójtowie nie poręczą umowy bez dobrych relacji z PSL.';
  case 'prosSLD':return 'Nie uzyskaliśmy zgody na wspólne negocjacje. Potrzebne są dobre relacje z klubem lewicy.';
  case 'trzask':return f.sr?'Samorządowcy odeszli z KO.':!strong(f)?'Za mało regionów zachowało niezależne pełnomocnictwa.':'Nie przywróciliśmy wyniku prawyborów. Trzaskowski nie kandyduje.';
  default:return '';
 }
}
function decisionRows(s,path,opts){
 return calendar[s.i].options.map(o=>{
  const i=opts.indexOf(o);
  if(i>=0)return paidChoice(s,o,path+i.toString(36),paint(resolve(o.label,s)));
  const why=whyBlocked(s,o.key);
  return why?'<div class="choice unavailable locked27" aria-disabled="true">'+escape(resolve(o.label,s))+'<i>'+escape(why)+'</i></div>':'';
 }).join('');
}
const pair27=(()=>{
 const yes=demos.goals.decydujace13,no=demos.goals.przegrana13;
 if(!yes||!no)return null;
 const split=[...yes].findIndex((c,i)=>c!==no[i]);
 return {start:yes.slice(0,split),yes,no};
})();
function compare27(){
 if(!pair27)return '';
 const result=(p)=>link('gra/'+p,readGame(p).s.final.total+' głosów →');
 return '<h2>Jedna decyzja, dwa wyniki</h2>'+para('W tym przebiegu zgodziliśmy się na wzajemne gwarancje i zaproponowaliśmy rząd na sto dni. Zmieniliśmy tylko odpowiedź udzieloną związkowcom 29 października.')+
 '<p>'+link('umowa','Wróć do rozmowy z trzynastoma posłami →')+'</p>'+
 '<p>Wspólna deklaracja　'+result(pair27.yes)+'</p><p>Pierwszeństwo KO　'+result(pair27.no)+'</p>';
}
function changes(){
 return bookPage('Godzina opozycji',para('W grudniu Bosak oddaje nam czterdzieści minut na antenie. W marcu będziemy decydować, czy do mikrofonu dopuścić także poszkodowanych za naszych rządów. Jeśli odmówimy, ich przesłuchanie może dać Bosakowi głosy potrzebne do zmiany premiera.')+
 '<h2>Od pierwszego pytania do zmiany rządu</h2><p>'+demoLink('godzina','27 XII · Podział anteny')+'　'+demoLink('gornicy','27 III · Górnicy')+'　'+demoLink('kopia','15 V · Nagranie z marca')+'</p>'+
 '<h2>Trzy rządy, trzy skargi</h2>'+para('Po czerwcowym głosowaniu nasza własna decyzja wraca w sporze o prawo do odpowiedzi. Każdy odnośnik otwiera przykładową rozgrywkę z innym przebiegiem.')+
 '<p>'+link('bosak','27 VI · Bosak zastępuje Brauna →')+'</p><p>'+demoLink('lipiecA','Braun · Bunt delegatów Izby')+'</p><p>'+demoLink('lipiecB','Bosak · Skarga na KO')+'</p><p>'+demoLink('lipiecC','Nawrocki · Dług gminy')+'</p>'+
 '<h2>Trzynaście głosów</h2>'+para('Za złamanie obietnicy możemy stracić poparcie związkowców. Jeśli dotrzymamy słowa, sami mogą zaproponować nam umowę. W grudniu trzeba ustalić, kto dostanie głos po przegranej.')+
 '<p>'+demoLink('odmowaKlubu','10 VIII · Sprostowanie')+'　'+demoLink('poprawka13','29 X · Wspólny wniosek')+'　'+demoLink('odpowiedzOpozycji','1 XII · Ostatnia audycja')+'</p>'+
 compare27()+'<p>'+link('prolog1','Rozpocznij od przysięgi →')+'　'+link('reguly','Warunki przemian')+'　'+link('tekst','Kalendarz')+'</p>');
}
