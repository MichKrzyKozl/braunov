// Kierunki przejść, grupy, daty i liczebności pochodzą z przebiegów silnika.
// Podpisy objaśniają warunki polityczne. Generator zatrzymuje się przy nieopisanej zmianie.
const {game}=require('./buduj.cjs').assemble();
const {units,parties,calendar,frakcje,blocksKO}=Function(game+';return {units,parties,calendar,frakcje,blocksKO}')();
const assert=require('node:assert/strict');
const tone=k=>({PS:'#90a5ff',RN:'#5cbd87'}[k]||parties[k][1]);
const name=k=>k==='KKP'?'KKP':parties[k][0];
const label=(k,msg)=>'<b style="color:'+tone(k)+'">'+(msg||name(k))+'</b>';
const node=(k,caption,info='')=>'<div class="node" style="--party:'+tone(k)+'">'+label(k,caption)+(info?'<small>'+info+'</small>':'')+'</div>';
const fork=(title,...cases)=>'<div class="stem"></div><div class="question"><span>'+title+'</span></div><div class="branches">'+cases.map(x=>'<div class="branch">'+x+'</div>').join('')+'</div>';
const leaf=(why,k,msg,extra='')=>'<div class="reason">'+why+'</div>'+node(k,msg,extra);
const panel=(title,body)=>'<section><h2>'+title+'</h2>'+body+'</section>';
const descriptions={
 'KO>WD':'Liberałowie wychodzą bez porozumienia z ruchem powiatowym.',
 'KO>POt':'Liberałowie wychodzą. Polska 2050 ma biura, własny klub, co najmniej ostrożne relacje i zachowaną tajemnicę świadków.',
 'PL>POt':'Klub przyjmuje piętnaścioro liberałów z KO. Federacja z PSL odpada.',
 'KO>CH':'Odrzucone ultimatum konserwatystów w sprawie szkół lub mandatu Wójcik.',
 'KO>SR':'Regiony przegrały spór o weto rad, prawybory lub pełnomocnika.',
 'KO>PaP':'Progresywiści opuszczają klub przed listopadem. Razem pozostaje poza wspólnym klubem.',
 'NL>PaP':'Progresywiści odchodzą z KO, gdy Nowa Lewica działa samodzielnie.',
 'KO>ZL':'Progresywiści wychodzą po połączeniu obu partii lewicowych.',
 'KO>RO':'Dwa spośród trzech uprawnień regionów, obecność samorządowców i uchwała o federacji. Przechodzą tylko pozostali członkowie.',
 'PS>RP':'Poparliśmy fundusz państwowy, który odrzucił premier.',
 'RP>PP':'Po utworzeniu Rozwoju Plus eksperci przejmują nadzór nad funduszem. Pracownicy otrzymują wpływ na zarządzanie.',
 'R>PP':'Porozumienie z grupą Morawieckiego po oddaniu nadzoru ekspertom.',
 'R>ZL':'Rada pracowników, współpraca z załogami oraz co najmniej rozmowy z Nową Lewicą.',
 'NL>ZL':'Spełnione warunki porozumienia z Razem. Razem nie utworzyło Polski Pracującej.',
 'ZL>R':'Po amnestii nie zapewniono publicznego wysłuchania.',
 'ZL>NL':'Po odejściu Razem w klubie pozostaje tylko dawna Nowa Lewica.',
 'ZL>PaP':'Po odejściu Razem progresywiści i dawna Nowa Lewica pozostają razem.',
 'PL>N':'Bez własnej anteny, sieci biur i federacji. Wcześniejsza zdrada świadków również może zniszczyć sieć.',
 'KF>NN':'Mentzen zachowuje własną partię. Obie daty rozłamu wykluczają się.',
 'KF>UN':'Narodowcy zrywają z Mentzenem. Natychmiast łączą się z Braunem.',
 'KKP>UN':'Braun uzyskuje wspólny klub z narodowcami.',
 'UN>KKP':'Wolski jest premierem. Protokoły z maja ujawniają nominacje poza kontrolą narodowców.',
 'UN>RN':'Unia się rozpada. Narodowcy zastrzegli sobie osobne wystąpienie.',
 'KKP>PdR':'Wolski uzyskuje 231 głosów. Siedmiu katolickich związkowców zakłada klub prezydenta.',
 'UN>PdR':'W czerwcu przechodzą związki katolickie. We wrześniu po rozpadzie Unii i uzgodnieniu wspólnego wystąpienia mogą dołączyć narodowcy.',
 'PL>PdR':'Patronat Pałacu. Brak odrębnej anteny i federacji sprzed zjazdu.',
 'RP>PdR':'Zamówienia ruszyły w lipcu, a Rozwój Plus nie połączył się z Razem.',
 'CH>PdR':'Osobne zebrania w parafiach i patronat Pałacu bez wspólnej deklaracji ze związkami.',
 'PS>PdR':'Wspólne wystąpienie, poufne załączniki oraz patronat nad wierzycielami. Dziewięciu Morawieckiego dołącza tą drogą tylko w ramach PiS.'
};
function diagrams(edges){
 const groups=new Map();
 for(const edge of edges){
  const [u,date,a,b]=edge.split('|'),id=a+'>'+b;
  assert(descriptions[id],id);assert(calendar.some(e=>e.day===date));
  const g=groups.get(id)||{a,b,dates:new Set(),units:new Set()};
  groups.set(id,g);g.dates.add(date);g.units.add(u);
 }
 for(const id of Object.keys(descriptions))assert(groups.has(id),'Brak przejścia '+id);
 const paths=k=>'<div class="moves">'+[...groups.entries()].filter(([,g])=>g.a===k).map(([id,g])=>{
 const days=[...g.dates].sort((a,b)=>a.slice(-2).localeCompare(b.slice(-2))||parseInt(a)-parseInt(b));
 return '<div><small>'+days.join(' · ')+'</small>'+label(g.a)+' → '+label(g.b)+'<p>'+descriptions[id]+'</p></div>'
 }).join('')+'</div>';
 const start=k=>node(k,name(k)+' · '+Object.values(units).filter(([,a])=>a===k).reduce((n,[v])=>v+n,0));
 const loss={l:'księgi i poufność',k:'szkoły i mandat delegatki',p:'dostęp poszkodowanych do komisji',s:'prawo gmin do odmowy'};
 const factions=Object.keys(frakcje).map(k=>{
  const u=blocksKO[k],dest=[...groups.values()].filter(g=>g.a==='KO'&&g.units.has(u)&&g.b!=='RO');
  const times=[1,2,3].map(i=>calendar.find(e=>e.id==='spor'+k+i).day);
  return '<div>'+node('KO',frakcje[k]+' · '+units[u][0],times.join('　·　'))+fork(loss[k],leaf('ugoda','KO','W klubie','Poręczenie pozostaje w mocy.'),'<div class="reason">odmowa</div>'+dest.map(g=>node(g.b,name(g.b))).join(''))+'</div>';
 }).join('');
 const last=(k,n)=>node(k,name(k)+' · '+n);
 const blocks=[
 panel('01　Koalicja Obywatelska',start('KO')+fork('18 X · Zjazd',leaf('zarząd krajowy','KO','Donald Tusk','Mandat klubu'),leaf('kontrola kół','KO','Donald Tusk','Ratyfikacja'),leaf('regiony i przywrócone prawybory','KO','Rafał Trzaskowski','Ratyfikacja'),leaf('federacja regionów','RO','Ruch Obywatelski','Donald Tusk'))+
 '<p>Regiony muszą zachować samorządowców i uzyskać dwa spośród trzech uprawnień. Liczą się pełnomocnictwa miast, decyzja koła o burmistrzu oraz nominacje regionalne. Dziewięcioro z Wybrzeża może odmówić poparcia w grudniu bez tworzenia nowej partii.</p>'),
 panel('02　Cztery odrębne spory','<p>Pierwsze dwa terminy dają okazję do rozmów przy wysokim niezadowoleniu lub złamaniu umowy. Trzeci termin wymaga konkretnej złamanej gwarancji. Odmowa zamyka dalsze spory tej frakcji.</p><div class="grid">'+factions+'</div>'+paths('KO')),
 panel('03　Polska 2050',start('PL')+fork('16 VII · Biura i antena',leaf('liberałowie KO','POt','Polska Otwarta · 29','Blokuje Trzecią Drogę'),leaf('wspólna sieć','PL','Trzecia Droga','Dwa kluby'),leaf('własna sieć','PL','Polska 2050 · 14','Samodzielny klub'),leaf('brak zaplecza','N','Niezrzeszeni · 14','Mandat z okręgów'))+paths('PL')),
 panel('04　PSL',start('PSL')+fork('27 VI · Poręczenie gmin',leaf('lokalne','PSL','Rozmowy z Bosakiem'),leaf('państwowe','PSL','Rozmowy z Wolskim'),leaf('sprzeciw rad lub brak partnerów','PSL','Bez porozumienia'))+
 '<p>W lipcu wspólna antena lub zależność Polski 2050 od sieci ludowców może odnowić Trzecią Drogę. W sierpniu federacja uzgadnia termin zmiany rządu. Przyjęcie liberałów lub wrześniowy patronat Pałacu rozwiązuje federację.</p>'+last('PSL',20)+fork('12 IX · Rząd Wolskiego',leaf('wspólny głos bez nadzoru wsi i sejmików','PSL','Lista z PdR','Odrębne 20 mandatów'),leaf('pozostałe warianty','PSL','Własna lista','Odrębne 20 mandatów'))),
 panel('05　Nowa Lewica i Razem','<div class="grid"><div>'+start('NL')+fork('28 VI · Rada zakładów',leaf('brak umowy','NL','Nowa Lewica · 25'),leaf('porozumienie','ZL','Zjednoczona Lewica'))+'</div><div>'+start('R')+fork('28 VI · Sojusznik',leaf('lewica','ZL','ZL'),leaf('eksperci i RP','PP','PP · 23'),leaf('osobno','R','Razem · 14'))+'</div></div>'+paths('NL')+paths('R')),
 panel('06　Zjednoczona Lewica',node('ZL','Zjednoczona Lewica · 39 lub 54','25 z Nowej Lewicy, 14 z Razem i ewentualnie 15 z KO')+fork('12 XI · Głos załóg',leaf('brak amnestii lub wysłuchanie','ZL','Wspólny klub'),leaf('bez wysłuchania, bez dysydentów','NL','Nowa Lewica · 25')+last('R',14),leaf('bez wysłuchania, z dysydentami','PaP','Partia Postępu · 40')+last('R',14))+paths('ZL')),
 panel('07　Prawo i Sprawiedliwość',start('PS')+fork('3 III · Fundusz Morawieckiego',leaf('bez poparcia KO','PS','PiS · 134','Rząd ma 242 głosy'),leaf('KO popiera fundusz, premier odmawia','RP','Rozwój Plus · 9','PiS ma 125 posłów, rząd 233'))+paths('PS')+paths('RP')+
 '<p>Pod rządami Brauna zjazdy mogą odrzucić kandydatów Izby. Potrzeba ponowienia zjazdów oraz dowodów z odwołań, obserwacji lub wspólnej skargi. Trzynastu związkowców może podpisać grudniowy wniosek bez zmiany klubu.</p>'),
 panel('08　Konfederacja i KKP','<div class="grid"><div>'+start('KF')+'</div><div>'+start('KKP')+'</div></div>'+fork('12 V · Siedlce i składki',leaf('uznany wynik oraz dobrowolność składek lub głosy delegatów','UN','Unia Narodowa · 78')+last('NN',30),leaf('brak porozumienia','KF','Konfederacja · 56')+last('KKP',52))+
 '<p>Druga okazja do rozłamu występuje 12 września za Bosaka, gdy kluby blokują wystąpienia, a wykaz odmów pozostaje tajny. W już istniejącej Unii otwarcie komisji przy utajnieniu odmów pozwala Braunowi odzyskać kierownictwo, jeżeli wcześniej nie zawarto umowy z cechami.</p>'+paths('KF')+paths('KKP')),
 panel('09　Rozpad Unii i otoczenie prezydenta',node('UN','Unia Narodowa · 71','Po odejściu siedmiu do PdR w czerwcu')+fork('12 IX · Zjazd PdR',leaf('brak protokołów','UN','Unia pozostaje'),leaf('protokoły i wspólne wystąpienie','PdR','Do PdR · 26')+last('KKP',45),leaf('protokoły i odrębny głos','RN','Ruch Narodowy · 26')+last('KKP',45))+paths('UN')+paths('CH')+
 '<p>Pod rządami Jana Wolskiego klub PdR powiększa się wyłącznie o posłów, którzy faktycznie do niego przechodzą. PSL i Samorządna Rzeczpospolita mogą zawrzeć umowy wyborcze. Prezydent pozostaje bezpartyjny.</p>')
 ];
 return blocks.join('');
}
module.exports=diagrams;
