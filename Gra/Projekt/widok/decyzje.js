function nextCaption(s){return calendar[s.i].next||({przerwa:'Kogo dopuścimy do pytań? →',liczenie:'Kto ma szansę na 231 głosów? →'})[calendar[s.i].id]}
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
  return why?'<div class="choice unavailable locked27" aria-disabled="true">'+paint(resolve(o.label,s))+'<i>'+paint(why)+'</i></div>':'';
 }).join('');
}
