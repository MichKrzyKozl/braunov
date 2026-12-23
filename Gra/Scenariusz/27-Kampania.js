// VIII · Godzina opozycji. Edycja poszczególnych wydarzeń VII po identyfikatorze.
function scene(id){
 const ev=calendar.find(e=>e.id===id);
 if(!ev)throw Error('Nie ma wydarzenia '+id);
 return ev;
}
function beforeScene(id,build){
 const ix=calendar.indexOf(scene(id)),length=calendar.length;
 build();
 calendar.splice(ix,0,...calendar.splice(length));
}
function afterEnter(id,apply){
 const ev=scene(id),old=ev.enter;
 ev.enter=(f,s)=>{old?.(f,s);apply(f,s)};
}
function replyAfter(key,text){replies[key]=text}
const priorNovember=calendar.indexOf(scene('wybrzeze'));
calendar.splice(calendar.indexOf(scene('rada26.11')),0,...calendar.splice(priorNovember,1));
Object.assign(expenses,{
 stenogram:[1,'Niezależna dokumentacja posiedzeń'],
 wspolneRadio:[2,'Transmisja z regionów'],
 wydanieSpecjalne:[1,'Dodatkowe wydanie radiowe']
});
scene('wotum').body=[
 'Za rządem Grzegorza Brauna głosowało 242 posłów. Przeciw było 218. Na liście głosujących za znaleźliśmy nazwiska wszystkich 23 posłów PiS, na których liczyliśmy jeszcze wczoraj.',
 'W kampanii każdy z nich wykluczał rząd z Braunem. W styczniu trzy wytwórnie taboru w ich okręgach kończą ostatnie zamówienia. Wczoraj wieczorem premier dopisał do umowy koalicyjnej zakup tysiąca wagonów w krajowych zakładach.',
 'PiS obejmuje większość ministerstw. Kaczyński zapewnił swój klub, że w razie zerwania umowy będą mogli wymienić premiera. Dziś po raz pierwszy od wyborów przedstawiciele PiS zapytali nas, czy w takim wypadku poprzemy ich kandydata.'
];
scene('izba').body=[
 'Wczoraj prezydent Karol Nawrocki zaprosił samorządy, związki i stowarzyszenia na 3 maja. Po jednym dniu obrad Kongres Narodu miał przedstawić mu zalecenia i zakończyć pracę.',
 'Dziś premier rozesłał tym samym organizacjom projekt konstytucji. W miejsce Senatu wpisano Izbę Wspólnot. Jej pierwszymi członkami mają zostać delegaci na majowy Kongres.',
 '?Co Braun może zrobić bez zmiany konstytucji?',
 'Do zmiany konstytucji brakuje mu głosów. Może jednak decydować, jakie projekty jego gabinet wniesie do Sejmu. Zapowiedział, że każdy z nich wycofa na żądanie delegatów.',
 'Pierwszym projektem będzie podział zamówień dla przemysłu. Posłowie PiS, którzy wczoraj zapewnili Braunowi większość, będą zabiegać o zgodę Izby na inwestycje w swoich okręgach. O tym, kto może wysłać do niej delegatów, rozstrzyga minister Adam Rudzki.'
];
beforeScene('rada29.12',()=>{
 decision('godzina','27.12','Godzina opozycji',[
 'Od stycznia po każdym czwartkowym wystąpieniu premiera radio ma nadawać godzinę pytań opozycji. Odpowiedzi ministrów trafią do protokołu komisji sejmowej.',
 'Marszałek Bosak proponuje podział czasu według liczby posłów. Z naszych 145 mandatów wynika czterdzieści minut. Następne dwadzieścia przypadnie łącznie czterem pozostałym klubom.',
 'Polska 2050 ma dość czasu na odczytanie jednego pytania. Prosi nas, żeby przepytujący mogli wracać do spraw, na które rząd nie odpowiedział. Na każde takie wystąpienie trzeba będzie oddać część naszego czasu.'
 ],[
  opt('rotacja','Oddajmy mniejszym klubom co drugi czwartek. Pozwólmy im ponawiać pytania aż do skutku.','PL+ PSL+ R+ l-'),
  opt('minuty','Przyjmijmy podział Bosaka. W czterdzieści minut możemy przedstawić własny program.','PL- PSL- l+ PS+')
 ]);
});
replyAfter('rotacja','Polska 2050 przyjmuje dyżur w pierwszy czwartek po przerwie. Zbierze pytania, które ministrowie pozostawili bez odpowiedzi.');
replyAfter('minuty','Bosak ogłosił, że oba największe kluby uznają liczbę mandatów za podstawę podziału anteny. Mniejsze kluby będą zabiegać o czas u nas.');
beforeScene('parafie',()=>{
 decision('zastepca','22.01','Pytanie bez odpowiedzi',f=>[
  f.rotacja?'Polska 2050 poświęciła swój pierwszy dyżur sprawie kolejarzy. Trzykrotnie pytała Rudzkiego, czy może odwołać delegata wybranego przez załogę.':'Przez całe nasze wystąpienie Rudzki tłumaczył, ile wagonów dostaną zakłady. Nie odpowiedział na pytanie o prawo do odwołania wybranego delegata.',
  'W odpowiedzi pisemnej minister dopuszcza zastępstwo „w razie przeszkody”. Na antenie wyjaśnił, że przeszkodą może być również odmowa podpisania porozumienia z rządem. W urzędowym zapisie tej odpowiedzi zabrakło.'
 ],[
  opt('prosNagranie','Poprośmy Polskę 2050 o kopię audycji. Będziemy potrzebowali zgody jej rozmówców.','PL+',f=>f.rotacja&&good(f,'PL')),
  opt('stenogram','Zlećmy porównanie dostępnych nagrań z protokołami. Prawnicy naszego klubu podpiszą ustalenia.','l-'),
  opt('urzad','Powołajmy się na odpowiedź pisemną. Będziemy mogli ją zaskarżyć, choć brakuje w niej słów ministra.','l+')
 ]);
 decision('wlasciciel','23.01','Warunek redakcji','Wolontariusze zachowali audycję wraz z nazwiskami kolejarzy. Polska 2050 chce, żeby w razie sporu o opublikowanie materiału ostatnie słowo należało do pracowników. Dotyczy to także materiałów obciążających poprzedni rząd.',[
  opt('depozyt','Przekażmy załodze prawo do ogłoszenia nagrania, również wbrew naszemu klubowi.','PL+ p-'),
  opt('urzad','Odmówmy przekazania kontroli. Zostanie nam pismo Rudzkiego.','PL-- p+')
 ],f=>f.prosNagranie);
});
scene('mor').body=f=>f.rp?[
 'Dziewięciu posłów Mateusza Morawieckiego wystąpiło z PiS. Ich nowy klub, Rozwój Plus, nie podpisał umowy z premierem. Z 242 głosów pozostały mu 233.',
 'W lutym poparliśmy ich wniosek o państwowe gwarancje dla przemysłu. Gdy Braun go odrzucił, Morawiecki zażądał od PiS głosowania wbrew premierowi. W okręgach przeważył strach przed utratą zamówień.',
 'Rozwój Plus szuka teraz poparcia u reprezentantów załóg. Razem proponuje w zamian oddanie pracownikom połowy miejsc w zarządach ratowanych zakładów.'
]:[
 'Mateusz Morawiecki pozostaje w PiS. Bez naszego poparcia dla jego funduszu nie zebrał w klubie większości za zmianą programu. W zamian otrzyma nadzór nad wydatkami.',
 'Braun zachował 242 głosy. Trzynastu posłów związanych z „Solidarnością” zastrzegło sobie jednak swobodę głosowania w sprawie odpowiedzialności ministra Rudzkiego.'
];
beforeScene('rada29.03',()=>{
 news('przerwa','26.03','Prezydium Sejmu','Kto wystąpi w czwartek?',f=>[
  'Bosak po raz pierwszy odmówił rządowi zgody na odwołanie audycji. Braun musi wyjaśnić, dlaczego jego minister powierzył negocjacje w dwóch kopalniach ludziom odrzuconym przez załogi.',
  f.depozyt?'Kolejarze zgodzili się odtworzyć odpowiedź Rudzkiego ze stycznia. To oni ustalą kolejność pytań.':f.stenogram?'Nasi prawnicy odnaleźli brakujący fragment w nagraniach dwóch stacji regionalnych. Marszałek potwierdził zgodność obu kopii.':'Dysponujemy tylko pismem, które dopuszcza zastępstwo. Rudzki utrzymuje teraz, że chodziło wyłącznie o chorobę delegata.',
  f.minuty?'Przyjęliśmy zasadę proporcjonalności. Jedynie nasz klub ma dość czasu na przesłuchanie obu stron.':'Wymogliśmy w grudniu prawo do ponawiania pytań. Mniejsze kluby proponują, żeby wykorzystali je sami górnicy.'
 ]);
 decision('gornicy','27.03','Pierwszeństwo załogi','Związkowcy z PiS zgodzą się wystąpić przeciw ministrowi, jeżeli dopuścimy pytania o takie same nominacje za naszych rządów. Nasi byli ministrowie proponują ograniczyć posiedzenie do obecnej kadencji.',[
  opt('rownosc','Przyjmijmy pytania o obydwa rządy. Zagwarantujmy prawo odpowiedzi każdemu, kogo dotyczy skarga.','PS+ R+ p- s+'),
  opt('tylkoRzad','Ograniczmy przesłuchanie do nominacji Rudzkiego. Od początku do końca będziemy pytać premiera.','PS- R- l-'),
  opt('prosProwadzenie','Powierzmy obrady ludowcom. Mają nagranie i zgodę obu stron na niezależne prowadzenie sprawy.','PSL+ PS+',f=>f.rotacja&&good(f,'PSL')&&(f.depozyt||f.stenogram))
 ]);
});
afterEnter('dowod',(f,s)=>{
 if(f.prosProwadzenie)s.note.push('PSL dopuściło pytania o obie kadencje. Na wniosek związkowców archiwum trafi do komisji, a nie do naszego klubu.');
 if(f.rownosc)s.note.push('Były minister z naszego rządu potwierdził, że odrzucił dwóch kandydatów związku. Po jego zeznaniach dwaj posłowie PiS wycofali obronę Rudzkiego.');
 if(f.tylkoRzad)s.note.push('Bosak zaproponował poszkodowanym osobne posiedzenie pod swoim przewodnictwem. Zachowa wyłączność na ich zeznania.');
});
beforeScene('gwarancja',()=>{
 decision('kopia','15.05','Nagranie z marca',f=>[
  f.zdrada?'Po ujawnieniu nazwisk Polska 2050 odmówiła dalszego pośrednictwa. Kopie, które otrzymaliśmy pod warunkiem poufności, wycofano.':'Po otwartych przesłuchaniach ostatni związkowiec odmawia spotkania z naszym klubem.',
  'W marcu pozwoliliśmy załogom pytać również o nominacje za naszych rządów. Teraz proponują, że same przedstawią nagranie komisji. Warunkiem jest umieszczenie w raporcie nazwisk również naszych byłych ministrów.'
 ],[
  opt('sygnatura','Zgódźmy się na pełny raport. Załoga wróci do negocjacji z trzynastym posłem.','PS+ s+'),
  opt('odrzutRaportu','Ograniczmy raport do obecnego gabinetu. Ostatni poseł nie wznowi rozmów.','PS- s-')
 ],f=>(f.opinia||f.zdrada)&&!f.prosCech&&(f.rownosc||f.prosProwadzenie)&&(f.stenogram||f.depozyt&&!f.zdrada));
});
{
 const e=scene('gwarancja'),prior=e.when,body=e.body;
 e.when=(f,s)=>prior(f,s)||f.sygnatura;
 e.body=(f,s)=>{const a=body(f,s);if(f.sygnatura)a[0]='Załoga dostarczyła komisji nagranie wraz z zeznaniami o obu rządach. Ostatni poseł PiS wznowił rozmowy.';return a};
}
beforeScene('kandydaci',()=>{
 congress('liczenie','20.06','Rozmowy bez naszego udziału',f=>[
  'Kierownictwo PiS najpierw sprawdziło, czy przez zmianę premiera może odzyskać kontrolę nad zamówieniami. Po zsumowaniu własnych głosów i posłów '+(f.unia?'Ruchu Narodowego i Nowej Nadziei':'Konfederacji')+' doliczyło się '+(f.rp&&!f.przemysl?'181. Dziewięciu z Rozwoju Plus odmówiło bez gwarancji dla przemysłu.':'190. Do większości brakuje 41.'),
  f.tylkoRzad?'W marcu zostawiliśmy Bosakowi przesłuchanie poszkodowanych za naszych rządów. Z ich zeznaniami objechał okręgi. Część delegatów widzi w nim jedynego obrońcę przed dwoma kolejnymi gabinetami.':'Po marcowym wysłuchaniu Bosak nie może już wystąpić jako jedyny rzecznik załóg. Musi przekonać delegatów do obrony ich własnych mandatów.',
  '?Co zrobią ludowcy?',
  f.gminy&&rel(f,'PSL')>=4?'Zarząd PSL chce szybkiej zmiany rządu. Wójtowie przypominają jednak o grudniowej deklaracji z nami. Bez poręczenia będą głosować przeciw podpisaniu umowy.':'Wójtowie nie uzyskali wiążącej gwarancji we współpracy z nami. Upoważnili zarząd PSL do samodzielnych negocjacji z oboma kandydatami.'
 ]);
});
scene('kandydaci').body=f=>[
 'Bosak i Jan Wolski zgadzają się znieść obowiązkową składkę na izby. Mentzen poprze każdego, kto zbierze resztę głosów. Dwadzieścia mandatów PSL może dopełnić tylko jedną większość.',
 canPal(f)?'Wolski ma poparcie czternastu posłów Polski 2050 i siedmiu katolickich związkowców. Przekonały ich ugody z gminami i gwarantowany czas w radiu.':'Bez ugód i stałej anteny Wolski nie pozyskał razem Polski 2050 i katolickich związkowców.',
 canBos(f)?'Bosak uzyskał 21 deklaracji z obozu Brauna. '+(f.tylkoRzad&&!f.cech&&!f.zjazd?'Rozstrzygnęło oddane mu przez nas marcowe przesłuchanie.':'Delegaci otrzymali od niego materiały Senatu i zapewnienie, że zachowają mandaty.'):'Bosakowi nie udało się zebrać 21 deklaracji przeciw premierowi we własnym obozie.',
 f.rp&&!f.przemysl?'Bez dziewięciu posłów Morawieckiego obaj kandydaci mogą liczyć najwyżej na 222 głosy. Nasze stanowisko przesądzi o dalszych rozmowach z PSL.':'Żaden z kandydatów nie potrzebuje głosów KO. Decydujemy, czy ułatwić ludowcom zawarcie umowy.'
];

// Po zmianie rządu wraca ten sam spór, ale prawo do odmowy należy do innej instytucji.
scene('latoB').body=(f,s)=>{
 const clubs=seats(s),largest=clubs.KO>=Math.max(...Object.values(clubs));
 return [
  'Krzysztof Bosak zniósł obowiązek uzyskiwania zgody Izby przed wniesieniem ustawy. Zażądał w zamian, by odtąd każdą organizację występującą w konsultacjach przedstawiał jeden z klubów.',
  f.minuty?'W grudniu sami poparliśmy jego zasadę podziału czasu według liczby posłów. Dziś premier przywołał nasze stanowisko, broniąc prawa klubów do wskazywania gości.':'W grudniu odstąpiliśmy mniejszym klubom co drugi czwartek. Bosak zostawia im te terminy, ale chce, żeby za każde wystąpienie odpowiadał przewodniczący klubu.',
  largest?'Jako największy klub dostaniemy najwięcej czasu. Na liście organizacji proszących nas o głos są również ci, którzy zarzucają nam nadużycia.':'Po odejściach mamy '+clubs.KO+' mandatów. Na podziale, który w grudniu dawał nam pierwszeństwo, więcej zyska dziś PiS.'
 ];
};
beforeScene('centrum',()=>{
 decision('lipiecA','12.07','Wniosek przeciw własnej Izbie',f=>[
  'Trzy organizacje, które wybrały prezydium Izby, wystąpiły o odwołanie jego przewodniczącego. Premier uzależnił ich zamówienia od poparcia kandydatów do Sejmu. Chcą odczytać protest w Godzinie opozycji.',
  f.wejsc?'Nasi obserwatorzy mogą potwierdzić treść skargi. Przyjmując ją, potwierdzimy zarazem, że Izba może rozstrzygać o składzie własnych władz.':'Po naszym bojkocie wspólne wystąpienie pozwoliłoby Braunowi ogłosić, że opozycja uznała władze Izby.'
 ],[
  opt('wspolnyGlosIzby','Przyjmijmy skargę w imieniu delegatów i oddajmy im czwartkowe wystąpienie.','PS+ l+'),
  opt('wlasnyGlosIzby','Odmówmy uznania Izby. W radiu przedstawimy stanowisko Senatu.','PS- l-'),
  opt('prosMniejszosc','Zwróćmy się do PSL o indywidualne wysłuchanie delegatów. Unikniemy uznania Izby.','PSL+ l-',f=>good(f,'PSL')&&f.prosProwadzenie)
 ],f=>f.A);
 decision('lipiecB','12.07','Skarga na Koalicję Obywatelską',f=>[
  'Pierwsza skarga na zastosowanie regulaminu Bosaka dotyczy nas. Zarząd naszego klubu odmówił czasu rodzicom, którzy protestują przeciw zamknięciu szkoły przez prezydenta miasta z KO.',
  f.kolegium?'Po umowie z Mentzenem rodzice mogą wystąpić bez zgody klubu. Bosak chce, żebyśmy sami uchylili odmowę i tym samym uznali prawo klubów do rozpatrywania każdej następnej sprawy.':
  f.goscie?'Oddaliśmy organizacjom nasz czas, ale zachowaliśmy wpływ na listę zgłoszeń. Bosak wyznaczył nam termin na odpowiedź.':'Jako członek kolegium możemy zablokować skargę. Bosak obiecał, że uszanuje nasze weto.',
  '?Kto poparł rodziców?',
  f.unia?'Pod skargą podpisał się Grzegorz Braun. Jeżeli wystąpią rodzice, dopuścimy do głosu również poprzedniego premiera. Bosak będzie musiał bronić regulaminu przed członkiem własnego klubu.':'Mentzen zaoferował rodzicom czas Konfederacji. Jeżeli to on przedstawi skargę, spór o naszą szkołę podzieli klub premiera.'
 ],[
  opt('rodzice','Uchylmy odmowę. Oddajmy rodzicom czas naszego klubu i zachowajmy prawo do rozpoznawania następnych skarg.','s+ p-'),
  opt('apelacja','Przekażmy skargę niezależnej komisji. Poddamy jej kontroli również następne decyzje KO.','l- s+',f=>f.kolegium||f.rownosc||f.rotacja),
  opt('odmowaSzkoly','Utrzymajmy odmowę. Odpowiedzialność za ewentualne wystąpienie przejmie klub premiera.','s- l+ p+',f=>!f.kolegium)
 ],f=>f.B);
 decision('lipiecC','12.07','Kto poręczy za ostatnią gminę?',f=>[
  'Wolski proponuje spłatę zadłużenia całego powiatu. Jedna gmina nie chce wystawić kandydatów z listy prezydenta. Jeżeli pozostałe podpiszą umowę, ostatnia sama pokryje koszt utrzymania wspólnego szpitala.',
  f.gminy?'W grudniu poręczyliśmy ludowcom prawo każdej rady do odmowy. Dziś wójt przypomniał tę deklarację na antenie.':'Nie poręczyliśmy gminom prawa odmowy. Wójt zwrócił się o pomoc do tych miast, którym Wolski odroczył już spłatę.'
 ],[
  opt('powiat','Uzależnijmy podpisy naszych miast od objęcia pomocą całego powiatu. Zagrozimy już zawartym ugodom.','s+ PSL+'),
  opt('wyjatekGminy','Pozwólmy miastom podpisać odrębne umowy. Ostatnia gmina zostanie bez pomocy.','s- PSL--'),
  opt('prosRady','Poprośmy wójtów o wspólne poręczenie. Oddamy im kontrolę nad rozliczeniami szpitala.','s+ PSL+',f=>good(f,'PSL')&&f.nadzor&&(!f.sr||f.zgodaSR))
 ],f=>f.C);
});
afterEnter('centrum',(f,s)=>{
 f.obronaGlosu=!!(f.wspolnyGlosIzby||f.prosMniejszosc||f.apelacja||f.rodzice||f.powiat||f.prosRady);
 if(f.A)s.note.push(f.obronaGlosu?'Delegaci złożyli podpisane zeznania. PiS dołączy je do skarg na obsadę list.':'Bosak udostępnił delegatom swoją audycję. Skargi trafiły do narodowców.');
 if(f.B)s.note.push(f.apelacja?'Komisja przyjęła skargę rodziców. Od dziś również nasi działacze mogą ominąć kierownictwo klubu.':f.rodzice?'Rodzice wystąpili. Bosak powołuje się na naszą decyzję jako dowód, że kontrola klubów działa.':'Odmowę KO zarejestrowano jako pierwszą skargę na kolegium. Przeciwnicy Bosaka w jego klubie zażądali dostępu do dalszych odmów.');
 if(f.C)s.note.push(f.obronaGlosu?'Wolski ustąpił w sprawie szpitala. Wójtowie chcą rozszerzyć ugodę na pozostałe powiaty.':'Pałac objął gminę bezpośrednim nadzorem w zamian za spłatę długu. Część burmistrzów zamierza pójść za jej przykładem.');
});
beforeScene('slowo',()=>{
 decision('odmowaKlubu','10.08','Zawiadomienie z regionu',f=>[
  'W marcu zagwarantowaliśmy poszkodowanym możliwość odpowiedzi, niezależnie od tego, kto rządzi. '+(f.A?'Odmowę wystąpienia delegatów Izby':f.B?'Odmowę wystąpienia rodziców':'Pozostawienie gminy bez poręczenia')+' zaskarżyli teraz członkowie naszych własnych kół.',
  'Związkowcy z PiS zawiesili rozmowy o nowym premierze do czasu wyjaśnienia sprawy. Możemy oddać zainteresowanym własną audycję albo opłacić transmisję regionalną.'
 ],[
  opt('sprostowanie','Oddajmy regionalnym kołom termin zarządu. Zrezygnujemy z prezentacji programu.','PS+ s- l+'),
  opt('wspolneRadio','Sfinansujmy wspólne wystąpienie z autorami skargi. Obie strony przedstawią dokumenty.','PS+ l-'),
  opt('dyscyplina','Podtrzymajmy decyzję centrali. Posłowie związkowi wycofają się z rozmów z nami.','PS-- s++')
 ],f=>(f.rownosc||f.prosProwadzenie)&&!f.obronaGlosu);
});
replyAfter('sprostowanie','Autorzy skargi wystąpili zamiast władz klubu. Związkowcy wracają do rozmów.');
replyAfter('wspolneRadio','Obie strony ujawniły dokumenty. W grudniu centrum uzna ten sposób publikacji za gwarancję niezależnej anteny.');
replyAfter('dyscyplina','Trzynastu posłów pozostanie przy swoim klubie. Do zmiany rządu musimy szukać innych głosów.');
{
 const prawica=scene('prawica'),tekst=prawica.body;
 prawica.body=(f,s)=>{
  if(f.A&&f.dyscyplina)return (f.stopList?'Zjazdy odrzuciły nominacje Izby. ':f.wetoBos?'Bosak wywalczył dla delegatów prawo weta. ':'Zjazdy utrzymały nominacje Izby. ')+
   'Trzynastu posłów przypomniało nam sierpniową odmowę. O przyszłości okręgów będą rozmawiać wyłącznie w PiS.';
  return tekst(f,s);
 };
}
beforeScene('sieci',()=>{
 congress('stanowisko','12.09',f=>f.A?'Dwie listy w jednym okręgu':f.B?'Kto odpowiada za odmowę?':'Cena zgody powiatów',(f,s)=>{
  if(f.A)return [
   f.obronaGlosu?'Do skarg na listy dołączono zeznania delegatów, którym pomogliśmy w lipcu. Po raz pierwszy przedstawiciele Izby występują po stronie okręgów PiS.':'Nie udostępniliśmy w lipcu czasu delegatom Izby. Bosak reprezentuje ich teraz w rozmowach z okręgami PiS.',
   f.dyscyplina?'W sierpniu odmówiliśmy sprostowania. Posłowie związkowi wykluczyli wspólną deklarację z KO.':f.stopList?'Okręgi przedstawią własne listy. Związkowcy chcą gwarancji, że nasz klub nie zakwestionuje ich prawa do ponownych wyborów.':f.szansa13?'Trzynastu posłów chce wspólnie wystąpić o ponowne głosowanie, choć pierwszy zjazd utrzymał rekomendacje Izby.':'Tylko ponowna publiczna kontrola nominacji może jeszcze przekonać działaczy do zmiany stanowiska.'
  ];
  if(f.B)return [
   f.apelacja?'Niezależna komisja przywróciła rodzicom głos. Po tej decyzji także organizacje odrzucone przez klub premiera zwracają się do niej bezpośrednio.':f.rodzice?'Bosak powołał się na wystąpienie rodziców z naszego czasu. Odmówił utworzenia komisji odwoławczej.':'Premier musiał odpowiedzieć za odrzucenie skargi na nasz klub. Przeciwnicy Bosaka opublikowali odmowę telewizji.',
   f.braunGora?'Braun wykorzystał konflikt do przejęcia władz Unii. Rząd nadal prowadzi Bosak.':f.pozna?'Nowa Nadzieja zapowiada, że zagłosuje osobno nad następnym rządem.':f.dyscyplina?'Związkowcy z PiS odmówili wznowienia rozmów po naszym sierpniowym głosowaniu.':'Posłowie związkowi domagają się teraz takiej samej ochrony dla organizacji, którym głosu odmawia PiS.'
  ];
  return [f.obronaGlosu?'Powiat dostał pieniądze na szpital bez obowiązku podpisania wspólnej listy. Wójtowie przywołują tę ugodę w negocjacjach z Pałacem.':'Po przejęciu długu ostatniej gminy przez Pałac trzy kolejne rady oddały mu kontrolę nad obsadą list.',
   party(s,'trz')==='PdR'?'Trzynastu należy już do klubu prezydenta. Nie podpiszą naszego wniosku.':f.dyscyplina?'Po sierpniowej odmowie związkowcy wykluczyli współpracę z nami.':f.szansa13?'Posłowie PiS gotowi są podpisać się pod prawem gmin do odmowy.':'Związkowcy czekają na dowody nacisku Pałacu.'];
 },(f,s)=>{
  f.szansa13=party(s,'trz')==='PS'&&!f.dyscyplina&&!!(f.rownosc||f.prosProwadzenie)&&
    (f.A?f.obronaGlosu&&f.zjazdy:f.B?f.apelacja:f.obronaGlosu&&f.odrebne);
 });
});
beforeScene('zrodlo',()=>{
 decision('poprawka13','29.10','Podpisy pod cudzym wnioskiem',f=>[
  'W marcu dopuściliśmy do głosu także krytyków naszych rządów. '+(f.A?'Związkowcy chcą powtórzyć wybory w okręgach na tych samych zasadach.':f.B?'Związkowcy przyjęli zasadę niezależnego rozpatrywania skarg, którą zastosowaliśmy wobec własnych działaczy.':'Związkowcy poparli niezależność gmin na warunkach wywalczonych w lipcu.'),
  'Trzynastu posłów PiS chce ogłosić zasady zmiany rządu, zanim nasza kandydatka przedstawi swój program. Złożą podpisy, jeżeli te same zasady będą obowiązywać również w naszych okręgach.'
 ],[
  opt('prosTrzynastu','Poprośmy ich o publiczne zobowiązanie. Dajmy im pierwszeństwo w ogłoszeniu zasad zmiany rządu.','PS+ l+'),
  opt('naszTermin','Zachowajmy pierwszeństwo dla naszej kandydatki. Oprzemy się na dotychczasowych umowach.','PS- l-')
 ],f=>f.szansa13);
});
scene('zrodlo').when=(f,s)=>party(s,'trz')==='PS'&&!f.dyscyplina;
afterEnter('terminK',(f,s)=>{
 if(f.dyscyplina&&party(s,'trz')==='PS'){f.trzynastu=false;f.powod13='Po złamaniu marcowej umowy odmówiliśmy w sierpniu sprostowania. Trzynastu nie wróciło do rozmów.'}
 if(f.prosTrzynastu&&f.obietnica&&party(s,'trz')==='PS'){f.trzynastu=true;f.powod13='Związkowcy dotrzymują październikowej deklaracji.'}
});
beforeScene('druk',()=>{
 decision('odpowiedzOpozycji','01.12','Pierwszy czwartek po głosowaniu',f=>[
  'Marszałkini Senatu otrzymała od przedstawicieli partii rządzących prośbę o wystąpienie w pierwszej audycji po zmianie władzy. Chcą zapytać o podpisy pod naszym wnioskiem.',
  f.minuty?'Rok temu przyjęliśmy korzystny dla nas podział według liczby mandatów. Po naszej wygranej najwięcej czasu dostanie największy klub nowej opozycji.':'W grudniu oddaliśmy co drugi czwartek mniejszym klubom. Po zmianie rządu z naszej gwarancji będzie mógł skorzystać również klub, który właśnie odsuwamy od władzy.',
  f.A?'O głos wystąpił Grzegorz Braun.':f.B?'Bosak domaga się prawa do reprezentowania klubów, które zatwierdzały gości.':'Pałac chce wystąpić w imieniu gmin związanych z PdR.'
 ],[
  opt('pierwszyCzwartek','Oddajmy przeciwnikom pierwszy termin. Zasady przetrwają głosowanie, nawet jeśli przegramy.','l- p+'),
  opt('wydanieSpecjalne','Opłaćmy odrębną transmisję dla wszystkich zainteresowanych. Żaden klub nie wybierze pytań.','l- s-'),
  opt('prawoWiekszosci','Zastrzeżmy pierwsze wystąpienie dla zwycięzcy. Jeśli przegramy, zostaniemy bez gwarancji odpowiedzi.','l+ p-')
 ]);
});
afterEnter('koniec',(f,s)=>{
 const speaker=f.A?'Grzegorz Braun':f.B?'Krzysztof Bosak':'przedstawiciel PdR';
 f.czwartek=f.wydanieSpecjalne?'Z opłaconej przez nas transmisji skorzystają jako pierwsi autorzy skarg na oba gabinety.':f.pierwszyCzwartek?
 (f.win?'W pierwszy czwartek po zmianie władzy pytania nowej premierce zada '+speaker+'.':'Rząd utrzymał władzę. Zgodnie z porozumieniem pierwszy czas na odpowiedź przypada nam.'):
 f.win?'Pierwszą audycję poprowadzi nasz rząd. O dopuszczeniu pytań opozycji rozstrzygnie jego rzeczniczka.':'Zgodziliśmy się, że pierwsze wystąpienie należy do zwycięzcy. Nasz klub nie otrzymał czasu na odpowiedź.';
});

