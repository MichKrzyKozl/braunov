// Zima. Wspólna reguła dla komisji, których wynik może zaszkodzić KO.
government('terminy','03.01','Sześć dni na zgłoszenie załogi',[
 'Braun dał dyrekcjom sześć dni na potwierdzenie, kto będzie rokował o zaliczkach na krajowe zamówienia. Wykaz trafi także do ministra Rudzkiego. Z niego minister wybierze organizacje, które dostaną miejsca na majowym Kongresie.',
 '?Kogo zabrakło w wykazie?',
 'W Gdańsku dyrekcja przesłała listę pracowników z pierwszej zmiany. Nocna zmiana pracuje w tych samych halach, lecz formalnie zatrudnia ją firma zewnętrzna. Jeżeli przyjmiemy taki podział tutaj, zastosują go przy wyborach w całym przemyśle.'
]);
episode('kontrolerzy','06.01','Przed zamknięciem spisów','Mamy dwa dni na ustalenie, czy błąd powtórzył się poza Gdańskiem. Powiatowe biura przyjmą zgłoszenia każdej firmy. Centrale związkowe znają tylko swoich członków, ale od razu zapewnią im ochronę.',[
 ['zwiazkowe','Złóżmy odwołanie w imieniu członków związków. Wyłączymy niezrzeszonych.','PS+ p+'],
 ['dyzury','Otwórzmy nocne dyżury dla wszystkich zatrudnionych. Weryfikacja zajmie tydzień.','R+ p-'],
 offer('prosSiec','Powierzmy sprawę Polsce 2050. Biura dostaną wyłączne prawo do kontaktu ze świadkami.','PL+ l+',requireAll([f=>f.biura,'W powiatach brakuje wspólnych biur.'],[f=>good(f,'PL'),'Polska 2050 potrzebuje dobrych stosunków z nami.']))
]);
amend('kolej',(f,s,b)=>[...(Array.isArray(b)?b:[b]),f.dyzury?'Nasi prawnicy zebrali też podpisy niezrzeszonych. Na ich weryfikację musielibyśmy czekać do przyszłego tygodnia.':f.prosSiec?'Polska 2050 potwierdziła pominięcia w czterech powiatach. Nie poda nazwisk bez zgody pracowników.':'W odwołaniu są tylko nazwiska członków związków. Niezrzeszeni zwrócili się o pomoc do Razem.']);
congress('sale','27.01','Klucze do sal parafialnych',f=>[
 'Dyrekcje zamknęły zakładowe świetlice dla grup pominiętych w spisach. Kilku proboszczów udostępniło im sale po katechezie. Na zebraniu w Gdańsku robotnicy przytoczyli słowa Jana Pawła II z homilii na Zaspie w 1987 roku.',
 '„Solidarność” – to znaczy: jeden i drugi, a skoro brzemię, to brzemię niesione razem, we wspólnocie.',
 f.parafie?'Nauczyciele proszą, żebyśmy bronili ich wyborów tak samo, jak bronimy prawa robotników do zebrań.':'Nauczyciele przyjęli naszą zasadę wspólnych wyborów. Teraz kuria upomina się o udział tych, których skreślił minister.'
]);
scene('przemysl').title=f=>f.postoj?'Czarny poniedziałek':'Pierwsze zaliczki';
amend('przemysl',(f,s,b)=>[b[0],'?Co z umową, która dała Braunowi większość?',b[1],f.postoj?'W listopadzie posłom PiS wystarczyła obietnica zamówień. Dziś po raz pierwszy od zaprzysiężenia ich okręgi domagają się głosowania przeciw rządowi.':'Do wieczora wszystkie dwadzieścia trzy okręgi PiS wycofały żądanie debaty nad umową. Premier zapowiedział rozszerzenie poręczeń w lipcu.']);
episode('hutnicy','15.02','Ostatnia zmiana w hucie',f=>f.dyzury?'Mamy podpisy nocnej zmiany. Hutnicy chcą wspólnie z nami wystąpić o wyrównanie utraconych dniówek.':'Odszkodowania mają otrzymać pracownicy etatowi. Zatrudnieni przez podwykonawców zablokowali wyjazd pierwszego transportu stali. Zarząd związku prosi nas o pośrednictwo.',[
 ['etatHuta','Uznajmy pierwszeństwo etatowych. Związek przerwie blokadę.','PS+ R- p+'],
 ['postojowe','Utrzymajmy blokadę do objęcia wszystkich wyrównaniem. Stracimy poparcie dostawców.','R+ l+ p-'],
 offer('prosHuta','Poprośmy Razem o wspólny pozew. Przejmą rokowania w imieniu obu zmian.','R+ PS-',requireAll([f=>f.dyzury||f.zalogi,'Nie uzyskaliśmy pełnomocnictw drugiej zmiany.'],[f=>good(f,'R'),'Razem nie powierzy nam pozwu bez dobrych relacji.']))
],f=>f.postoj);
episode('zastaw','15.02','Kto pokryje straty miast?','Samorządy poręczyły pierwsze zaliczki. Gdy minister zakwestionuje choć jedną umowę, burmistrz będzie musiał wstrzymać miejscowe inwestycje.',[
 ['rezerwaGmin','Zabezpieczmy rezerwę kosztem nowych inwestycji.','s+ PSL+'],
 ['odmowaGmin','Nie zamrażajmy wydatków. Zaryzykujmy odmowę banków w lipcu.','s- l+'],
 ['bilans','Zlećmy sprawdzenie każdej zaliczki przed podpisaniem kolejnych poręczeń.','l- PSL+']
],f=>!f.postoj);
amend('mor',(f,s,b)=>[...b,f.prosHuta||f.postojowe?'Po interwencji na rzecz drugiej zmiany Razem zaprasza do rady zakładów także firmy zewnętrzne.':f.etatHuta?'Po przerwaniu blokady część hutników wystąpiła ze związku. Poparli samodzielny komitet podwykonawców.':f.bilans?'Kontrola ujawniła takie same warunki w pięciu województwach. Kopie umów trafią do komisji finansów.':f.rezerwaGmin?'Wójtowie zapewnili pokrycie pierwszej raty.':'Banki nie uznały dotychczasowych poręczeń za wystarczające na drugą ratę.']);
government('umowaUE','12.03','Podpis ministra finansów',[
 'Minister finansów uzyskał europejskie współfinansowanie modernizacji zakładów. Każda firma ma mieć dostęp do konkursu i prawo do poznania przyczyny odmowy. PiS ogłosiło, że zaoszczędzone pieniądze pójdą na krajowe zamówienia.',
 '?Kto zatwierdzi listę inwestycji?',
 'Braun zastrzegł dla Izby Wspólnot prawo oceny wniosków jeszcze przed konkursem. Według premiera Polska sama wybierze, z czym wystąpi o pieniądze. Minister przyjął na siebie odpowiedzialność za wszystkie odmowy.'
]);
episode('zalacznik','15.03','Europejska gwarancja','Dostawcy chcą zastrzec w umowie obowiązek publikacji odmów. PiS zgodzi się pod warunkiem, że nikt nie zablokuje rozpoczętych inwestycji.',[
 ['ochronaUmow','Wyłączmy podpisane umowy z kontroli. PiS poprze jawność następnych konkursów.','PS+ l+'],
 ['jawneUE','Domagajmy się jawności także wstecz. Zaryzykujemy wstrzymanie wypłat.','l- PS-'],
 offer('prosKsiega','Poprośmy o kontrolę na podstawie naszych własnych ksiąg. Także nasze miasta będą musiały ujawnić umowy.','s+ l-',(f,s)=>guaranteed(s,'l')||f.bilans?'':'Potrzeba otwartych ksiąg liberałów lub lutowej kontroli zaliczek.')
]);
government('szkolny','23.03','Minister wyznacza delegatów',f=>f.wyjatek?'Rudzki uznaje odrębne przedstawicielstwo szkół. W dwóch diecezjach wyznaczył jednak delegatów spośród dyrektorów, choć nauczyciele wybrali związkowców.':'Rudzki odrzucił protokoły szkół wyznaniowych. Do wspólnej delegacji nauczycieli wyznaczył dwóch dyrektorów. Związkowcy z Gdańska rozpoznali wśród odrzuconych kandydatów gospodarzy styczniowych zebrań.');
episode('jasna','25.03','Spór o mandaty na Jasnej Górze',f=>[
 'Biskupi z diecezji, w których odbyły się wybory, odmówili przyjęcia nominacji ministra. Pozostali chcą wysłać dyrektorów na Kongres. Boją się, że nieobecność szkół odda decyzje o programie większości państwowych nauczycieli.',
 '?Stanowisko związków katolickich',
 f.parafie?'W styczniu poparliśmy odrębne wybory. Siedmiu posłów związanych z katolickimi związkami chce od nas potwierdzenia, że mandat nauczycieli będzie ważny również wtedy, gdy ich uchwała przegra głosowanie.':'Siedmiu katolickich związkowców pamięta, że chcieliśmy wspólnych wyborów. Zgodzą się na nie, jeśli dyrektor nie zastąpi żadnego wybranego nauczyciela.'
],[
 ['dyrektorzy','Uznajmy zastępców do maja. Szkoły zachowają miejsce kosztem wybranych delegatów.','k++ p-'],
 ['bezNominacji','Odrzućmy nominacje. Do czasu nowych wyborów szkoły stracą głos.','k- PS-'],
 offer('apelKurii','Sfinansujmy przyjazd wybranych nauczycieli. Związkowcy przedłożą ich mandaty wbrew ministrowi.','k- p+', (f,s)=>f.parafie||guaranteed(s,'k')?'':'Potrzebujemy poparcia parafii albo poręczenia konserwatystów.')
]);
congress('podpisKurii','30.03','Siedmiu podpisuje protest',f=>'Posłowie z katolickich związków dołączyli protokoły wyborów do wniosku o przywrócenie nauczycieli. '+(f.apelKurii?'W zamian za przyjazd nauczycieli podjęli się obrony mandatu Teresy Wójcik na kolei. W sierpniu będą potrzebowali naszego głosu.':'Zanim wrócą do rozmów, chcą od nas pisemnej gwarancji dla delegatki kolejarzy.'),null,f=>!f.dyrektorzy);
episode('pierwszeOdmowy','18.04','Pierwsze odmowy','Komisja odrzuciła wnioski dwóch spółdzielni za brak rekomendacji. W uzasadnieniach znalazł się tylko numer uchwały. Minister nie chce opóźniać konkursu.',[
 ['krajowyTryb','Zostawmy odwołanie ministrowi, żeby zdążyć przed wypłatą.','PS+ l+'],
 ['tlumacze','Pomóżmy obu firmom wnieść skargę do instytucji europejskich. Opóźni to ocenę programu.','PS- l-'],
 offer('prosKontrola','Poprośmy ludowców o włączenie sprawy do kontroli samorządów. Ujawnimy także własne nominacje.','s+ PSL+',requireAll([f=>good(f,'PSL'),'Brakuje dobrych relacji z PSL.'],[f=>f.gminy||f.prosKsiega,'Rady nie dostały gwarancji wglądu w umowy.']))
],f=>!f.ochronaUmow);
amend('kongres',(f,s,b)=>[b[0],(f.cech?'Trzy cechy poszły za Siedlcami. Narodowcy mają 27 delegatów, o dziewięciu więcej, niż przewidywał Mentzen.':'Po powtórce w Siedlcach trzy cechy pozostały przy Mentzenie. Bosak wprowadził tylko 18 delegatów.'),...b.slice(1)]);
episode('odpis','07.05','Nazwiska w protokole','Po ustępstwie Brauna wobec związków znamy już wynik głosowania każdego delegata. Działacze PiS chcą kopii, żeby móc sprawdzić, kto poparł odcięcie ich gmin od dotacji.',[
 ['kopiaIzby','Prześlijmy uwierzytelnione odpisy okręgom. Oddamy im pierwszeństwo w złożeniu skargi.','PS+ s-'],
 ['senackiDepozyt','Przekażmy oryginał Senatowi. Ogłosimy ustalenia we własnym imieniu.','PS- l-'],
 ['zwiazkowyDepozyt','Powierzmy odpisy związkom. Opublikują tylko głosy delegatów pracowniczych.','p- l+']
],(f,s)=>published(s));
episode('tajne','07.05','Osiem głosów wystarczyło','Braun i Bosak przeforsowali uchwałę bez pomocy związków. Nie zgodzili się na jawność. Senat może nadal przesłuchać obecnych na sali.',[
 ['jawniSwiadkowie','Wezwijmy świadków na otwarte posiedzenie. Ryzykują utratę mandatów.','PS- l-'],
 ['ukryci','Zastrzeżmy nazwiska. PiS nie użyje tych zeznań na zjazdach.','PS+ l+']
],(f,s)=>!published(s));
congress('noc','26.06','Noc długich negocjacji',f=>[
 '21.10　PiS przyniosło do rozmów 125 podpisów. Bosak doliczył 26 narodowców. Mentzen obiecał 30 w zamian za zniesienie obowiązkowych składek. Daje to 181 głosów.',
 '?Dziewięciu Morawieckiego',
 f.rp&&!f.przemysl?'Rozwój Plus odrzucił porozumienie. Nie zapewniliśmy ciągłości zamówień. Nawet przy poparciu PSL i wszystkich 21 posłów, o których zabiegają pretendenci, uzbierają najwyżej 222 głosy.':'Po doliczeniu dziewięciu podpisów prawica ma 190 głosów. Do większości nadal brakuje jej 41.',
 '?Północ. Dwie oferty dla PSL',
 canBos(f)?(f.cech?'Po zwycięstwie w Siedlcach Bosak mógł pokazać delegatom własne zaplecze. ':'Bosak przypomniał delegatom, kto bronił ich prawa głosu. ')+'Po lekturze dokumentów Senatu 14 posłów Izby i siedmiu związkowców zgodziło się poprzeć jego kandydaturę.':'Bosak opuścił spotkanie bez pełnej listy. '+(!f.aktaBos?'Senat nie wydał mu akt.':!f.minister&&!f.protokoly?'Po obronie Rudzkiego zabrakło imiennych dowodów.':'Po powtórce wyborów stracił poparcie cechów. Nie zyskał go też wiosną w Sejmie.'),
 canPal(f)?'Wolski ma czternaście podpisów '+(f.otwarta?'dawnej Polski 2050 w nowym klubie Polski Otwartej':'Polski 2050')+'. Siedmiu związkowców zastrzegło, że poprze Wolskiego, jeśli ludowcy wybiorą ugody Pałacu.':'Nawrocki nie przekonał obu grup do kandydatury Wolskiego. '+(!f.palac?'Gminy prowadziły rozmowy w Senacie.':'Nie zagwarantowaliśmy Pałacowi czasu na antenie.'),
 '?O drugiej wracają wójtowie',
 f.lokalne?'Wójtowie zażądali zachowania lokalnych poręczeń. PSL może podpisać umowę tylko z Bosakiem.':f.kraj?'Związaliśmy miasta gwarancją państwa. PSL może teraz poprzeć tylko Wolskiego.':f.gminy&&rel(f,'PSL')>=4&&!f.zgodaB&&!f.zgodaC?'Wójtowie powołali się na wspólną deklarację z KO. Bez naszej zgody nie pozwolą zarządowi poprzeć żadnej umowy.':'Wójtowie upoważnili zarząd PSL do wyboru jednej umowy. Pod obiema widnieje tych samych dwadzieścia nazwisk.'
]);
amend('sukcesja',(f,s,b)=>f.A?[b[0],b[1],'Braun wykorzystał przerwę. Zatwierdził lipcowy harmonogram zamówień i powierzył delegatom Izby opiniowanie wniosków z okręgów PiS. Po raz pierwszy okręgi będą musiały zabiegać o jego zgodę.',b[2]]:b);
