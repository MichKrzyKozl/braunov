news('wotum','14.12','Sejm','242 głosy za rządem Brauna',[
 'Od rana nasi posłowie odczytywali z mównicy oświadczenia kandydatów PiS, którzy w kampanii wykluczali poparcie dla Grzegorza Brauna. Zabrakło nam czasu dla trzech ostatnich. Premier, za zgodą marszałka, odczytał je sam.',
 'Potem wymienił trzy miasta, w których w styczniu kończy się produkcja wagonów. Podał liczbę zatrudnionych w każdej z fabryk i poprosił ministra infrastruktury o odczytanie ostatniego załącznika do umowy koalicyjnej. Tysiąc wagonów. Całe zamówienie w kraju.',
 'Wszyscy, których nazwiska wymieniliśmy, głosowali za. Marszałek Bosak ogłosił wynik. Za udzieleniem Radzie Ministrów wotum zaufania 242 posłów, przeciw 218. Nikt się nie wstrzymał.'
],(f,s)=>vote(s,'14 XII · Wotum zaufania',{PiS:134,Konfederacja:56,'Konfederacja Korony Polskiej':52}));
 news('warunek','14.12','Klub parlamentarny PiS','Zaledwie pięćdziesięciu dwóch',[
  'W przerwie obrad Jarosław Kaczyński przedstawił swojemu klubowi podział ministerstw. PiS bierze finanse, infrastrukturę i większość pozostałych resortów. Konfederacja Korony Polskiej ma w Sejmie zaledwie 52 posłów. W razie sporu o zamówienia wystarczy zmienić premiera.',
  'Jeszcze tego wieczoru przedstawiciele PiS zwrócili się do nas z prośbą o poufną rozmowę. Chcieli wiedzieć, czy w takim wypadku poprzemy ich kandydata.',
  'Odpowiedzi nie udzieliliśmy. Z Bosakiem, ale bez Brauna, mają ledwie 190 głosów. Premier zna ten rachunek równie dobrze jak my.'
 ]);
 news('zaproszenie','15.12','Pałac Prezydencki','Trzeciego maja',[
  'Prezydent Karol Nawrocki zaprosił do Warszawy przedstawicieli gmin, związków zawodowych, stowarzyszeń i samorządów zawodowych. W rocznicę uchwalenia Konstytucji 3 maja zbiorą się na jeden dzień jako Kongres Narodu.',
  'Zaproponować zmianę konstytucji może również prezydent. Nawrocki chce sam przedstawić Sejmowi projekt i powołać się przy tym na uchwałę Kongresu. Zapewnił naszą marszałkinię Senatu, że do prac zaprosi wszystkie kluby.',
  'Braun przyjął zaproszenie. Do południa jego kancelaria rozesłała uczestnikom własny projekt. Zajrzeliśmy najpierw do rozdziału o parlamencie.'
 ]);
government('izba','15.12','Izba Wspólnot',[
 'W projekcie Grzegorza Brauna nie ma Senatu. Drugą izbę parlamentu mają wybierać gminy, cechy, związki zawodowe i stowarzyszenia. Każda organizacja sama wyznaczy swoich delegatów i będzie mogła ich odwołać przed końcem kadencji.',
 'Przed wyborami słyszeliśmy od Brauna, że w Polsce można zmienić posła raz na cztery lata, a przewodniczącego związku choćby w następny poniedziałek. Dziś premier wyłożył przed Sejmem, jak zamierza tę przewagę wykorzystać.',
 '?Kto będzie miał głos w Izbie?',
 'Dla kolejarzy przewidziano jedną delegację. O prawo jej wyłonienia wystąpiły już trzy związki. Jeżeli nie dojdą do porozumienia, minister Adam Rudzki wpisze do rejestru jeden z nich. Pozostałe będą mogły wnieść odwołanie. Rozpatrzy je Rudzki.',
 'Pierwszy skład Izby Wspólnot mają stanowić uczestnicy majowego Kongresu. Z chwilą zamknięcia obrad przez prezydenta ich pełnomocnictwa, według projektu premiera, dopiero nabiorą mocy.',
 '?Przecież do zmiany konstytucji brakuje mu głosów.',
 'Zwróciliśmy na to uwagę podczas debaty. Braun przyznał nam rację. Poprosił następnie ministrów o przedstawienie zasad, na jakich od maja będą przygotowywać ustawy.'
]);
 government('porzadek','16.12','Pierwszeństwo',[
  'Na posiedzeniu Rady Ministrów Grzegorz Braun zobowiązał się wycofać z porządku obrad każdy projekt, któremu sprzeciwi się prezydium Izby. Ministrowie z PiS zgodzili się pod warunkiem, że zasada obejmie wyłącznie projekty rządowe.',
  'Nasz senator z Bydgoszczy zapytał ministra infrastruktury, kiedy wobec tego Sejm zajmie się podziałem zamówienia na wagony. Minister odpowiedział, że zaraz po uzyskaniu opinii kolejarzy.',
  'Wczoraj o pracę dla fabryk dwudziestu trzech posłów PiS zabiegało u własnego ministra. Od maja będą musieli zabiegać o nią u przewodniczącego związku, którego podpis uzna Adam Rudzki.',
  'Senat zachowuje wszystkie uprawnienia. Jeżeli jednak rząd zatrzyma projekt u siebie, żadna ustawa do nas nie trafi.'
 ]);
 news('odpowiedzPalacu','16.12','Pałac Prezydencki','Drugie zaproszenie',[
  'Nawrocki odmówił przedłużenia mandatów delegatów. Każda gmina otrzyma z Pałacu wzór pełnomocnictwa ważnego wyłącznie 3 maja. Prezydent powierzył rozmowy z burmistrzami Janowi Wolskiemu, dotąd odpowiedzialnemu w jego kancelarii za kontakty z samorządami.',
  'Jeszcze przed wieczorem Braun przesłał gminom osobny formularz. Kto zechce uczestniczyć także w pracach Izby, wystawi temu samemu delegatowi drugie pełnomocnictwo.',
  'Na obu listach pierwsze wolne miejsce przypadło związkowi miast, któremu przewodniczy nasz prezydent miasta. Wczoraj zapewnialiśmy go, że może przyjąć zaproszenie bez obaw.'
 ]);
decision('miasta','17.12','Kto odpowie na zaproszenie?',
'Prezydenci miast z KO chcą pojechać na Kongres. Gdyby doszło do podziału zamówień, zamierzają zostać również na posiedzeniu Izby. Nasi senatorowie domagają się, żeby klub odmówił drugiego podpisu w imieniu wszystkich miast.'
,[opt('miasta','Pozwólmy radom miast określić granice rozmów. Przyjmujemy, że część z nich pojedzie.','s- PSL++ l+'),opt('centrala','Uzależnijmy udział naszych przedstawicieli od wspólnej zgody klubu.','s++ l- PL+')]);
decision('powiat','19.12','Po wyborach zostają biura','Część dotacji wydajemy na wynajem lokali w powiatach. Klub chce przeznaczyć te pieniądze na prawników do spraw odmów ministra. Polska 2050 traci po wyborach ostatnie punkty przyjmowania skarg.',
 [opt('biura','Zachowajmy biura. Odwołania przygotują miejscowi prawnicy na dyżurach społecznych.','PL+ s- l+'),opt('kancelaria','Zamknijmy lokale i zatrudnijmy wspólny zespół odwoławczy przy Senacie.','PL- s+ l-')]);
decision('lokale','20.12','Własny szyld Polski 2050','Polska 2050 prosi o wolne pokoje. Jej wolontariusze chcą samodzielnie przyjmować skargi także na decyzje naszych burmistrzów.',
 [opt('osobno','Oddajmy partnerom klucze i kontrolę nad skargami, również na nas.','PL++ l- s+'),opt('wspolnie','Prowadźmy wspólne dyżury. Oba kluby otrzymają kopie skarg.','PL+ s-')],f=>f.biura);
decision('gminy','21.12','Wójtowie chcą własnego głosu','PSL popiera prawo miast do samodzielnej decyzji. Wójtowie obawiają się, że zostaną związani wydatkami uchwalonymi w dużych miastach.',
 [opt('prosPSL','Poprośmy PSL o zwołanie wspólnej konferencji gmin.','PSL+'),opt('miejskie','Podpiszmy deklarację samych miast. Zachowamy swobodę negocjowania ich wydatków.','PSL- l-')],f=>f.miasta&&good(f,'PSL'));
decision('prawoGmin','22.12','Każda rada z osobna','Ludowcy zwołali konferencję. Chcą, żeby każda rada mogła odmówić udziału w finansowaniu programu. Bez takiego zapisu nie podpiszą deklaracji.',
 [opt('gminy','Przyjmijmy prawo odmowy. Dodatkowe koszty poniosą miasta, które pozostaną.','PSL+ s- l+'),opt('miejskie','Wycofajmy propozycję wspólnego finansowania i pozostańmy przy miastach.','PSL-- l-')],f=>f.prosPSL);
 decision('godzina','27.12','Godzina opozycji',[
 'Od stycznia po każdym czwartkowym wystąpieniu premiera radio ma nadawać godzinę pytań opozycji. Odpowiedzi ministrów trafią do protokołu komisji sejmowej.',
 'Marszałek Bosak proponuje podział czasu według liczby posłów. Z naszych 145 mandatów wynika czterdzieści minut. Następne dwadzieścia przypadnie łącznie czterem pozostałym klubom.',
 'Polska 2050 ma dość czasu na odczytanie jednego pytania. Prosi nas, żeby przepytujący mogli wracać do spraw, na które rząd nie odpowiedział. Na każde takie wystąpienie trzeba będzie oddać część naszego czasu.'
 ],[
  opt('rotacja','Oddajmy mniejszym klubom co drugi czwartek. Pozwólmy im ponawiać pytania aż do skutku.','PL+ PSL+ R+ l-'),
  opt('minuty','Przyjmijmy podział Bosaka. W czterdzieści minut możemy przedstawić własny program.','PL- PSL- l+ PS+')
 ]);
replyAfter('rotacja','Polska 2050 przyjmuje dyżur w pierwszy czwartek po przerwie. Zbierze pytania, które ministrowie pozostawili bez odpowiedzi.');
replyAfter('minuty','Bosak ogłosił, że oba największe kluby uznają liczbę mandatów za podstawę podziału anteny. Mniejsze kluby będą zabiegać o czas u nas.');
meeting('29.12');
