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
  else if(parties[key]){
   // Jedna oferta może dotyczyć kilku alternatywnych nazw klubu.
   if(seats(s)[key])s.f.rel[key]=clamp(rel(s.f,key)+d);
  }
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
 if(!retained(s,k))throw Error('Ponowny rozłam '+k);
 (s.exits??={})[k]={promise,old,advisor:a.name};s.n[k]=null;delete s.deals[k];delete s.ready[k];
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
function dispute(k,no,day,why,deal,reject,cost,broken=()=>false,active=always){
 const id='spor'+k+no,ok=id+'Tak',out=id+'Nie',u=blocksKO[k];
 decision(id,day,frakcje[k]+' żądają ustępstwa',(f,s)=>[
  resolve(why,s), broken(f,s)?'Wcześniej daliśmy im w tej sprawie słowo. Dziś żądają wykonania umowy.':'Po kolejnych sporach z kierownictwem frakcja postawiła ultimatum.',
  'W razie odmowy z klubu odejdzie '+units[u][0]+' posłów.'],
  [opt(ok,deal,k+'-- '+cost,always,(f,s)=>{f['ugoda'+k]=true;s.note.push('Ugoda. '+frakcje[k]+' pozostają w partii.')}),opt(out,reject,'',always,(f,s)=>splitKO(s,k))],
  (f,s)=>retained(s,k)&&active(f,s)&&(s.n[k]>=4||broken(f,s)));
 congress(id+'Wynik',day,(f,s)=>frakcje[k]+' poza KO',(f,s)=>{
  const change=k==='l'?(f.otwarta?'Polska 2050 przyjmuje liberałów. Polska Otwarta odrzuca wspólną listę z PSL.':'Wolni Demokraci będą żądać jawności umów przed każdym wspólnym głosowaniem.'):
   k==='p'?(f.zl?'Progresywiści dołączają do Zjednoczonej Lewicy. Z dawną Nową Lewicą tworzą w niej wspólną grupę na rzecz jawnych przesłuchań.':'Progresywiści i Nowa Lewica tworzą Partię Postępu. Wspólne głosowanie uzależniają od wysłuchania poszkodowanych.'):
   k==='k'?'Chrześcijańska Demokracja rozpoczyna rozmowy z katolickimi związkowcami. Oba środowiska żądają uznania wyborów załóg.':
   'Samorządna Rzeczpospolita odmawia centrali prawa do podpisywania umów w imieniu gmin. Ludowcy zapraszają burmistrzów do osobnych negocjacji.';
  const exit=s.exits[k];
  return ['Nasz klub opuściło '+units[u][0]+' posłów. '+change,resolve(why,s)+' Odrzuciliśmy ich żądanie.',exit.advisor+' opuszcza zespół doradców. '+(exit.promise?'Poręczenie traci moc. ':'')+'Zamiast '+exit.old+' posłów mamy '+seats(s)[party(s,'ko')]+'.','Do zmiany rządu wciąż potrzeba 231 głosów. Po odejściu frakcji naszemu klubowi brakuje do tego '+(231-seats(s)[party(s,'ko')]) +'.'];
 },null,f=>f[out]);
}
function year(day){return day.endsWith('.12')&&parseInt(day)>=14?2027:2028}
function date(s){const day=calendar[s.i].day;return year(day)===2027?daty[0]:daty[Number(day.slice(-2))]+' 2028'}
function dateFull(day){return parseInt(day)+' '+['','stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'][+day.slice(-2)]+' '+year(day)}
function before(s){return {n:{...s.n},g:s.g,clubs:seats(s),f:{rel:{...s.f.rel}}}}
