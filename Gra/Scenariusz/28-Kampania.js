// IX. Komunikaty rozwijają początek roku. Nie pobierają składek ani nie liczą się jako wybór.
scene('wotum').body=[
 'Od rana nasi posłowie odczytywali z mównicy oświadczenia kandydatów PiS, którzy w kampanii wykluczali poparcie dla Grzegorza Brauna. Zabrakło nam czasu dla trzech ostatnich. Premier, za zgodą marszałka, odczytał je sam.',
 'Potem wymienił trzy miasta, w których w styczniu kończy się produkcja wagonów. Podał liczbę zatrudnionych w każdej z fabryk i poprosił ministra infrastruktury o odczytanie ostatniego załącznika do umowy koalicyjnej. Tysiąc wagonów. Całe zamówienie w kraju.',
 'Wszyscy, których nazwiska wymieniliśmy, głosowali za. Marszałek Bosak ogłosił wynik. Za udzieleniem Radzie Ministrów wotum zaufania 242 posłów, przeciw 218. Nikt się nie wstrzymał.'
];
beforeScene('izba',()=>{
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
});
scene('izba').title='Izba Wspólnot';
scene('izba').body=[
 'W projekcie Grzegorza Brauna nie ma Senatu. Drugą izbę parlamentu mają wybierać gminy, cechy, związki zawodowe i stowarzyszenia. Każda organizacja sama wyznaczy swoich delegatów i będzie mogła ich odwołać przed końcem kadencji.',
 'Przed wyborami słyszeliśmy od Brauna, że w Polsce można zmienić posła raz na cztery lata, a przewodniczącego związku choćby w następny poniedziałek. Dziś premier wyłożył przed Sejmem, jak zamierza tę przewagę wykorzystać.',
 '?Kto będzie miał głos w Izbie?',
 'Dla kolejarzy przewidziano jedną delegację. O prawo jej wyłonienia wystąpiły już trzy związki. Jeżeli nie dojdą do porozumienia, minister Adam Rudzki wpisze do rejestru jeden z nich. Pozostałe będą mogły wnieść odwołanie. Rozpatrzy je Rudzki.',
 'Pierwszy skład Izby Wspólnot mają stanowić uczestnicy majowego Kongresu. Z chwilą zamknięcia obrad przez prezydenta ich pełnomocnictwa, według projektu premiera, dopiero nabiorą mocy.',
 '?Przecież do zmiany konstytucji brakuje mu głosów.',
 'Zwróciliśmy na to uwagę podczas debaty. Braun przyznał nam rację. Poprosił następnie ministrów o przedstawienie zasad, na jakich od maja będą przygotowywać ustawy.'
];
beforeScene('miasta',()=>{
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
});
scene('miasta').body='Prezydenci miast z KO chcą pojechać na Kongres. Gdyby doszło do podziału zamówień, zamierzają zostać również na posiedzeniu Izby. Nasi senatorowie domagają się, żeby klub odmówił drugiego podpisu w imieniu wszystkich miast.';
beforeScene('kolej',()=>{
 government('kolejarze','05.01','Jeden podpis',f=>[
  'Grzegorz Braun przyjął w kancelarii premiera przedstawicieli trzech kolejarskich związków. Porozumieli się w sprawie zaległych wynagrodzeń. Kiedy przyszło do podpisów, premier odesłał ich do Gdańska.',
  'W opinii rządu człowiek, który w maju ma decydować o zamówieniach dla całej kolei, musi już teraz umieć zawrzeć w jej imieniu ugodę. Rudzki zarejestruje tego, kto wygra wybory wśród załóg. Dopiero jego podpis uruchomi pierwszą wypłatę.',
  f.miasta?'Nasze miasta miały wybrać swoich delegatów dopiero w kwietniu. Po spotkaniu z premierem kolejarze proszą, żeby przyspieszyły wybory i przysłały do Gdańska obserwatorów.':'Wstrzymaliśmy się z wydaniem pełnomocnictw miastom. Kolejarze obawiają się teraz, że bojkot wyborów przez którykolwiek związek posłuży za powód do odroczenia wypłat.'
 ]);
});
scene('kolej').body[0]='Głosowanie w Gdańsku zakończono. Minister uznał wynik. Zwycięzca zdążył już podpisać ugodę o wypłacie zaległych pensji.';
beforeScene('kontrola',()=>{
 news('majPalac','04.05','Pałac Prezydencki','Zamknięcie obrad',f=>[
  'Nawrocki ogłosił imienny wykaz delegatów, których mandat wygasł wczoraj o osiemnastej. Nazwiska kilkunastu z nich widnieją pod pierwszą uchwałą Izby. W czasie głosowania obecni byli już tylko ich zastępcy.',
  f.palac?'W lutym przekazaliśmy Wolskiemu skargi miast. Prezydent zgodził się udostępnić Senatowi oryginały pełnomocnictw. W zamian chce, by Wolski uczestniczył w przesłuchaniach burmistrzów.':'W lutym pozostawiliśmy skargi miast w Senacie. Wolski zwrócił się do burmistrzów z pominięciem naszego klubu. Ci, którzy chcą odroczenia spłat, mają przesłać mu kopie pełnomocnictw.',
  'Braun odmówił unieważnienia uchwały. Minister podtrzymał wszystkie zastępstwa.'
 ]);
});
afterEnter('td',f=>{f.bylaTD=!!f.td});
for(const [id,label] of Object.entries({
 wotum:'Jak przyjęto wynik w PiS?',warunek:'Prezydent zwołuje Kongres Narodu →',zaproszenie:'Co proponuje Braun?',
 izba:'Poznajmy uchwałę rządu →',porzadek:'Jak odpowie Nawrocki?',odpowiedzPalacu:'Rozpatrzmy prośbę miast →',
 kolejarze:'Wyniki wyborów w Gdańsku →',kongres:'Stanowisko prezydenta →',majPalac:'Sprawdźmy pełnomocnictwa →'
}))scene(id).next=label;
