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
// Zapis zawiera stałe nazwy scen i odpowiedzi.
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

const sceneKey=e=>e.id.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function saveStep(path,e,o){return (path||'x1')+','+sceneKey(e)+':'+o.key}
function previousPath(p){return p.lastIndexOf(',')<=2?'':p.slice(0,p.lastIndexOf(','))}
function readGame(path,visit){
 const s=begin(),journal=[];
 let at='';
 if(path){
  const [version,...tokens]=path.split(',');
  if(version!=='x1'||!tokens.length)return null;
  for(const token of tokens){
   const ev=calendar[s.i],o=available(s).find(x=>token===sceneKey(ev)+':'+x.key);
   if(!o)return null;
   if(!affordable(s,o))return {s,journal,blockedAt:at.length};
   if(ev.type==='decision')journal.push([at,ev.day,resolve(o.label,s)]);
   at=saveStep(at,ev,o);step(s,o);visit?.(s);
  }
 }
 return {s,journal};
}
