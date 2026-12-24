// Trzecie spory zależą od konkretnej umowy. Sam upływ czasu ich nie otwiera.
episode('listWojcik','23.08','Imienny mandat',f=>'Na Jasnej Górze odmówiliśmy uznania nominacji ministra. Teraz władze związku żądają, by wybraną delegatkę mogły odwołać bez zgody załogi. '+(f.zarzadZw?'Powołują się na naszą zgodę na podpis zarządu.':'Bez takiej klauzuli odmawiają podpisania porozumienia.'),[
 ['zmianaDelegata','Pozwólmy zarządowi zmienić delegatkę. Narażamy na zerwanie porozumienie z konserwatystami.','k++ PS+'],
 ['ochronaDelegata','Zastrzeżmy odwołanie dla załogi. Centrala odmówi wspólnego wystąpienia.','PS- k-'],
 offer('prosParafie','Poprośmy gospodarzy zebrań o nowe głosowanie. Oddamy im prowadzenie obrad.','k- p+',f=>f.apelKurii||f.parafie?'':'Nie współpracowaliśmy z gospodarzami wyborów.')
],(f,s)=>!f.dyrektorzy&&retained(s,'k')&&(promised(s,'k')||f.apelKurii));
dispute('k',3,'24.08','Pozwoliliśmy centrali odwołać delegatkę. Konserwatyści przypomnieli o obronie mandatów na Jasnej Górze.','Cofnijmy zgodę. Wrócimy do rozmów bez poparcia centrali.','Dotrzymajmy słowa zarządowi związku.','PS-',f=>f.zmianaDelegata,f=>f.zmianaDelegata);
episode('ksiegi','25.08','Kto miał dostęp do ksiąg?',f=>f.prosKsiega?'Na nasz wniosek kontrolerzy dostali księgi miast. Teraz chcą usunąć wykaz osób, które zatwierdziły umowy.':'Po porozumieniu z liberałami działacze mogą sprawdzić, kto poręczył za ich gminę. Zarząd chce utajnić wykaz do końca rozmów kredytowych.',[
 ['zamknijKs','Zawieśmy wgląd do grudnia. Złamiemy gwarancję daną liberałom.','s- l++'],
 ['otworzKs','Zachowajmy dostęp członków. Samorządy utracą możliwość poufnych negocjacji.','s+ l-'],
 offer('prosRewident','Zaprośmy rewidentów Polski 2050 do kontroli również naszej centrali.','PL+ l-',requireAll([f=>!f.upadek&&!f.otwarta&&!f.zdrada,'Nie ma niezależnej sieci zaufanych biur Polski 2050.'],[f=>good(f,'PL'),'Polska 2050 potrzebuje dobrych stosunków z KO.']))
],(f,s)=>retained(s,'l')&&(f.prosKsiega||promised(s,'l'))&&f.mediacja);
dispute('l',3,'26.08','Utajniliśmy księgi w trakcie rokowań. Liberałowie uzależniają dalszą współpracę od ponownego otwarcia czytelni.','Otwórzmy czytelnię. Gminy odłożą negocjacje.','Pozostawmy księgi w dyspozycji zarządu.','s+',f=>f.zamknijKs,f=>f.zamknijKs);
episode('swiadkowie','06.10','Zeznania przeciw naszym miastom','Przyjęliśmy przedstawicieli podwykonawców. Chcą teraz włączyć do protokołu zeznania o nadużyciach w spółkach należących do miast, w których rządzimy. Regionalni działacze grożą wycofaniem pełnomocnictw.',[
 ['wykreslenie','Wykreślmy sprawy samorządowe. Progresywiści uznają to za złamanie ugody.','p++ s-'],
 ['pelneAkta','Zostawmy wszystkie sprawy. Sami poddamy się przesłuchaniu.','p- s+'],
 offer('prosProtokol','Poprośmy prawników lewicy o poprowadzenie spraw poza klubem. Przyjmiemy ich ustalenia.','p- l+', (f,s)=>allyLeft(s)&&f.kontrolaMiast?'':'Potrzeba wcześniejszej kontroli miast i dobrych stosunków z klubem lewicy.')
],(f,s)=>retained(s,'p')&&f.am&&(promised(s,'p')||f.kontrolaMiast));
dispute('p',3,'07.10','Wbrew umowie pominęliśmy skargi na nasze miasta. Progresywiści domagają się ich odczytania przed prezentacją kandydatki.','Uzupełnijmy protokół przed posiedzeniem klubu.','Zachowajmy wyłączenie spraw miejskich.','s+',f=>f.wykreslenie,f=>f.wykreslenie);
episode('pelnyMandat','14.10','Prawybory w powiatach','Regiony dostały prawo wyboru własnych pełnomocników. Centrala odmawia uznania pierwszego wyniku, bo wygrał zwolennik osobnej umowy z ludowcami.',[
 ['wykluczenie','Wykluczmy pełnomocnika z rozmów. Złamiemy umowę z regionami.','s++ l-'],
 ['delegatGmin','Uznajmy wynik. PSL otrzyma odrębne prawo negocjacji.','s- PSL+ l+'],
 offer('prosWojt','Poprośmy wójtów o przyjęcie jednej umowy z odrębnymi podpisami.','s- PSL+',f=>good(f,'PSL')&&f.gminy?'':'Wójtowie wymagają dobrych relacji i grudniowej gwarancji dla gmin.')
],(f,s)=>retained(s,'s')&&f.regiony&&(f.przywroc||promised(s,'s')));
dispute('s',3,'15.10','Odsunęliśmy wybranego pełnomocnika. Regiony nie uznają decyzji zarządu po przyznaniu im prawa do własnych nominacji.','Przywróćmy pełnomocnika. Powiaty mogą zgłosić osobne warunki.','Pozostańmy przy wyłączeniu pełnomocnika.','l+',f=>f.wykluczenie,f=>f.wykluczenie);

// Reakcje po realnych rozłamach. Partnerzy nie wracają do KO.
episode('chadecja','27.08','Dwadzieścia miejsc','Chrześcijańska Demokracja organizuje pierwszy zjazd. Zaprasza nas do podpisania wspólnej gwarancji dla nauczycieli. Chce też zakazu odwoływania delegatów bez zgody wyborców.',[
 ['konkordat','Podpiszmy gwarancję także dla szkół niepublicznych. Chadecy rozważą krótki mandat.','CH++ p+'],
 ['bezCh','Ograniczmy gwarancję do izb pracowniczych. Chadecy będą szukać sojuszników po prawej.','CH- p-'],
 offer('prosCh','Powierzmy wspólną deklarację związkom. Zastosujemy ją również wobec naszych dyrektorów.','CH+++ s+',f=>f.apelKurii&&!f.zmianaDelegata?'':'Związki wymagają wspólnego wystąpienia na Jasnej Górze i obrony mandatu.')
],f=>f.chd);
episode('wolni','28.08','Księgi Wolnych Demokratów','Piętnastu dawnych posłów KO chce ujawnić finansowanie kampanii obu stron rozłamu. Władze partii mogą jeszcze zastrzec nazwiska poręczycieli.',[
 ['otwarteWD','Ujawnijmy oba wykazy. Zyskamy poparcie liberałów kosztem części darczyńców.','WD++ s+'],
 ['bezWD','Chrońmy nazwiska. Spróbujemy odzyskać liberałów w grudniu jawną umową.','WD- s-'],
 ['porownanie','Opłaćmy porównanie wykazów bez ujawniania danych. Raport będzie należał do ich klubu.','WD+']
],(f,s)=>party(s,'lib')==='WD');
episode('otwarta','28.08','Polska Otwarta odrzuca wspólną listę','Liberałowie, którzy od nas odeszli, mają w nowym klubie piętnaście głosów. Dawna Polska 2050 ma czternaście. Przewagą jednego głosu odrzucono powrót do Trzeciej Drogi. PSL upomina się o samodzielny czas w radiu.',[
 ['czasOtwartej','Uznajmy czas nowego klubu w całości. Ludowcy stracą wspólny dyżur.','POt++ PSL-'],
 ['podzialOtwarty','Podzielmy dyżur z ludowcami. Polska Otwarta zażąda jawnej umowy.','POt- PSL+'],
 ['porownanie','Sfinansujmy jawne rozliczenie obu klubów. Oddamy im decyzję o podziale.','POt+ PSL+']
],f=>f.otwarta);
episode('paktTD','28.08','Dwa zarządy Trzeciej Drogi','Ludowcy chcą przedłużyć gwarancje na całą kadencję. Polska 2050 boi się, że jej biura staną się wyłącznie pośrednikami w sprawach długów. Oba kluby zachowały prawo odmowy.',[
 ['kadencjaTD','Poręczmy ugody do końca kadencji. Przy krótkim mandacie oba kluby odmówią.','PSL++ PL-'],
 ['stoTD','Ograniczmy ugody do stu dni i oddajmy biurom kontrolę. Pełny mandat straci poparcie federacji.','PL++ PSL-'],
 offer('prosTD','Zostawmy decyzję radom. Każdy klub dostanie własną antenę.','s+',f=>good(f,'PSL')&&good(f,'PL')?'':'Oba kluby muszą ufać KO.')
],f=>f.td);
episode('bezKlubu','28.08','Czternaście osobnych pełnomocnictw','Po utracie klubu posłowie Polski 2050 wrócili po zgodę do powiatów. Brakuje wspólnej kancelarii, która mogłaby w ich imieniu złożyć skargę.',[
 ['regionalnyDruk','Pokryjmy druk i wysyłkę. Pełnomocnictwa zachowają ważność do grudnia.','s-'],
 ['indywidualne','Poczekajmy na ratyfikację w okręgach. Posłowie mogą się wycofać.','s+'],
 offer('prosPowiaty','Poprośmy PSL o przechowanie deklaracji. Ludowcy uzyskają wgląd do akt.','PSL+ l+',(f,s)=>f.sieciPSL&&guaranteed(s,'s')?'':'Po fiasku rozmów z PSL potrzebujemy sieci biur ludowców i osobistego poręczenia regionów.')
],f=>f.upadek);
episode('samPL','28.08','Ostatnie biura ruchu','Działacze Polski 2050 przegłosowali dalszą pracę pod własną nazwą. Bez porozumienia z ludowcami muszą wybrać między prowadzeniem skarg a opłaceniem anteny.',[
 ['zleceniePL','Powierzmy im nasze skargi. Zachowają biura kosztem anteny.','PL+ l+'],
 ['czasPL','Oddajmy część naszego dyżuru. Zrezygnujemy z prezentacji regionów.','PL++ s+'],
 offer('prosSiecPL','Poprośmy o transmisje z biur. Zagwarantujemy im wybór tematów.','PL+ s-',f=>good(f,'PL')&&f.biura&&!f.zdrada?'':'Potrzebna jest sieć biur, ochrona świadków i dobre relacje.')
],f=>!f.upadek&&!f.otwarta&&!f.td);
congress('tuskMowi','19.10',f=>f.trzask?'Ostatnie przemówienie Tuska jako przewodniczącego':f.ro?'Pierwszy zjazd Ruchu Obywatelskiego':'Mandat Donalda Tuska',f=>[
 f.trzask?'Po raz ostatni Donald Tusk wystąpił w imieniu całej Koalicji Obywatelskiej. Zażądał od zwycięzców, żeby to oni, a nie ustępujący zarząd, podpisali porozumienie z gminami. Większość na sali przyjęła wniosek przez aklamację.':f.ro?'Komitety przegłosowały wspólną nazwę. Przyjęły do Ruchu Obywatelskiego również koła, które głosowały przeciw federacji. Donald Tusk zachował przewodnictwo.':'Zjazd ponownie powierzył Donaldowi Tuskowi rozmowy o zmianie rządu. Po roku sporów o ważność cudzych wyborów przyszło nam ustalić, ile warte będzie nasze własne głosowanie.',
 '?Kto podpisze umowę?',
 f.trzask?'Rafał Trzaskowski jako pierwszy podpisał zgodę na niezależny wybór pełnomocników. Podpis pod umową rządową złoży po jej zatwierdzeniu przez członków.':f.tusk?'Przewodniczący otrzymał pełnomocnictwo klubu. Gminy wciąż mogą odrzucić dotyczące ich umowy.':'Każde koło dostanie projekt do głosowania. Jeśli zabraknie zgody, nie możemy liczyć na wszystkich posłów własnego klubu.'
]);
