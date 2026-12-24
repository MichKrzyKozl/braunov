const openMarch=f=>f.wspolnyGlos||f.wspolneRadio||f.mikrofon||f.prosEmisja||f.apelacja;
episode('trasa','07.11','Jedna trasa, dwa zgłoszenia',f=>[
 'Wspólny pochód zgłosili związkowcy z Gdańska i stowarzyszenia, które w maju nie uznały Izby. Dołączyli rodzice uczniów i narodowcy z Siedlec. Organizatorzy chcą zgody na odczytanie wszystkich odmów również z czasów naszych rządów.',
 openMarch(f)?'Mamy antenę, na której nie trzeba pytać władz klubów o zgodę. Gospodarze żądają ostatniego słowa.':'Na oficjalnej trybunie przemówią wyłącznie goście klubów. Pozostali zapowiedzieli własny marsz.'
],[
 ['trybuna','Przyjmijmy miejsca na oficjalnej trybunie. Nie zagwarantujemy głosu pominiętym.','p+ PS-'],
 ['marszWlasny','Zapewnijmy stowarzyszeniom własne nagłośnienie. Zrezygnujemy z wystąpienia KO.','p- l+'],
 offer('prosMarsz','Oddajmy prowadzenie organizatorom. Nasi krytycy przemówią po nas.','PS+ s+',f=>openMarch(f)?'':'Nie obroniliśmy niezależnego dostępu do anteny.')
]);
congress('marsz','11.11','Dwie Polski, jeden marsz',f=>[
 f.trybuna?'Podczas przemówienia naszej delegacji związkowcy zeszli z trybuny. Po drugiej stronie ulicy dołączyli do nich narodowcy niosący nazwiska delegatów skreślonych przez ministra.':'Przedstawiciele Gdańska odczytali listę odrzuconych kandydatów. Gdy doszli do decyzji naszego ministra, prowadzący poprosił, żeby wystąpili poszkodowani.',
 '?Kto przeszedł na drugą stronę?',
 f.td?'Oba kluby Trzeciej Drogi miały iść z nami. PSL poszło z wójtami, a Polska 2050 została przy stanowisku nadawczym.':f.zl?'Posłowie Razem przyłączyli się do załóg, choć kierownictwo wspólnej partii zostało z kandydatką.':f.sr?'Burmistrzowie wystąpili pod szyldem Samorządnej Rzeczypospolitej. Jeszcze rok temu witali uczestników w imieniu KO.':'Posłowie Nowej Lewicy opuścili delegację klubów. Wspólnie z nauczycielami szkół wyznaniowych upomnieli się o głos dla zwolnionych.',
 '?Ostatnie wystąpienie',
 f.A?'Głos zabrał przedstawiciel zakładu, którego delegata zatwierdził Braun. Domaga się takiej samej ochrony dla tych, którzy wygrali bez poparcia premiera.':f.B?'Rodzice z lipcowej skargi proszą o odczytanie odmowy podpisanej przez nasz klub. Bosak zgodził się odstąpić im swój czas.':'Na końcu odczytano warunki ugody z Radomia. Przedstawiciel Pałacu zażądał odczytania także kwoty długu umorzonego miastu.'
],(f,s)=>transfer(s,'ko',f.trybuna?'bos':'raz',5));
episode('odpowiedzA','11.11','Głos przeciw prezydium','Przedstawiciel zakładu chce ogłosić naszą odpowiedź na posiedzeniu Izby. Wejście na salę ułatwi dostęp do protokołów. Pozwoli też premierowi powołać się na udział opozycji.',[
 ['salaA','Wejdźmy na salę. Przyjmiemy obowiązek zachowania biura jako ceny porozumienia.','k- p+'],
 ['placA','Ogłośmy odpowiedź z ulicy. Zostawimy delegatom decyzję o jej odczytaniu.','p- k+'],
 offer('prosPlac','Przekażmy odpowiedź niezależnym związkom. Oddamy im własny czas.','p- PS+',f=>!f.trybuna||f.prosZaloga?'':'Po opuszczeniu trybuny związki nie chcą pośredniczyć bez wcześniejszego porozumienia.')
],isA);
episode('odpowiedzB','11.11','List rodziców','Rodzice zgadzają się odczytać obie decyzje o dostępie do głosu. Bosak chce, żeby podziękowali klubowi za zaproszenie.',[
 ['dziekujemyB','Uznajmy pośrednictwo premiera. Utracimy poparcie przeciwników klubowego weta.','s- l+'],
 ['samodzielnieB','Oddajmy rodzicom własną mównicę. Zrezygnujemy z odpowiedzi kandydatki KO.','s+ l-'],
 offer('prosCzytanie','Poprośmy rodziców o publiczne odczytanie obu odmów bez patronatu.','PS+ s+',f=>f.apelacja&&!f.trybuna?'':'Potrzeba niezależnego odwołania i miejsca poza trybuną klubów.')
],isB);
episode('odpowiedzC','11.11','Załącznik do ugody','Przy mikrofonie czeka przedstawiciel Pałacu. Wójtowie chcą, żebyśmy przed wystąpieniem Nawrockiego odczytali także koszty ugód zawartych przez nasze miasta.',[
 ['kwotyC','Pozwólmy odczytać tylko kwoty umorzeń. Pałac zachowa załączniki.','s- PSL-'],
 ['spisC','Odczytajmy własne zobowiązania. Nasi radni będą musieli wytłumaczyć podpisy.','s+ PSL+'],
 offer('prosOdczyt','Poprośmy rady o zestawienie obu umów. Oddamy im cały czas.','PSL+ l-',f=>f.ujawniamy&&(appealC(f)||f.prosPowiatC)?'':'Potrzebujemy kopii ugód od rad i zgody na publikację.')
],isC);
const platform=f=>!!(f.prosPlac||f.prosCzytanie||f.prosOdczyt||!f.trybuna&&(f.placA||f.samodzielnieB||f.spisC));
congress('poMarszu','13.11',f=>platform(f)?'Prawo do odpowiedzi':'Warunek gospodarzy',f=>platform(f)?'Organizacje zachowały własny mikrofon. Pokierują pierwszym spotkaniem po głosowaniu, nawet jeżeli przegramy. W grudniu zażądają od nas takiej samej gwarancji dla nowej opozycji.':'Przedstawiciele stowarzyszeń nie podpisali wspólnego wystąpienia. W grudniu będą negocjować dostęp do radia osobno. Na zorganizowanie drugiej transmisji zostało nam dziewiętnaście dni.');
episode('pieniadze','17.11','Pieniądze na drugi rok', (f,s)=>[
 f.rp?'Grupa Morawieckiego żąda pewności, że po stu dniach zamówienia nie staną po raz drugi.':'Zakłady domagają się umowy wykraczającej poza termin ponownego głosowania.',
 s.g<0?'Przy spadających dochodach samorządy nie uniosą kolejnych poręczeń. Pozostaje wieloletnia umowa państwowa lub nowa wycena.':'Ożywienie pozwala odłożyć część wypłat. Rady gmin żądają jednak ochrony przed ponowną zmianą premiera.'
],[
 ['wieloletnie','Zwiążmy zamówienia z pełną kadencją. Wariant stu dni straci gwarancje przemysłu.','l+ PS+'],
 ['przejsciowe','Zabezpieczmy tylko sto dni działania zakładów. Zrezygnujemy z poparcia Rozwoju Plus poza wspólnym klubem.','l- PS-'],
 ['kontrakt','Opłaćmy wycenę i wydzielmy umowę przemysłową. Pozostanie ważna przy obu mandatach.','l- s+']
]);
episode('mniejszoscA','23.11','Ostatnia oferta Izby','Czternastu działaczy Izby nie zgodzi się na jawne wystąpienie przeciw Braunowi. Oferują sto dni, jeśli zachowamy biuro i ograniczymy dostęp do podpisów.',[
 ['ofertaIzby','Przyjmijmy warunek. W grudniu musimy jeszcze zastrzec podpisy.','k- l+'],
 ['bezIzbyA','Odrzućmy poparcie działaczy. Otworzymy umowę dla pozostałych klubów.','k+ l-'],
 offer('prosBiuro','Poprośmy związki o poręczenie tajności. Ujawnimy jedynie umowę.','PS+ p-',f=>f.prosPrawnicy||f.zwiazkowyDepozyt?'':'Związki nie uzyskały dostępu do biura ani depozytu.')
],f=>f.A&&f.ustepstwo&&!f.senatA&&(f.slaby||f.rewizja&&f.protokoly));
episode('mniejszoscB','23.11','Trzydzieści głosów Mentzena','Nowa Nadzieja rozważa odejście od Bosaka na sto dni. Żąda dobrowolności składek i wypłat z góry. Warunkiem rozmów pozostaje rezygnacja z klubowego weta.',[
 ['rozmowyNN','Obiecajmy zrzeczenie się weta. Zrezygnujemy z wyłączności na dobór gości.','NN+ p+'],
 ['odmowaNN','Zrezygnujmy z trzydziestu głosów. Nie ograniczymy swobody klubów.','NN- p-'],
 offer('prosCechNN','Zaprośmy niezależne cechy do rozmów. Zamiast progu poparcia zagwarantują otwartą debatę.','NN+ l-',f=>f.prosCechyB||f.glosCechow?'':'Brakuje samodzielnego głosu cechów.')
],(f,s)=>f.B&&party(s,'men')==='NN'&&f.wolnosc&&!f.wetoKO&&!f.dziekujemyB);
episode('mniejszoscC','23.11','Rozmowy bez prezydenta','Zarząd PSL przypomina, że umowa wyborcza z Pałacem nie obejmuje głosowań sejmowych. Wójtowie nie pozwolą jednak oddać głosów bez zachowania ugód lub wypłaty z góry.',[
 ['utrzymajC','Uszanujmy ugody. Przy pełnym mandacie wójtowie uznają gwarancję miast.','PSL+ l+'],
 ['bezUmowyC','Poprzestańmy na wcześniejszych warunkach. Bez wypłaty możemy stracić dwadzieścia głosów.','s- PSL-'],
 offer('prosGminyC','Poprośmy wójtów o oddzielne poręczenie. Zgadzamy się na opublikowanie wszystkich kwot.','s+ PSL+',f=>good(f,'PSL')&&f.spisC?'':'Wójtowie potrzebują dobrych relacji i pełnego wykazu odczytanego przez KO.')
],f=>f.C&&f.pslP);
government('ostatniaA','07.12','Sześć dni do pierwszego weta',f=>[
 'Braun przedłożył delegatom porządek posiedzenia rządu z 13 grudnia. Pierwszym projektem jest pomoc gminom, które nie wysłały przedstawicieli w maju.',
 '?Co zadecyduje o losie projektu?',
 f.stopList?'Po utracie wpływu na listy PiS premier uzależnia wniesienie projektu od imiennej deklaracji każdego ministra.':'Okręgi, które przyjęły kandydatów Izby, wystąpiły o pierwszeństwo dla własnych gmin.',
 'Jeżeli przegramy, premier przyjmie tę zasadę dla każdego rządowego projektu. Senat będzie mógł rozpatrywać tylko ustawy, które dotarły do Sejmu.'
],null,isA);
government('ostatniaB','07.12','Ostatnie zaproszenie',f=>[
 'Bosak opublikował listę gości na pierwsze posiedzenie po 13 grudnia. Wśród zaproszonych są rodzice z lipcowej skargi. Przy ich nazwiskach widnieje nazwa klubu premiera.',
 '?Kto może cofnąć zgodę?',
 f.braunGora?'Braun, który znów kieruje Unią Narodową, zgłosił zamiast nich działaczy Izby. Bosak nie ma już w klubie większości, żeby wymusić zmianę listy.':'Klub premiera może odwołać wszystkich swoich gości nawet po rozpoczęciu posiedzenia.',
 'Jeżeli przegramy, każda organizacja będzie potrzebowała podobnego zaproszenia.'
],null,isB);
government('ostatniaC','07.12','List Nawrockiego', (f,s)=>[
 'Prezydent rozesłał do gmin warunki ostatniego odroczenia. Podpisy mają trafić do biura Jana Wolskiego przed posiedzeniem rządu 13 grudnia.',
 '?Kto gwarantuje umowę?',
 'Klub PdR ma '+seats(s).PdR+' mandatów. '+(f.pslP?'Ludowcy potwierdzili umowę wyborczą, ale głosują osobno.':'Wójtowie odmówili udziału we wspólnej kampanii Pałacu.'),
 'Po podpisaniu umowy z bankami każda gmina będzie potrzebowała zgody biura Nawrockiego. Do jej zmiany nie wystarczy późniejsze głosowanie w Sejmie.'
],null,isC);
congress('ostatniaNoc','12.12','Dwie listy podpisów',(f,s)=>{
 const a=forecast(s,true),b=forecast(s,false);
 function group(v,other){return v.votes.filter((g,i)=>g.yes&&!other.votes[i].yes).map(g=>groupName(g)+' ('+g.n+')').join(', ')||'Żadna grupa nie zastrzegła wyłącznie tego terminu.'}
 return ['Jutro Sejm zagłosuje nad wyborem Małgorzaty Kidawy-Błońskiej. Po raz pierwszy od zaprzysiężenia mamy przed sobą nazwiska wszystkich posłów gotowych odwołać premiera.',
 '?Kto podpisze tylko sto dni?',group(a,b),'Po doliczeniu posłów, którzy godzą się na oba terminy, mamy '+a.total+' głosów.',
 '?Kto poprze tylko pełną kadencję?',group(b,a),'Za dłuższym mandatem mamy '+b.total+' głosów. Do zwycięstwa potrzeba 231.'];
});
episode('ochronaBiur','02.07','Kto zachowa powiatowe biura?',f=>f.zdrada?'Po ujawnieniu nazwisk wolontariusze zabrali akta z biur. Ostatnie czynne punkty przyjmują jeszcze odwołania.':'Zarząd Polski 2050 nie chce wracać do wspólnej listy z ludowcami za cenę utraty niezależności biur. Potrzebuje dostępu do anteny przed lipcowym zjazdem.',[
 ['odpisyPL','Udostępnijmy księgi naszych dyżurów. Potwierdzimy własne zobowiązania.','s+ l-'],
 ['bezAktPL','Zostawmy rozliczenie ludowcom. Zyskają wpływ na przyszłość biur.','PSL+ PL-'],
 offer('prosDyzur','Poprośmy Polskę 2050 o prowadzenie wspólnej anteny. Działacze utrzymają własną sieć.','PL+ s+',f=>!f.zdrada&&(f.prosSiec||f.prosNagranie||good(f,'PL'))?'':'Potrzeba zaufania biur lub wcześniejszej współpracy i ochrony świadków.')
],f=>!f.otwarta);
episode('katolicy','02.09','Kto poręczy mandat?',f=>f.apelKurii?'W Częstochowie obiecaliśmy ochronę wybranych nauczycieli. Związkowcy chcą rozszerzyć umowę na wybory w każdej parafii.':'Po proteście na Jasnej Górze katoliccy związkowcy obawiają się, że nowe kierownictwo związku odwoła Teresę Wójcik. Pytają o nasze poręczenie.',[
 ['ochronaParafii','Utrzymajmy dotychczasowe gwarancje dla szkół i załóg.','k- p+'],
 ['zerwanyMost','Wycofajmy się. Utracimy szansę na siedem głosów w grudniu.','k+ p-'],
 offer('prosBiskup','Zwróćmy się do biskupów, którzy odrzucili nominacje. Uznamy ich prawo do zwoływania zebrań.','k- l+',f=>f.bezNominacji||f.prosCh?'':'Potrzeba odmowy nominacji lub deklaracji ze związkami.')
],f=>!f.C&&!f.dyrektorzy&&(f.teresa||f.spork2Tak));
episode('hutnicza','18.11','Druga zmiana wraca do rozmów','Po lutowym zatrzymaniu zaliczek hutnicy domagają się umowy ważnej także po ponownym głosowaniu. Rozwój Plus dołączy swoje podpisy wyłącznie do zamówień z nadzorem pracowników.',[
 ['wycenaSam','Utrzymajmy listopadowe warunki. Nie obciążymy gmin nowymi wydatkami.','s- l-'],
 ['bezHut','Wyłączmy huty z porozumienia. Zrezygnujemy z dziewięciu głosów.','RP- s-'],
 offer('prosHuty','Poprośmy załogi o poręczenie obu terminów. Odłożymy wypłaty dla samorządów.','s+ RP+', (f,s)=>f.przemysl&&(f.prosHuta||f.postojowe||guaranteed(s,'p'))?'':'Potrzebna jest gwarancja zamówień i obrona hutników lub poręczenie progresywistów.')
],(f,s)=>party(s,'mor')==='RP'&&!f.kontrakt);
const stamp=e=>year(e.day)*10000+Number(e.day.slice(-2))*100+parseInt(e.day);
calendar.sort((a,b)=>stamp(a)-stamp(b));
