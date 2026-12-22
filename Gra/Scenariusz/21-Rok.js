'use strict';
// Dwa porządki • źródło redakcji V. * oddziela drugą decyzję, [warunek] to wariant akapitu.
// Wiersz wyboru zawiera tekst, zapis decyzji ze skutkami i jej bezpośrednią odpowiedź.
const zapis = `
@01|14 grudnia 2027|Pierwsze czytanie
Za udzieleniem Radzie Ministrów wotum zaufania głosowało 242 posłów. Przeciw było 218. Wstrzymujących się nie było. Ostatnie słowa marszałka przyjęliśmy z pewnym niedowierzaniem. Na porannej konferencji wymieniliśmy z nazwiska dwudziestu trzech posłów PiS, którzy w kampanii wykluczyli taki rząd.
PiS podało do wiadomości załącznik do umowy koalicyjnej. Państwo zamówi w kraju tysiąc wagonów. Pod uchwałą w tej sprawie podpisali się wszyscy nasi niedoszli sprzymierzeńcy.
Jeszcze wczoraj prezydent zapowiadał zwołanie na 3 maja jednodniowego Kongresu Narodu. Dziś premier rozesłał do gmin projekt nowej konstytucji. W miejsce Senatu wpisano Izbę Wspólnot. Do czasu zmiany konstytucji rząd obiecuje wstrzymać na jej żądanie każdy własny projekt.
W załączniku jest jeszcze data. Za rok, 13 grudnia, większość rządowa ma oddać Izbie prawo do pierwszego czytania swoich projektów. Posłowie dostaną to, co z niej wyjdzie.
Do nas wpłynęło pierwsze zaproszenie. Otrzymał je związek miast, któremu przewodniczy nasz prezydent.
>Udzielamy miastom własnego pełnomocnictwa.|miasta -s +l KO>PSL|Jeszcze przed świętami dwie gminy z większością PiS przyłączają się do naszego związku. Żadna nie uznaje zwierzchnictwa klubu KO.
>Jedną odpowiedź dla całego kraju podpisze klub.|centrala +s -l PSL>KO|Uzyskaliśmy podpisy wszystkich posłów. Związek miast usunął ze strony nazwisko swego przewodniczącego spod naszej odpowiedzi.
*Pozostał nam roczny najem biur po sztabie wyborczym. Umowę można przedłużyć tylko w połowie powiatów.
>Zostawiamy biura tam, gdzie przegraliśmy.|teren -s +k|W siedmiu miejscowościach będziemy dzielić lokal z ludowcami. W dwóch związkowcy nie chcą wyprowadzić naszego szyldu.
>Utrzymujemy wspólną kancelarię odwoławczą w stolicach województw.|kancelaria -l +s|Dawni prawnicy kampanii podejmują się prowadzić sprawy także tych organizacji, które agitowały przeciw nam.

@02|5 stycznia|O siedem minut
Na pierwsze posiedzenie zespołu do spraw Kongresu rząd zaprosił zarząd kolejarskiej „Solidarności”. Na drugie przyszedł już tylko prezes. Pozostali próbowali ustalić, kto w ich imieniu zgodził się na odroczenie zaległych wypłat.
Zebranie wyborcze w Gdańsku zamknięto o piętnastej. Pociąg służbowy z nocną zmianą przyjechał o piętnastej siedem. Do skargi załączono bilet Teresy Wójcik, dyżurnej ruchu. Datownik dworcowy pospieszył się o minutę. W odpowiedzi ministerstwo wytknęło kolejarzom tę nieścisłość.
[teren]Do naszego biura zgłosiły się obie strony. Przed wyborami w tym powiecie uzyskaliśmy osiem procent.
[kancelaria]W kancelarii rozpoznaliśmy podpis pod zarządzeniem o zamknięciu zebrania. Przed czterema laty sporządzaliśmy dla tego związku statut.
>Domagamy się powtórki. Zwycięzca poprowadzi także rokowania płacowe.|bilet -p +k|Zarząd odwołuje rozmowy. Państwowe zakłady odkładają wypłatę pierwszej raty do czasu wyboru delegata.
>Przyjmujemy ugodę. Zarząd dokończy rokowania, załoga wybierze tylko delegata na Kongres.|zarzad -k +p G+|Pierwsza rata wpłynęła jeszcze w piątek. Nocna zmiana dopisuje KO do skargi.
*Dziewięcioro posłów z Wybrzeża chce przez dwa tygodnie móc wstrzymać zgodę klubu na zamknięcie zakładu.
>Udzielamy im pisemnej gwarancji.|gdansk -p +l|Pod tym samym zobowiązaniem podpisują się posłowie Razem i trzynastu z PiS. Każdy zachowuje legitymację swojej partii.
>Każdy taki wniosek rozpatrzy zarząd krajowy.|bezPaktu +p -l|Trzynastu przysyła nam osobny list. Są gotowi wspólnie odwołać ministra odpowiedzialnego za rejestr organizacji. Na tym kończy się ich oferta.

@03|20 stycznia|Do użytku wewnętrznego
Wykaz organizacji dopuszczonych do Kongresu ukazuje się w czwartki. W tym tygodniu zabrakło w nim Izby Pielęgniarek, dwóch związków rolniczych oraz klubu inteligencji katolickiej, którego prezes od dwudziestu lat pisze do nas w sprawie obrony życia poczętego.
Kuria po raz pierwszy od wyborów prosi nas o interwencję. Proboszczowie oddali sale na zebrania. Zawiadomienie o tym, kto będzie miał prawo w nich głosować, dostali później od nas.
[gdansk]Trzynastu z PiS upomina się o skreślonych kolejarzy, powołując się na naszą styczniową umowę.
>Ogłaszamy pełny wykaz odmów. Nazwiska wnioskodawców są w aktach jawne.|wykaz -l +k KKP>KO|W wieczornych wiadomościach po raz pierwszy mówi się o odmowach. Dwa kluby wycofują skargi w obawie o swoich członków.
>Przyjmujemy warunek kurii i prowadzimy sprawy poufnie.|kuria +l -k KKP>PSL|Rada parafialna ręczy za pełnomocnictwa. Kiedy wysyłamy sprostowanie do telewizji, nie mamy prawa podać ani jednego nazwiska.
*Rozgłośnia oddała nam niedzielny kwadrans. Zgłosiły się dwa zespoły redakcyjne.
>Przekazujemy audycję małym kołom Polski 2050.|radio -s KO>PL|W pierwszej audycji występują wolontariusze zwolnieni przez własny klub po wyborach.
>Nadajemy jeden serwis krajowy KO.|serwis +s PL>KO|Zestawienie odmów czytają wszystkie nasze rozgłośnie. Wolontariusze oddają klucze do studia.

@04|3 lutego|Ważność wyboru
Nasz burmistrz w Siedlcach unieważnił wybory w cechu. W spisie rzemieślników zabrakło dziewięciu nazwisk. Dziewięciu pominiętych złożyło oświadczenie, że głosowaliby na zwycięzcę. Wygrał człowiek Ruchu Narodowego.
Burmistrzowi opinię prawną napisał ten sam adwokat, który prowadzi sprawę kolejarzy. Przewodniczący cechu przesłał jego pismo marszałkowi Sejmu. Krzysztof Bosak poprosił o oba.
[bilet]W Gdańsku żądaliśmy powtórki. Tam brakujące głosy wystarczyłyby do zmiany wyniku.
[zarzad]W Gdańsku pozwoliliśmy zarządowi dokończyć rokowania. Powołuje się na to również nasz burmistrz.
[wykaz]Z wykazu odmów wynika, że we wszystkich dziewięciu sprawach decyzję podpisał ten sam urzędnik. Burmistrz właśnie odwołał go ze stanowiska.
[kuria]Wobec poufności porozumienia z kurią nie wolno nam publicznie potwierdzić, że trzech pominiętych głosuje w sali parafialnej w sąsiedniej gminie.
>Bronimy wyboru. Pominięci nie mogli odwrócić wyniku.|cech -k +s KO>KF|Burmistrz wycofuje skargę. Na wniosek Bosaka cech dopisuje do statutu prawo odwołania przewodniczącego przez tych samych wyborców.
>Żądamy nowego zebrania z pełnym spisem.|powtorka +k -s KF>PSL|Drugie zebranie wybiera tego samego człowieka. Odtąd do stwierdzenia ważności każdego wyboru potrzebny jest podpis burmistrza.
*Regionalny zjazd chce, żeby o odwołaniu naszego burmistrza z zarządu partii zdecydowano jeszcze dziś.
>Oddajemy decyzję miejscowemu kołu.|kolo -s +l|Koło obroniło burmistrza jednym głosem. Rozstrzygający głos oddał jego przeciwnik w prawyborach.
>Przekazujemy sprawę krajowemu sądowi koleżeńskiemu.|sad +s -l|Na rozprawę poczekamy do jesieni. Do tego czasu sprawy koła przejmuje pełnomocnik.

@05|19 lutego|Tysiąc wagonów
Na bocznicy w Ostrowie stoją trzy gotowe wagony. Premier polecił sprowadzić na uroczystość także te dwa, które w grudniu odebrały już koleje czeskie. We wszystkich trzech zakładach wznowiono przyjęcia.
Minister finansów zgadza się zapłacić za pierwszą setkę. Resztę uzależnia od oszczędności w innych działach. Mateusz Morawiecki przeczytał w Sejmie cały załącznik do umowy koalicyjnej. W połowie drugiej strony jego klub wyłączył mu mikrofon. Pozostałe dwie odczytano z czasu KO.
>Głosujemy za osobnym funduszem zamówień, z gwarancją Skarbu Państwa.|fundusz G+ +l KO>PS|Dziewięciu posłów PiS staje obok nas na konferencji. Po raz pierwszy od grudnia premier musi bronić się przed zarzutem złamania umowy na prawicy.
>Poprzemy wyłącznie opłacone zamówienia. Reszta wróci z budżetem.|limit G- -l PS>KF|W Ostrowie skreślono nabór na trzecią zmianę. Minister finansów przyjmuje naszą poprawkę i przypisuje ją Nowej Nadziei.
*Zarząd huty żąda pierwszeństwa w dostępie do kredytu. Przy tym limicie dla kopalni nie wystarczy pieniędzy.
>Poręczamy hutę. Pierwsze szyny mają zejść z walcowni w maju.|huta G+ +p R>KO|Górnicy zwracają się do dziewięciorga naszych posłów znad morza o zatrzymanie decyzji.
>Dzielimy kredyt po połowie. Żaden zakład nie zdąży na maj.|polowa G- -p KO>R|Oba zarządy ostrzegają przed karami. Po raz pierwszy związki wybierają wspólną delegację.

@06|9 marca|Pierwszy czwartek
Bony wydane zamiast części zaległych wynagrodzeń przyjmowały w styczniu prawie wszystkie sklepy w kolejarskich osiedlach. W marcu najwięcej bonów w kraju posiadały dwie spółdzielnie, sieć aptek i kuria płocka.
Pierwsze bankructwo ogłosił piekarz, którego rachunek ministerstwo uregulowało w całości. Piekarnia po drugiej stronie ulicy miała ten sam numer domu. W innej gminie.
Nawrocki uzyskał od banków siedem dni zwłoki. Oryginały porozumień mamy powierzyć temu, kto rozpatrzy wszystkie odwołania. Na drugiej stronie jest już zgoda wierzycieli.
[gdansk&huta]Porozumienie Gdańskie zatrzymało naszą gwarancję na czternaście dni. Huta płaci odsetki. Pierwszy podpis pod wnioskiem o zwłokę należy do hutnika.
>Powierzamy oryginały prezydentowi. Jedno odwołanie obejmie cały kraj.|palac G+ +s -k|Pierwsze odszkodowanie dostaje spółdzielnia z powiatu, w którym Nawrocki przegrał wybory. Kancelaria otwiera stałe biuro ugód.
>Zostawiamy oryginały w gminach. Każda rada odpowie za swój podpis.|gminy -s +k|Dwie rady odmawiają wykonania cudzej ugody. Dziesięć innych publikuje komplet rachunków, w tym wszystkie niewygodne dla nas.
*Prasa chce wiedzieć, kto wyłoży pieniądze, gdy termin znowu minie.
>Miasta poręczą zobowiązania z własnej rezerwy.|rezerwa G+ +s PSL>KO|W maju zabraknie pieniędzy na część przewozów szkolnych. Nasze miasta zapowiadają wspólny protest.
>Żądamy pokrycia strat przez banki wystawiające bony.|banki G- -s KO>R|Banki ograniczają nowy kredyt. Złożyły też pierwsze odwołanie do instytucji, którą wskazaliśmy.

@07|24 marca|Własnym sumptem
Na wniosek premiera zarząd PiS poparł wycofanie gwarancji dla zakładów, których przedstawiciele nie złożyli deklaracji udziału w Kongresie. Delegaci załóg mogą odtąd zagwarantować sobie zamówienie, przyjeżdżając 3 maja do Warszawy.
[fundusz]Dziewięciu posłów, którym daliśmy w lutym głosy pod funduszem, opuszcza PiS. Na zebraniu założycielskim Rozwoju Plus odczytano pierwszy program gospodarczy dawnej partii. Obecnym zaproponowano przyjęcie go bez poprawek. Przyjęli.
[limit]Uchwała dotyczy tylko przyszłych zamówień. Wobec braku funduszu zwolennicy Morawieckiego postanowili zachować miejsca we władzach PiS.
[banki]Prywatne banki, które miały wziąć na siebie ciężar wykupu, wstrzymały wypłatę kredytów. Państwowy bank przyjmuje wnioski w tych samych godzinach co komisja zapisów na Kongres.
[rezerwa]W dwóch gminach autobus dowożący dzieci do szkoły ma w maju zawieźć rodziców na Kongres. Na obydwa kursy wystarczy paliwa tylko w jedną stronę.
>Przyznajemy wybranym załogom głos rozstrzygający w radzie funduszu, także przy przyszłych zamówieniach.|kontrola -p +l KO>R|Razem bierze na siebie obronę inwestycji w prywatnej walcowni. Przedsiębiorcy z naszego klubu odmawiają podpisu pod projektem.
>Pozostawiamy radę fachowcom wybranym przez Sejm. Związki dostaną pełny wgląd w księgi.|fachowcy +p -l R>KO|Kolejarze zapraszają na własne rokowania Morawieckiego i Razem. Naszego eksperta poprosili o przysłanie tabel.
*Związkowcy z Wybrzeża żądają, by żadne zamówienie nie zależało od wyznania delegata. Jedyny możliwy zapis obejmie też szkoły kościelne.
>Podpisujemy wspólną deklarację bez wyjątku dla szkół.|rownosc +k -p|Kuratorzy szkół parafialnych odmawiają podpisu. Katoliccy kolejarze głosują za razem z pracownikami miejskich przedszkoli.
>Wyłączamy placówki wyznaniowe z porozumienia.|wyjatek -k +p|Uchwałę ogłoszono z ambon. Personel dwóch szpitali prowadzonych przez zakony wciąż czeka na wyjaśnienia.

@08|8 kwietnia|Pełnomocnictwo
Po czterech miesiącach urzędowania Krzysztofa Bosaka nasz klub domaga się, żeby osobiście prowadził obrady w dni głosowań. Dzisiaj marszałek oddał fotel zastępcy i poprosił o głos w sprawie ustroju przyszłej Izby.
[rownosc]Katoliccy kolejarze wnoszą, by do izb dopuszczono wszystkich pracowników. Na dowód poparcia wniosku załączyli deklarację, pod którą sami podpisaliśmy się w marcu.
[wyjatek]Szkoły wyznaniowe zażądały osobnej izby. Jako podstawę wskazały nasz marcowy wyjątek.
[cech]Bosak rozdaje delegatom statut z Siedlec. Paragraf o odwoływaniu przewodniczącego przepisano słowo w słowo. W egzemplarzu premiera podkreślono „w każdym czasie”.
[powtorka]Bosak żąda podpisu pod statutem od wszystkich burmistrzów. W południe pierwszy odmówił burmistrz z naszej partii. Z Siedlec.
Nowa Nadzieja chce zagwarantować rzemieślnikom prawo wystąpienia z izb. Przy dobrowolnych składkach cały koszt wyborów poniesie skarb państwa.
>Popieramy prawo wystąpienia. Wnosimy o opłacenie wyborów z budżetu.|wolnosc -l +k KF>KO|Mentzen rozsyła nasze poprawki do własnych oddziałów. Narodowcy postanawiają negocjować statut bez jego udziału.
>Niech głosują wszyscy wpisani do rejestru. Składkę zapłaci cały zawód.|izby +l -k KO>KF|Bosak przyjmuje naszą propozycję. Minister finansów stawia premierowi ultimatum. Dwie organizacje przedsiębiorców odwołują spotkania z KO.
*O terminie głosowania możemy zdecydować tylko raz. Rząd zgodził się na jedną z dwóch dat.
>Najpierw głosowanie, potem zjazd delegatów.|najpierw -l +s|Kluby poznają nasze stanowisko. Zjazd dostanie gotową decyzję.
>Oddajemy pierwszeństwo zjazdowi, choć opóźnimy wypłatę diet.|zjazd -s +l|Mniejsze organizacje organizują zbiórkę na bilety. Bosak przyjmuje ich delegację przed premierem.

@09|23 kwietnia|Czas dla mniejszych
Czytelnicy tygodnika ludowców dowiedzieli się z ostatniego numeru, że redakcję przeniesiono na piętro. Na parterze mają odtąd pracować ludzie Polski 2050. O zgodę na przenosiny poproszono nas. Od jesieni jesteśmy właścicielami nadajnika.
[radio]W niedzielę z naszego kwadransa korzystało już osiemnaście kół Polski 2050. Posłowie tego ugrupowania zażądali od nas sprostowania treści siedmiu audycji.
[serwis]Ze wszystkich biur Polski 2050 w województwie własny numer telefonu zachowało jeszcze jedno. Dzwonimy tam i dodzwaniamy się do naszego sztabu.
>Wystawiamy jedną koncesję dla obu redakcji. Każda może wstrzymać emisję.|duet PL>PSL -s|Pierwszą wspólną audycję odwołano. Dwa dni później obie redakcje ogłosiły ten sam projekt statutu federacji.
>Rozdzielamy czas po równo i oddajemy go kołom na stałe.|osobno KO>PL +s|Wolontariusze odrzucili weto posłów własnego klubu. Ludowcy wracają na parter w poniedziałki.
*Do Sejmu wpłynęło trzynaście deklaracji w sprawie odwołania ministra. PiS pozwoliło negocjować z nami, pod warunkiem że nie ujawnimy tekstu przed głosowaniem.
>Publikujemy tekst. Wycofujemy nazwiska negocjatorów.|jawnie -l +k|Kierownictwo PiS cofa patronat. Posłowie z okręgów kolejowych deklarują, że odpowiedzą przed własnymi załogami.
>Dochowujemy poufności do dnia głosowania.|tajnie +l -k|Prezes osobiście gwarantuje obecność posłów. Naszym kołom odmawiamy wglądu w treść zobowiązań.

@10|3 maja|Do północy
O piętnastej prezydent otworzył Kongres Narodu. Siedem minut później premier poprosił o powstanie wszystkich, których po raz pierwszy dopuszczono do głosu w sprawach państwa. Wstała większość sali. W naszej delegacji trzeba było przerwać liczenie. Wstał również sekretarz.
O dwudziestej trzeciej pięćdziesiąt pięć Nawrocki zamknął jednodniowe obrady. O północy telewizja rozpoczęła transmisję z pierwszego posiedzenia stałego. W prezydium siedzieli ci sami ludzie z jednym wyjątkiem.
[bilet]Powtórne wybory na kolei wygrała Teresa Wójcik. Nie wpuszczono jej na salę. Marszałkini Senatu otworzyła naprzeciwko wysłuchanie dla odrzuconych.
[zarzad]Teresa Wójcik otrzymała mandat na pierwszy dzień obrad. O północy zajmowane przez nią miejsce wróciło do zarządu. Marszałkini Senatu zaprosiła obie delegacje.
>Przenosimy całą naszą delegację do Senatu.|senat -p +k KKP>KO|Po godzinie przyszli za nami także ci, którzy wstali na wezwanie Brauna. Żądają uznania obu zebrań.
>Zostajemy do głosowania nad sposobem odwołania władz Kongresu.|wSali -k +p KO>KKP|Po raz pierwszy mamy wpływ na statut. Na fotografii otwierającej jutrzejsze gazety siedzimy w prezydium.
*W radiu zostało trzydzieści sekund przed hymnem.
>Czytamy nazwiska niewpuszczonych, aż skończy się czas.|nazwiska -l +k|Przy nazwisku pielęgniarki z Turku rozpoczął się hymn. Następnego dnia lokalna rozgłośnia podjęła lekturę od tego miejsca.
>Oddajemy mikrofon marszałkini Senatu.|marszalkini -s +p|Zaprasza wszystkich na przesłuchanie, również ministra. Przyjął zaproszenie jako pierwszy.

@11|22 maja|Na odwrocie legitymacji
Do komisji senackiej zgłosiły się trzy osoby z jednakowym numerem mandatu. Legitymacje wystawiono zgodnie z regulaminem. Pierwszą otrzymał delegat, drugą jego następca wskazany przez ministra, trzecią wydrukował na własny użytek delegat odwołany w tajnym głosowaniu.
[nazwiska]Rozgłośnia w Turku nadała trzecią część listy wykluczonych. Po raz pierwszy redakcja poprosiła o skrócenie serwisu sportowego.
[marszalkini]Minister wywiązał się z obietnicy złożonej w radiu. Przyniósł trzy regulaminy. Każdy był w mocy przez inny kwadrans tego samego dnia.
[unia]Ustępstwo Brauna w sprawie odwoływania władz wystarczyło Bosakowi. Ruch Narodowy i Konfederacja Korony Polskiej przyjmują statut Unii Narodowej. Siedemdziesięciu ośmiu posłów ma odtąd jeden klub. Trzydziestu zostaje z Mentzenem w Nowej Nadziei.
[!unia]Po trzech tygodniach rokowań Konfederacja nadal ma dwóch przywódców. Jej ostatni wspólny komunikat dotyczy podziału kosztów sali.
O odwołanie ministra wystąpi pięć klubów. Wciąż spieramy się o to, kto otrzyma prawo podpisu po jego odejściu.
>Uznajemy wybraną delegatkę we wszystkich rozmowach, także płacowych.|trwala -p +k|Trzynasty poseł PiS zapowiada, że zajrzy do akt z Siedlec. Chce wiedzieć, czy wcześniej broniliśmy również jego ludzi.
>Gwarancja wygaśnie z chwilą wypłaty zaległości. Potem odbędą się nowe wybory.|krotka -k +p|Zarząd związku przyjmuje warunek. Na wybrzeżu nasi posłowie będą musieli wytłumaczyć, dlaczego ponownie skracamy kadencję.
*Marszałkini proponuje zabezpieczyć jedyny pełny odpis akt. Przed głosowaniem wystarczy czasu na zbadanie tylko jednej części ksiąg.
>Pierwszeństwo dostaną inspektorzy finansowi.|rewizja G+ +l|Do rana odnaleziono drugą listę wypłat. Dwanaście przelewów zatrzymano przed otwarciem banku.
>Pierwszeństwo dostaną odwołani delegaci.|odpis -l KO>KF|Do akt wpisano zeznania o przebiegu wyborów. Każdy z obecnych otrzymał numer swojej sprawy.

@12|4 czerwca|Dwie rocznice
Przed gmachem Sejmu rozkładamy reprodukcje obwieszczeń z 1989 roku. Po drugiej stronie ulicy trwa msza w intencji premiera Jana Olszewskiego. Po raz pierwszy od lat na obu uroczystościach zabrakło tylu posłów. Od dziewiątej sprawdzamy obecność w sali plenarnej.
Obie manifestacje umówiły się na południe. Przez chwilę z głośników po naszej stronie słychać głos Jana Olszewskiego z sejmowej debaty sprzed trzydziestu sześciu lat. „W grze jest pewien obraz Polski, jaka ona ma być.” Realizator daje znak, że pomylił sygnały. Zostawiamy mu resztę nagrania.
[minister]Za odwołaniem ministra oddano 231 głosów. Premier podziękował mu za służbę. Dwie godziny później odwołany minister został wybrany przewodniczącym Kongresu. Z tym stanowiskiem nie wiąże się odpowiedzialność przed Sejmem.
[!minister]Za odwołaniem ministra oddano 230 głosów. Trzynasty wstrzymał się. Na posiedzeniu komisji zażądał włączenia do protokołu naszego stanowiska w sprawie burmistrza Siedlec.
[senat]Na galerii Senatu delegacje, które w maju poszły za nami, podpisują wspólne żądanie wyboru całego prezydium Kongresu od nowa.
[wSali]We wspólnym komunikacie władz Kongresu widnieje także nasze nazwisko. W maju zostaliśmy do głosowania nad statutem. Upoważnienia do podpisu nikt od nas nie żądał.
[tajnie]Po głosowaniu upłynął termin poufności. Przedstawiciele własnych kół dopiero z gazet dowiedzieli się, w czyim imieniu przyjęliśmy zobowiązania.
Jedyny odpis, który wolno wynieść, można sporządzić według organizacji albo według wydatków.
>Wydajemy organizacjom imienne uzasadnienia odmów.|akta -k +l|Przed zachodem słońca czternastu posłów związanych z Kongresem rozpoznało w aktach własne stowarzyszenia. O spotkanie poprosili marszałka Sejmu.
>Wynosimy rachunki i wykaz zaległości bez nazwisk.|rachunki G+ -l +k|Kontrolerzy mają dowód, że ministerstwo zatrzymało wypłaty mimo przyznanego kredytu. Nie potrafią wskazać ani jednej pokrzywdzonej organizacji.
*Dziś upływa termin zamówienia szyn. Huta chce wyłączności. Załoga kopalni powołuje się na obiecaną możliwość sprzeciwu.
>Wstrzymujemy zamówienie na czternaście dni.|zwloka G- -p KO>R|Załogi same opracują nowy podział. Karę za zwłokę zobowiązujemy się pokryć z budżetu miast.
>Podpisujemy umowę huty jeszcze przed północą.|wylacznosc G+ +p R>KO|Pociągi ruszą na czas. Kopalnia otrzymuje zawiadomienie o wygaszeniu drugiej zmiany.

@13|11 czerwca|Niedziela bez partii
Jeszcze przed miesiącem zapewniano nas, że organizacja ogólnopolskiego głosowania bez pomocy administracji państwowej jest przedsięwzięciem całkowicie nierealnym. Niestety, podobnego zdania byliśmy jesienią w sprawie możliwości utworzenia rządu przez Grzegorza Brauna.
Od rana w szkołach, remizach i salach parafialnych wybiera się Izbę Wspólnot. Przed lokalem na Śląsku stoją dwie kolejki. W pierwszej wydają karty. W drugiej zapisują do organizacji uprawnionych do ich odbioru.
[odpis]Przed szkołami dyżurują nasi prawnicy. Każdy, kto pamięta swój numer z majowej czytelni, może na miejscu uzyskać odpis odmowy.
[rewizja]W dwunastu komisjach odrzucono skargi za brak odpisu. Kopie, które mogły trafić do odwołujących się, wciąż badają nasi kontrolerzy.
[palac]Biuro prezydenta przekazało nam wykaz uregulowanych należności. Ostatnie trzy parafie otworzyły lokale dopiero po otrzymaniu przelewu.
[gminy]W tych samych gminach, które w marcu opublikowały rachunki, możemy porównać liczbę wydanych kart z liczbą mieszkańców. W jednej z nich głosowanie zakończyło się wczoraj.
O dwunastej osiem sekretarz prezydenta prosi o kwadrans w naszej rozgłośni. Reszta kraju może przejąć sygnał.
>Najpierw prezydent, potem odpowiedź Kongresu.|antena PL>PSL -k|Nawrocki oddaje mikrofon przeciwnikom co do sekundy. Małe kluby proponują mu poręczenie wspólnej umowy antenowej.
>Nie przerywamy transmisji. Pokazujemy obydwie kolejki.|kolejki KKP>KO -p|Wieczorem pod lokalami stoją już ludzie z pustymi kartami. Przedsiębiorcy żądają od Mentzena pisemnej gwarancji dobrowolności izb.
>Odczytujemy listę wykluczonych, powiat po powiecie.|lista KKP>KF -l|Marszałek odczytuje listę jeszcze raz, w Sejmie. Teraz przy każdym nazwisku podaje, który poseł zgodził się ręczyć za delegata.
*PSL zgodzi się poprzeć najwyżej jeden wniosek o zmianę rządu. Obaj kandydaci potrzebują poręczenia naszych miast. Pierwszeństwo dostanie ten, którego warunki wykonamy od razu.
>Chronimy wyniki wyborów w gminach, nawet zdominowanych przez Kongres.|lokalne -s +k|Ludowcy wolą kandydata, który pozostawi potwierdzanie wyników w powiatach. Rozpoczynają rozmowy z marszałkiem.
>Poręczamy wykonanie wszystkich ugód w kraju, także poza naszymi gminami.|kraj +s -k|Zarząd PSL przyjmuje zaproszenie do Pałacu. Skarbnicy miast rezerwują pierwszą ratę.

@14|27 czerwca|Dwóch kandydatów
W piątek otrzymaliśmy z klubu ludowców dwa projekty wniosku o wotum nieufności wobec rządu. Pierwszy przewidywał powierzenie urzędu premiera marszałkowi Sejmu. W drugim na szefa rządu wysuwano Jana Wolskiego, przewodniczącego prezydenckiego biura ugód. Obaj kandydaci zgodzili się znieść przymus członkostwa w izbach. Tym samym pozyskali trzydziestu ludzi Mentzena.
Nie zgłosiliśmy własnego kandydata. Ostatniego dnia na porozumienie z PiS jego delegacja zaproponowała nam wybór między dwoma nazwiskami ze swoich wniosków.
[kolejki]Po naszej transmisji żaden z przedsiębiorców nie zgodził się na przymusowe składki. Bosak ustąpił w tej sprawie dopiero dziś nad ranem.
[A]Żadna z delegacji nie zebrała większości. Zanim skończyliśmy liczyć, premier przyjął sprawozdanie z wyborów do Izby Wspólnot. Po raz pierwszy przedstawiciele PiS musieli prosić go o wydanie przepustek. W grudniu to oni układali listę gości.
[B]Czternastu posłów związanych z wyrzuconymi stowarzyszeniami i siedmiu katolickich związkowców opuściło premiera w głosowaniu. Wybrany na premiera Krzysztof Bosak złożył urząd marszałka. Z porządku obrad skreślono projekt Izby. W tej samej uchwale powierzono uzgadnianie porządku posiedzeń przewodniczącym klubów. Wszyscy nasi posłowie bili brawo przy skreśleniu pierwszego punktu.
[C]O wyniku przesądziło siedmiu katolickich związkowców z obozu Brauna i czternastu posłów Polski 2050. Sejm wybrał na premiera bezpartyjnego przewodniczącego biura ugód. Odczytanie nazwiska Jana Wolskiego zajęło marszałkowi kilka sekund. Treść zobowiązań wobec prezydenta odczytywano przez godzinę. Wolski podpisał je w obecności tych samych banków, które poręczyły marcowe wypłaty.
>Występujemy o opublikowanie obu ofert z nazwiskami poręczycieli.|oferty -l +k PS>KO|Dowiadujemy się, które z ugrupowań podpisałyby obie. Trzynastu wypowiada nam ustną umowę. Następna musi być jawna.
>Pieczętujemy akta do czasu wykonania ugód.|pieczec +l -k KO>PS|Trzynastu podtrzymuje kontakt. Nasz zarząd po raz drugi musi wytłumaczyć, kto udzielił mu prawa do utajnienia rokowań.
*Kończy się okres rozliczeniowy. Ze składek wolno nam utrzymać jedno z dwóch biur.
>Finansujemy niezależną poradnię małych klubów.|poradnia -l KO>PL|Pierwsze odwołanie od decyzji zarządu KO sporządzono na naszym papierze.
>Utrzymujemy sieć pełnomocników samorządowych.|siec -s +l PSL>KO|Pełnomocnicy zapraszają na naradę również komitety, które pokonały nas w ostatnich wyborach.

@15A|12 lipca|Drugi egzemplarz
W kancelarii Sejmu zatrudniono sześć maszynistek zwolnionych niedawno z ministerstwa. W poniedziałek przyjęły od nas projekt przywrócenia jawności posiedzeń rządu. We wtorek przyniosły nam poprawki. Izba Wspólnot zebrała się w nocy.
Kiedy poprosiliśmy o numer druku sejmowego, wyjaśniono nam, że będziemy go mogli otrzymać po uzgodnieniu treści z Izbą. Na razie rząd zastosował tę zasadę do własnych projektów. Naszą ustawę podpisał też jeden z wiceministrów.
>Wycofujemy jego podpis. Wnosimy projekt ponownie jako poselski.|druk -l +k KKP>KO|Druk otrzymuje numer. Wiceminister traci możliwość przeprowadzenia podwyżek, które uzgodnił z załogą.
>Przyjmujemy poprawki Izby w zamian za jawne obrady.|protokol +l -k G+|Dziennikarze wchodzą na pierwsze posiedzenie. Pierwszą ustawę poselską wpisano do księgi spraw załatwionych przez Izbę.
*Drukarnia zgodziła się wykonać bez opłaty jeden nakład.
>Rozsyłamy oba teksty do bibliotek.|slad -s|Bibliotekarze zaznaczają ustępy pominięte w obu wersjach. Jeden dotyczy zgody na odwołanie premiera.
>Drukujemy wezwanie na marsz do stolicy.|marsz KKP>KO|Zakłady wynajmują autobusy. Na liście organizatorów przybyło siedem związków.

@15B|12 lipca|Za zgodą klubów
Odwołania przychodzą teraz do nas. Premier zniósł ministerialny rejestr i zagwarantował w radiu głos każdemu, za kogo poręczy klub poselski. Ponieważ mamy najwięcej posłów, otrzymaliśmy również najwięcej czasu.
Przez pierwsze trzy tygodnie ani razu nie musieliśmy nikomu odmówić. Czwartego tygodnia zgłosili się kolejarze. Zapowiedzieli, że na zakończenie audycji wezwą do udziału w marszu o przywrócenie Brauna.
>Oddajemy im ostatnie pięć minut naszej młodzieżówki.|goscie +p -k KO>KKP|Po raz pierwszy od lat trzynastu z PiS publicznie broni naszego prawa do decydowania o antenie. Młodzi wnoszą do sądu partyjnego skargę na nasz zarząd.
>Utrzymujemy program młodzieżówki. Kolejarze dostaną pisemną odmowę.|odmowa -p +k KF>KO|Bosak publikuje wykaz odmów. Najwięcej podpisaliśmy my. Premier pogratulował nam sumiennego korzystania z uprawnień.
*Rada programowa przyjmie jeden projekt regulaminu.
>Wnosimy o imienny wykaz wszystkich odmów.|slad -l|Z wykazu wynika, że dwie audycje premiera zaliczono na poczet czasu najmniejszych klubów.
>Wnosimy o podział według liczby posłów.|pula +l PL>KO|Zyskujemy siedem godzin tygodniowo. Wolontariusze proszą o zwrot kluczy do dawnego studia.

@15C|12 lipca|Czwartki
W poniedziałki premier Wolski przyjmuje delegacje. W środy spotyka się z klubami. W czwartki jeździ do prezydenta. W piątki otrzymujemy porządek obrad na przyszły tydzień.
Pierwsza nasza poprawka przeszła bez jednego głosu sprzeciwu. O losie drugiej dowiedzieliśmy się z pisma gratulacyjnego do związku aptekarzy. Prezydent powiadomił ich, że udało mu się zapobiec wniesieniu sprawy do Sejmu.
>Domagamy się stałego miejsca na czwartkowych naradach.|stol +l -s G+|Na pierwszym posiedzeniu uzyskaliśmy wypłatę dla ostatnich gmin. Pod zgodą na arbitraż widnieje również nasz podpis.
>Zostajemy przy środowych spotkaniach w Sejmie.|sroda -l +s PL>KO|Nasze miejsce dostał przedstawiciel mniejszego klubu. Nazajutrz pod kancelarią otwarto punkt zapisów do zespołu współpracy z prezydentem.
*Sekretarz komisji pozwala nam uwierzytelnić jeden dokument.
>Bierzemy środowy porządek z projektem o aptekach.|slad -l|Wolski przyznał w obecności komisji, że jeszcze w środę ustawa miała poparcie większości.
>Bierzemy wykaz należności na następny kwartał.|rata G+ -k|Banki wznawiają kredyt. Pod koniec lipca biuro ugód ma przedstawiciela w każdym województwie.

@16|28 lipca|Prawo wglądu
W żadnym z naszych statutów nie przewidziano, że członek partii może zażądać wglądu we własne upoważnienie. Przez dwadzieścia lat delegat dostawał drugi egzemplarz do ręki.
[tajnie]Od czerwca krąży po kraju podpisana przez nas umowa z PiS. Dwa postanowienia dopisano po wyjeździe delegatów. Oba są dla nas korzystne. Na tym właśnie polega kłopot z głosowaniem nad nimi.
[jawnie]W kwietniu ogłosiliśmy tekst umowy z PiS z własnej inicjatywy. Teraz koła żądają identycznego postępowania przy każdej późniejszej umowie.
[alarmL]Liberałowie zwołali zjazd w dawnej siedzibie Platformy. Pełnomocnictwa wygasną o północy. Jeśli odmówimy głosowania, zjazd przyjmie rezygnacje posłów.
[!alarmL]Rzecznik liberałów deklaruje, że jego koledzy podporządkują się decyzji zarządu. Żąda zaprotokołowania wyniku.
>Oddajemy umowę pod głosowanie kół. Do ratyfikacji tracimy prawo negocjowania.|ratyfikacja -l -l KO>PL|Pierwsze koło odrzuciło ugodę. Na drugie zebranie przyjechali sami sygnatariusze z PiS i wywalczyli większość.
>Utrzymujemy mandat zarządu do końca kadencji.|zarzadL +l PL>KO|Nasi pełnomocnicy zajmują miejsca przy stole. W protokole uczestników trzeba poprawić przynależność klubową kilku gości.
*PSL uzależnia przyjęcie projektu federacji od prawa obu partnerów do wzajemnego weta. Przed głosowaniem możemy poprzeć jeden statut.
>Popieramy zasadę dwóch podpisów.|weto -s|Dla ludowców to gwarancja niezależności wsi. Wolontariusze zgadzają się tylko pod warunkiem, że nikt nie zdoła zmienić składu ich delegacji.
>Proponujemy głosowanie wszystkich członków, bez weta.|czlonkowie +s -p|W pierwszej próbie do głosowania zgłosiło się więcej wolontariuszy niż działaczy. PSL wycofuje projekt.

@17A|15 sierpnia|Jedna sala, dwa zebrania
PiS zamierza na zjeździe odrzucić propozycję premiera, by listy okręgowe zaczynali układać delegaci Izby. Siedem zarządów powiatowych ma już tych samych przewodniczących co miejscowe oddziały Kongresu. W głosowaniu w powiatach prezes przegra.
Wynajęliśmy jedyną w okolicy halę mieszczącą cały zjazd. Wpłaciliśmy zaliczkę na nasz wiec w rocznicę strajków. O pokrycie pozostałych kosztów wystąpiło do nas PiS.
[marsz]Siedem związków zamówiło już autobusy. W jednym z nich mieliśmy przyjechać sami.
>Oddajemy halę na tajne głosowanie PiS.|hala -k KO>PS|W pierwszym głosowaniu przeciw nominacjom Izby padają głosy z wszystkich siedmiu powiatów. W drugim trzynastu dostaje zgodę na rozmowy z nami.
>Dotrzymujemy umowy z komitetem wiecowym.|wiec -p KKP>KO|Uchwała przeszła w powiatach przed rozpoczęciem wiecu. Z trybuny możemy odczytać nazwiska ludzi, o których przyszłości właśnie rozstrzygnięto.
*Wojewoda oddaje nam do dyspozycji częstotliwość na czas obchodów.
>Transmitujemy liczenie delegatów z powiatów.|dowod -l|W dwóch powiatach pełnomocnik premiera policzył własny mandat dwa razy.
>Oddajemy antenę zakładom czekającym na dostawy.|przemysl G+|Zarząd kolei publicznie poręczył zamówienia do końca roku.

@17B|15 sierpnia|Poza porządkiem
W rocznicę strajków stocznia postanowiła odtworzyć z taśmy głosy dwudziestu jeden delegacji. Pierwszych siedem zeszło z anteny w przewidzianym czasie. Przy ósmej spiker odczytał nazwę partii, która użyczyła czasu każdemu z pozostałych związków.
[pula]Z siedmiu dodatkowych godzin na programy lokalne pozostawiliśmy sobie pięć. Do studia w Gdańsku wpłynęły roszczenia na prawie dwadzieścia.
[goscie]Nasi młodzi działacze zgłosili do transmisji minutę ciszy. Kancelaria przydzieliła im ją pomiędzy wystąpieniami kolejarzy.
[odmowa]O audycję upomniał się poseł, który w lipcu wystawił kolejarzom odmowę. Od tej pory jego podpis jest w całym kraju wzorem prawidłowo wypełnionego formularza.
Bosak gotów jest odstąpić nam przewodnictwo komisji poręczeń do końca kadencji.
>Przyjmujemy. Ostatnia odmowa będzie odtąd wymagała także naszej zgody.|fotel +l PL>KO|W ciągu tygodnia wpuściliśmy do radia wszystkich odwołujących się. Zgłoszenia do grudnia będą przechodziły przez sekretariat KO.
>Przekazujemy naszą pulę radzie słuchaczy. Tracimy prawo wycofania audycji.|sluchacze -l KO>KF|Pierwszą audycję wygrywają narodowcy. Trzynastu z PiS podpisuje petycję o rozpowszechnienie naszego eksperymentu.
*Stocznia otrzymała nakaz wydania taśmy. W archiwum da się ocalić jedno pełne nagranie.
>Zachowujemy polecenia reżyserki, razem z nazwiskami.|dowod -l|W przerwie między dwiema delegacjami kancelaria poleciła usunąć wypowiedź o ministrze.
>Chronimy oryginalne wystąpienia robotników.|przemysl -p G+|Wieczorem pod naciskiem związków kolej podpisuje aneks w sprawie zaległych dostaw.

@17C|15 sierpnia|Bezpartyjni
Na kongres założycielski Porozumienia dla Rzeczypospolitej przyjechała większość uczestników zorganizowanej przez nas marcowej konferencji wierzycieli. Związek spółdzielców zamówił sześć autokarów. Kiedy w marcu prosiliśmy o przysłanie jednej delegacji, dostaliśmy telegram o braku środków.
[stol]Wśród zaproszonych umieszczono również KO. Na podstawie porozumienia o udziale w czwartkowych naradach przypadło nam pierwsze wystąpienie po prezydencie.
[sroda]Z mównicy przemawia przewodniczący klubu, któremu w lipcu odstąpiliśmy miejsce. Wymienił nas wśród współzałożycieli. Organizatorzy przyjęli sprostowanie po zakończeniu transmisji.
Siedmiu dawnych posłów Brauna złożyło deklaracje członkowskie. Prezydent ograniczył się do udzielenia patronatu.
>Oddajemy spółdzielcom swoje miejsca w radzie wierzycieli, by zachowali własną reprezentację.|spoldzielcy -s KO>PSL|Delegaci stawiają warunek. Zachowają odrębność, jeżeli zagwarantujemy wykonanie ugód również po zmianie rządu.
>Przyjmujemy wspólne poręczenie PdR. Zaoszczędzimy ostatnią ratę.|patronat +s G+|Organizatorzy włączają radę wierzycieli do Porozumienia. Do wykonania części ugód wystarczy odtąd jeden telefon z kancelarii.
*Radio ma czas na jedno wystąpienie przed powrotem autokarów.
>Czytamy protokół z wycofania ustawy o aptekach.|dowod -l|Marszałek potwierdził datę. W czwartek nie odbyło się żadne posiedzenie Sejmu.
>Ogłaszamy harmonogram dostaw dla kolei.|przemysl G+|Zamówienia otrzymały też warsztaty, które w marcu poparły premiera Brauna.

@18|31 sierpnia|W sprawach sumienia
Na uroczystości w rocznicę podpisania porozumień sierpniowych kolejarze odczytali protokół z powtórnych wyborów. Na Teresę Wójcik oddano osiemdziesiąt pięć głosów. Na dotychczasowego przewodniczącego jeden. Pod protokołem podpisał się proboszcz, który przed wyborami zalecał głosowanie na przewodniczącego.
[trwala]W maju poręczyliśmy jej mandat. Dziś jako pierwsza odmawia nam prawa do reprezentowania załogi w sporze o wypłaty.
[krotka]Obiecana nam druga tura rokowań może się odbyć tylko z dawnym zarządem. Ostatniego przelewu dokonano wczoraj. Według naszej własnej umowy mandat Wójcik właśnie wygasł.
[alarmK]Konserwatyści od dwóch miesięcy domagają się uznania wyboru. Dziś przyjechali do Gdańska z gotowym statutem Chrześcijańskiej Demokracji. PSL udostępniło im wszystkie swoje lokale na Pomorzu.
[!alarmK]Konserwatyści uzyskali zgodę kolejarzy na jeszcze jedno głosowanie, jeśli wykonamy pozostałe punkty umowy. Trzech działaczy z własnej woli wycofuje wnioski o wystąpienie z KO.
>Uznajemy pełnomocnictwo Wójcik. Oddajemy jej głos także w sprawie odpowiedzialności KO.|teresa -k -k KO>R|Pierwsza poprawka delegatki nakłada na nasze miasta obowiązek wyrównania strat podwykonawców. Na sali przyjęto ją przez aklamację.
>Utrzymujemy wspólny mandat negocjatorów KO. Decyzję kolejarzy rozpatrzy zarząd.|odsuniecie +k R>KO|Pełnomocnicy podpisali protokół bez delegatki. W rubryce przeznaczonej na jej podpis stoczniowcy wpisali wynik wyborów.
*Pierwszy odpis protokołu możemy powierzyć jednej organizacji. Zdecyduje o kolejności wezwań na przesłuchanie.
>Składamy go u katolickich związkowców.|parafie -k|Wzywają na początek dawnego przewodniczącego. Przyznaje, że sam oddał na siebie jedyny głos.
>Powierzamy go organizacjom podwykonawców.|podwykonawcy -p|Zaczynają od wypłat dla sprzątaczek, których nie ujęto w żadnym z dwóch spisów.

@19A|15 września|Spis powszechny
W połowie września Izba ogłosiła liczbę reprezentowanych obywateli. Przekroczyła liczbę uprawnionych do głosowania o przeszło sześć milionów. Na naszą interpelację nadeszła odpowiedź, że nikomu nie wolno zabronić, by był równocześnie ojcem, rolnikiem i strażakiem.
Premier podał ten przykład na zebraniu ochotniczej straży, która ocaliła po powodzi księgi wieczyste trzech gmin. Starosta odczytał list z podziękowaniem. Pisaliśmy go sami.
[hala]Dzięki zjazdowi PiS posiadamy kopię ewidencji siedmiu powiatów. Połowę delegatów wpisano też na listy kandydatów do władz partii.
>Wchodzimy do Izby pod protestem. Żądamy kontroli mandatów jej prezydium.|wejsc -k +p KO>KKP|Zastrzeżenie wydrukowano na ostatniej stronie protokołu. Na pierwszej podano liczbę posłów KO, którzy uznali porządek obrad.
>Ogłaszamy własny spis mieszkańców pominiętych we wszystkich organizacjach.|spis -p +k KKP>KO|W osiem dni zapisuje się tylu ludzi, ilu delegatów wybrały cztery najsilniejsze zrzeszenia. Izba nie uznaje ich podpisów.
*Do kontroli wystarczy nam jeden rodzaj dokumentów.
>Porównujemy protokoły wyborów w izbach.|protokoly -l|W okręgach, w których wygrali ludzie Bosaka, znajduje się po dwóch przewodniczących.
>Porównujemy listy wypłaconych zaliczek.|zaliczki G+|Bank cofa zajęcie kont dwudziestu sześciu kół. Połowa należy do obozu premiera.

@19B|15 września|Członkowie i sympatycy
W lipcu Bosak uzależnił wystąpienie w radiu od poręczenia klubu. We wrześniu komisja sejmowa po raz pierwszy odmówiła wysłuchania świadków bez takiego poręczenia. Decyzję podpisał nasz przewodniczący. Przypomniał nam, że w sierpniu nikt nie zaskarżył regulaminu.
[sluchacze]Rada słuchaczy zgłosiła własnego świadka. Jest nim były sekretarz Kongresu. Mówił przez siedem minut, zanim zorientowano się, że nie ma poręczyciela.
[fotel]Odwołanie od decyzji naszego przewodniczącego rozpatrzy drugi z naszych przewodniczących. Obie funkcje pełni ten sam poseł.
>Uchylamy decyzję własnego przewodniczącego i otwieramy komisję dla wszystkich.|komisja -l -p KO>KF|Jako pierwszy zeznaje przedstawiciel Kongresu. Dostarcza dowody na to, że przy układaniu regulaminu korzystaliśmy z pomocy kancelarii premiera.
>Podtrzymujemy regulamin. Gwarantujemy świadkom poręczenie przez KO.|licencja +l +p KF>KO|Następnego dnia pod naszymi biurami ustawiają się kolejki. Jeszcze przed południem wśród oczekujących rozdajemy deklaracje członkowskie.
*Komisja przed zamknięciem przyjmie jeden wniosek dowodowy.
>Żądamy protokołów z wyboru władz izb.|protokoly -l|Na protokołach widać podpisy pełnomocników, którym Bosak obiecał samodzielność.
>Żądamy rachunków za antenę.|zaliczki G+|Publiczne radio oddaje klubom zaliczki. Przewodniczący kupują za nie dodatkowe godziny.

@19C|15 września|Nieobecni usprawiedliwieni
Braun zwołał przed Pałacem pierwszy od utraty władzy Kongres. Na krzesłach przyklejono nazwiska wszystkich posłów. Przy każdym nazwisku dawny premier odczytuje sposób głosowania nad ustawą o aptekach.
Przy dwudziestym nazwisku przerywa mu nasz poseł. Nigdy nad nią nie głosowaliśmy. Braun prosi go o zajęcie miejsca. Po trzech godzinach siedzi tam już ćwierć klubu.
[stol]Dostaliśmy z Pałacu kopię czwartkowego protokołu. Pod decyzją o wycofaniu projektu widnieje także nasz podpis.
[sroda]Na naszym miejscu w protokole widnieje nazwisko człowieka, który w sierpniu przedstawiał nas jako współzałożycieli PdR.
>Ogłaszamy wszystko, łącznie z warunkami, które sami przyjęliśmy.|ujawniamy -l +s PL>KO|PSL wstrzymuje rozmowy do czasu zabezpieczenia roszczeń gmin. Trzynastu domaga się przywrócenia ustawy do porządku obrad.
>Dochowujemy poufności. Składamy własny projekt tej samej treści.|milczymy +l -s G+|Biuro prezydenta potwierdza uzgodnienie wszystkich artykułów z wyjątkiem daty wejścia w życie. Datę poda w czwartek.
*Przed wieczornym wydaniem możemy uwierzytelnić jeden z dwóch załączników od ludzi Brauna.
>Publikujemy protokoły wyborów, także z okręgów Bosaka.|protokoly -l|Z dokumentów wynika, że władze Kongresu nie uznały wyniku w czterech okręgach, gdzie wygrali narodowcy.
>Publikujemy rachunki szpitali z ugodami.|zaliczki G+|Prezydent natychmiast zarządził wypłaty w swoim biurze. Urzędnikom przy wejściu pomagają wolontariusze PdR.

@20|1 października|Amnestia
Przewodniczący klubu dawnego SLD przysłał nam do poprawienia projekt uchwały o amnestii dla urzędników, którzy wykonywali polecenia w sprawie Kongresu. Obok każdej poprawki prosimy podać liczbę urzędników, którzy w zamian stawią się przed komisją.
Na obu zebraniach naszego klubu puszczano ten sam fragment wystąpienia Donalda Tuska z 4 czerwca 2023 roku. Zwolennicy wysłuchań kończyli na słowach „zadośćuczynienie krzywdom ludzkim”. Przeciwnicy pozwolili mu dokończyć. „I pojednanie między Polakami…”
Na pierwszej liście znalazł się sekretarz naszej gminy. Na drugiej człowiek, który w grudniu prowadził w imieniu Lewicy rejestr odmów. Umieścił go tam własny zarząd.
[pp]Polska Pracująca żąda ochrony dla całych załóg, także tych, które przeprowadzały wybory. W jednej delegacji zasiadają dziś Razem i ludzie Morawieckiego.
[zl]Na wystąpienie w imieniu Zjednoczonej Lewicy załogi wybrały pracownicę podwykonawcy. Pierwsze wezwanie wystawiła ludziom, którzy podpisali jej rekomendację.
[alarmP]Progresywiści żądają osobnych wysłuchań przed jakimkolwiek umorzeniem. Ich organizacje podpisały już wspólną deklarację z lewicą. Do północy czekają na nasze stanowisko.
[!alarmP]Po przesłuchaniach w stoczni progresywiści zgodzili się przyjąć decyzję klubu. Zastrzegli sobie prawo do złożenia zdania odrębnego.
>Każdy przypadek rozpatrzy niezależna komisja przy udziale pokrzywdzonych.|wysluchanie -p -p G-|Trzy urzędy przestały wydawać zaświadczenia. Po raz pierwszy otrzymaliśmy pełny wykaz osób, które odwoływały się bezskutecznie.
>Poręczamy zbiorowe umorzenie za wydanie archiwum. Kończymy wysłuchania.|amnestia +p G+|Akta przekazano w terminie. Przed zamknięciem komisji zgłosiło się jeszcze sto sześć osób. Przesłuchano dwie.
*Oryginał księgi możemy zostawić w jednym miejscu.
>Oddajemy go Senatowi na jawne posiedzenie.|ksiega -l|Marszałkini zapowiedziała odczytanie również podpisów osób, które będą ją rekomendować na premiera.
>Przyjmujemy depozyt u notariuszy do końca roku.|depozyt -k|Otrzymujemy pisemne zobowiązanie nowych świadków. Nazwisk nie wolno nam teraz użyć w Sejmie.

@21|18 października|Pierwsze miejsce
W pierwszych otwartych prawyborach do zarządu okręgu zwyciężyła burmistrzyni, która w grudniu ogłosiła przystąpienie do Kongresu. Wygrała także wśród członków KO. Wojewódzkie władze partii skreśliły ją za przyjęcie pełnomocnictwa od organizacji konkurencyjnej.
[miasta]Do odwołania dołączyła nasze grudniowe pełnomocnictwo dla miast. Podpisy są czytelne.
[centrala]Na pytanie, kto upoważnił ją do udziału, przedstawiła uchwałę własnej rady miejskiej. W grudniu zastrzegliśmy to prawo dla Warszawy.
[kolo]W lutym to miejscowe koło decydowało o losie burmistrza z Siedlec. Skargę na naszą decyzję podpisał jako pierwszy.
[sad]Sąd koleżeński rozpatrzył dziś sprawę burmistrza z Siedlec. Do końca rozprawy pełnomocnik powołany w lutym zdążył wymienić cały zarząd.
[alarmS]Komitety przysłały projekt nowego statutu. W razie rozwiązania miejscowego koła szesnastu posłów zamierza otworzyć własne biuro poselskie.
[!alarmS]Regionalni delegaci dopuszczają miejscową ugodę. Na zmianę statutu nie zebrali jeszcze dosyć podpisów.
>Uznajemy wynik i oddajemy komitetom prawa kół, w tym prawo zatwierdzania umów.|reforma -s -s +l|Do pierwszego głosowania zgłosiło się dziewięć komitetów, które przed rokiem odmówiły kandydowania z naszych list.
>Przywracamy zwyciężczynię w drodze ugody. Członkostwo pozostaje indywidualne.|ugodaS -s KO>PSL|Burmistrzyni obejmuje urząd. Mniejsze miejscowości zastrzegły sobie prawo do wystawienia własnej listy.
>Utrzymujemy skreślenie i rozwiązujemy koło.|rozwiaz +s PSL>KO|Pełnomocnik przejmuje księgi. Lokalu nie zastał. Umowę najmu zawarto z komitetem mieszkańców.
*Do grudnia zdążymy przeprowadzić jedno głosowanie w całym kraju.
>Poddajemy pod głosowanie zgodę na wspólną bezpartyjną kandydatkę.|zgoda -s|Zarządy regionów przyjęły kandydaturę marszałkini. Zastrzegły sobie ostatnie słowo w sprawie gwarancji.
>Głosujemy nad odwołaniem skompromitowanych zarządów.|odnowa -l PS>KO|W połowie powiatów wybrano nowych pełnomocników. Nie posiadają jeszcze upoważnienia do zawarcia umowy.

@22A|11 listopada|Godziny urzędowania
Wydział przepustek Senatu informuje, że od grudnia senatorowie będą korzystali z bocznego wejścia. Główne zarezerwowano dla wycieczek szkolnych i członków Izby Wspólnot. Na razie do godziny szesnastej. Po szesnastej rozpoczynają się obrady Senatu.
[wejsc]Nasi delegaci dostali projekt uchwały o przejęciu prawa zgłaszania kandydatów w okręgach PiS. Wśród wnioskodawców rozpoznali dwóch ludzi, których wybór zakwestionowaliśmy we wrześniu.
[spis]Pod spisem pominiętych obywateli podpisali się także dyrektorzy szkół. Wydział przepustek cofnął zaproszenia dla ich uczniów.
>Wnosimy o powtórkę zjazdów okręgowych PiS na podstawie własnych dowodów.|rewizjaA KO>PS|Przewodniczący Izby musi dopuścić odwołania, jeśli wniesie je uznany uczestnik. Od wyniku zależy mandat trzynastu.
>Zwołujemy jawne posiedzenie Senatu na schodach.|schody KKP>KO|Do wieczora wszystkie komisje mają własne stoły. Możemy zachować otwarty dostęp do obrad nawet po przegranym głosowaniu.
*Miasta zgodzą się pokryć tylko jeden wydatek.
>Finansujemy druk i kolportaż niezależnego dziennika obrad.|dziennik G-|Do zakładów w poniedziałek dotrą oba porządki dzienne.
>Wykupujemy zaległe bony przed zimą.|wykup G+|Właściciele sklepów wydają nam kopie ostatnich rachunków.

@22B|11 listopada|W imieniu wszystkich klubów
Bosak przekazał nam do podpisu nowe porozumienie. Każdy poseł będzie mógł zażądać debaty. Kolejność ustali jednomyślnie konferencja przewodniczących. Jeśli nie będzie zgody, obowiązuje porządek z poprzedniego tygodnia.
W poprzednim tygodniu Sejm wysłuchał informacji premiera i odroczył obrady do przyszłego tygodnia.
[fotel]Nasza przewodnicząca uratowała w październiku dziewięć audycji. Wszystkie dziewięć redakcji prosi o utrzymanie jej stanowiska.
[sluchacze]Rada słuchaczy zaczęła nadawać obrady komisji również po ich formalnym zamknięciu. Złożono wniosek o cofnięcie koncesji.
>Odstępujemy od porozumienia i oddajemy nasz czas niezależnemu kolegium.|kolegium KO>PL|Pierwszy wniosek, który kolegium skierowało do rozpatrzenia, dotyczy odpowiedzialności kierownictwa KO. Trzynastu prosi o spotkanie.
>Zachowujemy weto. Posłuży do wymuszenia debaty nad zmianą rządu.|zakulisowo PL>KO|Bosak wpisał wniosek na grudzień. W zamian podpisaliśmy zgodę na wykreślenie z debaty przedstawicieli organizacji pozaparlamentarnych.
*Na zapasowej częstotliwości rozgłośnia może wykonać jedno zobowiązanie.
>Utrzymujemy nocny program bez poręczeń klubowych.|dziennik G-|W nocy odbędzie się druga debata nad każdym odłożonym wnioskiem.
>Sprzedajemy pasmo na poczet długów regionalnych stacji.|wykup G+|Wszystkie stacje zachowają etaty do wiosny. Program nocny przygotuje centrala.

@22C|11 listopada|Pod jednym sztandarem
Na obchodach Święta Niepodległości zapowiedziano wystąpienia przedstawicieli sześciu środowisk. Gdy skończył pierwszy, orkiestra zagrała hymn. W ciągu poprzedniej nocy pozostałe wystąpienia uzgodniono w Pałacu.
[rata]Banki, którym pokazaliśmy w lipcu harmonogram spłat, sfinansowały przejazd delegatów. Na blankietach zamówienia wydrukowano już nazwę PdR.
[protokoly&unia]Po ogłoszeniu protokołów z izb Braun nie wpuścił na zjazd zwycięskich delegatów Bosaka. W imieniu prezydenta przysłano im wszystkim przepustki na dzisiejszą uroczystość.
[!protokoly]Wśród zaproszonych rozpoznać można dyrektorów szpitali. We wrześniu to my ogłosiliśmy nazwiska tych, którzy najdłużej czekali na wypłatę.
PiS rozważa połączenie z Porozumieniem dla Rzeczypospolitej. Związkowcy proszą nas o ogłoszenie listy podpisów pod umową, która miała ochronić ich przed podobnym losem.
>Ogłaszamy cały dokument. Bierzemy na siebie zobowiązania wobec gmin.|oslonimy G- KO>PS|Delegaci okręgowi mogą teraz postawić własne warunki. Potrzebują jeszcze dowodu, że premier wycofywał projekty na polecenie Pałacu.
>Uznajemy ugody pod patronatem Nawrockiego i zwalniamy miasta z poręczeń.|jednosc G+ PS>KO|Z sali wyprowadzono sztandar. Przewodniczący zjazdu pozostawił godzinę na zgłaszanie sprzeciwów. Nasi kontrahenci muszą zdecydować jeszcze dziś.
*W dyspozycji komisji pozostało archiwum czwartkowych spotkań.
>Wydajemy stenogramy w niezależnym dzienniku sejmowym.|dziennik -l|Po raz pierwszy pod projektem zatrzymanym w czwartek odnaleźliśmy także zdanie odrębne ministra.
>Oddajemy akta bankowi w zamian za wykup pozostałych bonów.|wykup G+|Zobowiązanie biura ugód przechodzi na bank. Tajemnicą bankową objęto też załączniki.

@23|5 grudnia|Podpisy pod wnioskiem
Wniosek o wyrażenie Radzie Ministrów wotum nieufności wpłynął o dziewiątej. Podpisów pod nim od początku mieliśmy dosyć. Głosów wciąż szukamy.
Naszą kandydatką jest bezpartyjna marszałkini Senatu. W maju udzieliła głosu obu delegacjom kolejarzy. Później odmówiła usunięcia z sali przedstawicieli Kongresu. Dzisiaj jedni wypominają jej pierwsze, a drudzy drugie. Dlatego w ogóle z nami rozmawiają.
[A]Ludowcy zastrzegli, że oddadzą głosy tylko za rządem, który dopuści na wysłuchania wszystkie organizacje Izby. Wczoraj jedna z tych organizacji wykluczyła z zebrania naszego radnego.
[B]Najmniejsze kluby żądają zniesienia poręczeń, nawet jeśli stracą na tym nasze rozgłośnie. Największą pulą czasu w kraju wciąż dysponujemy my.
[C]PSL przyniosło do podpisu gwarancję ważności ugód po wygaśnięciu arbitrażu prezydenta. Nie przewidziano górnej granicy poręczenia. Podpiszą się również miasta, które wszystkie długi dawno spłaciły.
[odnowa]Nowi pełnomocnicy przysłali nam czternaście jednobrzmiących zapewnień o poparciu. Wszystkie wymagają jeszcze uchwały regionu.
[ro&!zgoda]Komitety Ruchu Obywatelskiego nie upoważniły dotąd klubu do poparcia kandydatki. Pozostał tydzień na przeprowadzenie nadzwyczajnych zebrań.
>Wykonujemy warunek partnerów przed głosowaniem, na własny koszt.|przed G- KO>PSL|Pierwszy raz nasze poręczenie można wyegzekwować nawet po naszej porażce.
>Wpisujemy zobowiązanie do programu przyszłego gabinetu.|potem PSL>KO|Gdybyśmy przegrali, umowa wygaśnie w dniu głosowania. Część pełnomocników zabiera egzemplarze z powrotem do powiatów.
*Ostatni pociąg specjalny może pojechać tylko w jedną stronę.
>Odwozimy delegatów do okręgów po uchwały zatwierdzające umowę.|mandaty|Zebrania potrwają do rana. Na posiedzenie klubu zostaną już tylko przewodniczący.
>Sprowadzamy do Warszawy przedstawicieli zakładów, żeby poręczyli fundusz.|zalogi|Związkowcy przyjechali z własnym projektem porozumienia. Na odwrocie wymienili dziewięć zakładów, których zobowiązujemy się nie zamykać.

@24|13 grudnia 2028|Za zgodność z oryginałem
W rocznicę zaprzysiężenia rządu Grzegorza Brauna w drukarni sejmowej wydano dwa porządki obrad. W pierwszym na godzinę szesnastą wyznaczono głosowanie nad zmianą rządu. W drugim o tej samej godzinie przewidziano rozpatrzenie wniosku o dopuszczenie do głosowania.
[przed]O dwunastej wpłynęło pierwsze żądanie wykonania naszej gwarancji. Odpowiedzieliśmy, że przecież jeszcze nie głosowaliśmy. Przysłano nam podkreślony ustęp z naszej własnej uchwały. „Przed głosowaniem”.
[potem]Pełnomocnicy partnerów podzielili się na tych, którzy wierzą naszemu podpisowi, i tych, którzy wolą poczekać do jutra. Jutro będzie po głosowaniu.
[A]Przed wejściem do Senatu stoją dwa szeregi porządkowych. Pierwszy wpuszcza na posiedzenie. Drugi sprawdza, czy uczestnik ma prawo z niego wyjść przed ogłoszeniem wyniku Izby.
[B]Marszałek otwiera debatę. W telewizji słychać jeszcze głos realizatora. Na sprzeciw przewidziano siedem sekund. Pierwsze cztery sekundy zajęło wymienienie nazwy naszego klubu.
[C]Premier Wolski przyszedł do Sejmu bez teczki. Nawrocki jest na uroczystościach rocznicowych. W czasie przerwy sześć klubów wnosi o telefoniczne uzgodnienie z prezydentem długości przerwy.
[gdansk]Dziewięcioro z Wybrzeża przedłożyło kartkę ze stycznia. Pod nią są podpisy z trzech klubów. Wszyscy przyszli sprawdzić, czyje podpisy były coś warte.
Tuż przed głosowaniem kandydatka daje nam do wyboru dwa brzmienia ostatniego ustępu. Oba dopuszczają natychmiastową zmianę rządu. Tylko jeden zobowiązuje ją do uzyskania ponownej zgody na dalsze rządzenie.
>Ograniczamy mandat do przywrócenia jawnych obrad. Za sto dni ponownie poprosimy Sejm o zaufanie.|sto|Marszałkini przyjmuje warunek. Przewodniczący KO oddaje sekretarzowi listę proponowanych ministrów z przekreślonym nagłówkiem „do końca kadencji”.
>Bierzemy odpowiedzialność do końca kadencji z prawem utrzymania zawartych układów.|pelny|W umowie pozostają wszystkie uzgodnione stanowiska i poręczenia. Na żądanie klubów marszałek odczytuje jeszcze raz wyjątki od jawności obrad.
`;

// Każdej grupie przypisujemy stałą liczbę osób i oddzielnie zmienną przynależność.
// Poparcie jest roboczą prognozą w dziesiątych częściach punktu, zawsze sumuje się do 100%.
const parties={
 KO:['KO','#ff994b'],PS:['PiS','#1A2973'],KF:['Konfederacja','#acafff'],KKP:['Konfederacja Korony Polskiej','#efb845'],NL:['Nowa Lewica','#ff7779'],PSL:['PSL','#6ad87c'],PL:['Polska 2050','#ffe360'],R:['Razem','#ff96d9'],
 RP:['Rozwój Plus','#97d8ff'],UN:['Unia Narodowa','#d8be79'],NN:['Nowa Nadzieja','#00B9DC'],RN:['Ruch Narodowy','#0B6037'],PP:['Polska Pracująca','#f0a3fe'],ZL:['Zjednoczona Lewica','#fd6475'],CH:['Chrześcijańska Demokracja','#ecdfbf'],POt:['Polska Otwarta','#9bdefb'],WD:['Wolni Demokraci','#66dcff'],PaP:['Partia Postępu','#ff88bc'],RO:['Ruch Obywatelski','#ffc288'],SR:['Samorządna Rzeczpospolita','#77edd4'],PdR:['PdR','#BFC8CC'],N:['Niezrzeszeni','#b0b6c7'],inni:['Pozostali','#aaaebc']
};
const frakcje={l:'Liberałowie',p:'Progresywiści',k:'Konserwatyści',s:'Samorządowcy'};
const daty=['grudzień 2027','styczeń','luty','marzec','kwiecień','maj','czerwiec','lipiec','sierpień','wrzesień','październik','listopad','grudzień'];
const rywale={A:'Braun',B:'Bosak',C:'Wolski • Pałac'};
const scenes={};
for(const block of zapis.trim().split(/\n\n+/)){
  const [entry,...lines]=block.split('\n'),[key,date,title]=entry.slice(1).split('|');
  const sc={key,date,title,text:[],steps:[{prompt:'',options:[]}]};
  for(const line of lines){
    if(line.startsWith('*'))sc.steps.push({prompt:line.slice(1),options:[]});
    else if(line.startsWith('>')){
      const [text,fx,reply]=line.slice(1).split('|');
      const [flag,...changes]=fx.split(' ');
      sc.steps.at(-1).options.push({text,flag,changes,reply});
    }else{
      const [,when='',text]=line.match(/^(?:\[([^\]]+)\])?(.*)$/);
      sc.text.push({when,text});
    }
  }
  if(scenes[key]||!title||sc.steps.some(step=>step.options.length<2))throw Error(key);
  scenes[key]=sc;
}
function fresh(){
  return {t:1,step:0,meeting:false,ready:{},peace:{},deals:{},f:{},n:{l:1,p:1,s:1,k:1},g:0,club:{},poll:{KO:287,PS:264,KF:110,KKP:101,NL:65,PSL:59,PL:52,R:51,inni:11},log:[],votes:[],route:'',history:[]};
}
// Rozłączne grupy posłów. Dziewięcioro znad morza nie należy do żadnej grupy odchodzącej.
const units={ko:[70,'KO'],gd:[9,'KO'],lib:[15,'KO'],prog:[15,'KO'],ch:[20,'KO'],sam:[16,'KO'],prez:[112,'PS'],trz:[13,'PS'],mor:[9,'PS'],bos:[26,'KF'],men:[30,'KF'],bra:[31,'KKP'],izb:[14,'KKP'],kat:[7,'KKP'],nl:[25,'NL'],raz:[14,'R'],psl:[20,'PSL'],pl:[14,'PL']};
const party=(s,u)=>s.club[u]||units[u][1];
function seats(s){
  const out={};
  for(const [u,[n]] of Object.entries(units)){const k=party(s,u);out[k]=(out[k]||0)+n}
  return out;
}
function move(s,ids,to){
  for(const u of ids.split(' ')){
    const from=party(s,u);
    if(from===to)continue;
    const n=seats(s)[from],p=Math.round((s.poll[from]||0)*units[u][0]/n);
    s.poll[from]-=p;
    s.poll[to]=(s.poll[to]||0)+p;
    s.club[u]=to;
  }
}
function gain(s,from,to,amount=6){
  if(from===to)return;
  const n=Math.min(s.poll[from]||0,amount);
  s.poll[from]-=n;
  s.poll[to]=(s.poll[to]||0)+n;
}
function shift(s,token){
  const [a,b]=token.split('>');
  const owner=k=>party(s,({KO:'ko',KKP:'bra',KF:'bos',PS:'prez',NL:'nl',R:'raz',PL:'pl',PSL:'psl'})[k]);
  if(b) gain(s,owner(a),owner(b));
  else if(token[0]==='G')s.g=Math.max(-4,Math.min(4,s.g+(token[1]==='+'?1:-1)));
  else {
    const k=token[1];
    if(s.n[k]!==null)s.n[k]=Math.max(0,Math.min(6,s.n[k]+(token[0]==='+'?1:-1)));
  }
}
function message(s,t){s.log.push(t)}
function vote(s,label,rows){
  const total=Object.values(rows).reduce((a,b)=>a+b,0);
  s.votes.push({label,rows,total});
  return total;
}
function at(s){const id=String(s.t).padStart(2,'0');return scenes[id+s.route]||scenes[id]}
function matches(s,when){return !when||when.split('&').every(w=>w.startsWith('!')?!s.f[w.slice(1)]:!!s.f[w])}
function beforeEvent(s){
  return {g:s.g,n:{...s.n},f:{...s.f},clubs:seats(s)};
}
function startTurn(s){
  s.beforeEvent=beforeEvent(s);
  const f=s.f;
  if(s.t===1)vote(s,'14 XII • wotum zaufania',{PiS:134,Konfederacja:56,'Konfederacja Korony Polskiej':52});
  if([6,10,14,18,22].includes(s.t)){
    const ruling=party(s,s.route==='C'?'kat':s.route==='B'?'bos':'bra');
    if(s.g!==0){
      const trend=s.g>0;
      gain(s,trend?party(s,'ko'):ruling,trend?ruling:party(s,'ko'),Math.min(12,3*Math.abs(s.g)));
      message(s,trend?'Kolejne zakłady przyjmują zamówienia. W sondażu zyskuje obóz rządowy.':'Przestoje odbierają głosy rządzącym. W okręgach przemysłowych zyskujemy my.');
    }
  }
  if(s.t===6&&f.gdansk&&f.huta)shift(s,'G-');
  if(s.t===7&&f.fundusz){move(s,'mor','RP');f.rp=true}
  if(s.t===11){
    f.unia=f.cech&&!!(f.wolnosc||f.zjazd);
    if(f.unia){move(s,'bos bra izb kat','UN');move(s,'men','NN')}
  }
  if(s.t===12){
    const trz=!!(f.krotka||f.cech);
    f.minister=vote(s,'4 VI • za odwołaniem ministra',{'Pięć klubów':218,'Związkowcy z PiS':trz?13:12})>=231;
    if(f.minister)gain(s,'KKP' in seats(s)?'KKP':'UN','KO');
    if(f.tajnie)shift(s,'+l');
  }
  if(s.t===14){
    // Dwa alternatywne rachunki. Ludowcy podpisują tylko jeden wniosek.
    const dziewiec=(!f.rp||f.rachunki||s.g>=0)?9:0;
    const baza={'PiS bez dziewięciu':125,'Grupa Morawieckiego':dziewiec,'Ludzie Mentzena':30};
    const bOk=!!(f.cech&&f.akta&&(f.minister||f.lista));
    const cOk=!!(f.palac&&f.antena);
    const ludB=bOk&&(!cOk||f.lokalne);
    const ludC=cOk&&(!bOk||f.kraj);
    const b=vote(s,'27 VI • deklaracje dla Bosaka',{...baza,'Ruch Narodowy':26,'Stowarzyszenia Brauna':bOk?21:0,PSL:ludB?20:0});
    const c=vote(s,'27 VI • deklaracje dla Wolskiego',{...baza,'Ruch Narodowy':26,'Katoliccy związkowcy':cOk?7:0,'Polska 2050':cOk?14:0,PSL:ludC?20:0});
    s.route=b>=231?'B':c>=231?'C':'A';f[s.route]=true;
    message(s,'Pod wnioskiem Bosaka zadeklarowano '+b+' głosów, pod wnioskiem Wolskiego '+c+'. '+(ludB?'Ludowcy wybrali poręczenie powiatowe.':ludC?'Ludowcy wybrali ogólnokrajową gwarancję.':'PSL nie podpisało żadnego wniosku.')+(dziewiec?'':' Dziewięciu odmawia po załamaniu zamówień. Bez rachunków nikt nie potrafi zagwarantować im wznowienia wypłat.'));
    if(f.rp&&f.fachowcy){
      f.pp=true;move(s,'mor raz','PP');
      message(s,'Polska Pracująca. Odmówiliśmy załogom głosu w radzie funduszu. Razem i Rozwój Plus uchwaliły wspólny statut. W zamian za udział pracowników w radzie Razem zgadza się na publiczne inwestycje w prywatnych zakładach. Nowy klub liczy 23 posłów.');
    }else if(f.bilet&&f.trwala&&f.wylacznosc){
      f.zl=true;move(s,'nl raz','ZL');
      message(s,'Zjednoczona Lewica. Wspólny protest przeciw poświęceniu kopalni kończy się dwoma uchwałami zjazdów. Nowa Lewica oddaje ludziom podwykonawców część nominacji w okręgach. Razem po raz pierwszy przyjmuje odpowiedzialność za wspólny gabinet. Mają 39 mandatów.');
    }
  }
  const alert={16:'l',18:'k',20:'p',21:'s'}[s.t];
  if(alert)f['alarm'+alert.toUpperCase()]=s.n[alert]>=3;
  if(s.t===17&&f.C){move(s,'kat','PdR');f.pdr=true}
  if(s.t===23)coalition(s);
}
function depart(s,k,u,to){
  s.n[k]=null;move(s,u,to);
  message(s,advisors[k].name+' opuszcza grono doradców.'+(s.deals[k]?' Wygasa również porozumienie wynegocjowane przez tę frakcję.':''));
}
function after(s){
  s.beforeEvent=beforeEvent(s);
  const f=s.f;
  if(s.t===16){
    const zyje=!!(f.radio||f.poradnia||f.osobno);
    f.lib=!!(f.alarmL&&f.zarzadL);
    if(f.lib){
      if(zyje){
        depart(s,'l','lib','PL');f.otwarta=true;
        message(s,'Piętnastu liberałów przeniosło się z KO do Polski 2050. Z ich składek opłacono biura do wiosny. Rokowania z PSL odwołano. Na jesienny zjazd skierowano wniosek o zmianę nazwy.');
      }else{
        move(s,'pl','N');depart(s,'l','lib','WD');f.wd=true;
        message(s,'Ostatnie koło Polski 2050 rozwiązano tydzień przed rozłamem u nas. Czternastu posłów pozostaje bez klubu. Piętnastu naszych liberałów zakłada z wolontariuszami Wolnych Demokratów.');
      }
    }else if(f.duet&&f.weto){
      f.td=true;message(s,'Trzecia Droga wraca jako federacja. PSL i Polska 2050 zachowują własne kluby. W sprawie następnego rządu muszą przedstawić dwie zgodne uchwały.');
    }else if(!zyje){
      move(s,'pl','N');f.rozpadPL=true;message(s,'Polska 2050 rozwiązała struktury. Czternastu posłów oddało klubowe pieczęcie. Każdy zachowuje mandat.');
    }else if(f.osobno&&f.czlonkowie){
      f.otwarta=true;message(s,'Wolontariusze uzyskali prawo zatwierdzania umów. Jesienią poddadzą pod głosowanie nowy statut Polski 2050.');
    }else message(s,'Oba kluby centrum zachowują odrębność. Odpowiedź jednego przestała wiązać drugi.');
  }
  if(s.t===18){
    if(f.alarmK&&f.odsuniecie){
      f.chd=true;depart(s,'k','ch','CH');
      message(s,'Chrześcijańska Demokracja. Dwudziestu posłów odchodzi z KO. Na pierwszym zebraniu chadecy powierzyli reprezentację katolickich kolejarzy bezwyznaniowej dyżurnej, której mandatu nie uznaliśmy.');
    }else if(f.teresa)message(s,'Konserwatyści pozostają w KO. Proboszcz wycofał rezerwację sali na zjazd założycielski nowej partii.');
  }
  if(s.t===19&&f.otwarta){move(s,'pl','POt');if(f.lib)move(s,'lib','POt');message(s,'Polska Otwarta. Delegaci dawnej Polski 2050 uchwalili zmianę nazwy. Zachowują wszystkie mandaty i umowy. Zgody na tajny załącznik już od nich nie dostaniemy.')}
  if(s.t===20&&f.alarmP&&f.amnestia){
    f.post=true;
    if(f.zl){depart(s,'p','prog','ZL');message(s,'Piętnastu progresywistów przenosi się do Zjednoczonej Lewicy. Nowa Lewica nie istnieje już oddzielnie. Załogi żądają przywrócenia wysłuchań.')}
    else{depart(s,'p','prog','PaP');move(s,'nl','PaP');message(s,'Partia Postępu. Po odejściu piętnastu progresywistów z KO zjazd Nowej Lewicy przyjął wspólny statut. Pierwsze wezwanie na publiczne wysłuchanie otrzymał jeden z założycieli nowej partii.')}
  }
  if(s.t===21){
    if(f.reforma){
      f.ro=true;
      for(const u in units)if(party(s,u)==='KO')move(s,u,'RO');
      message(s,'Ruch Obywatelski. Na pierwszym zjeździe po reformie wybrano ponownie Donalda Tuska. W następnym głosowaniu odrzucono jego wniosek o prawo samodzielnego zawierania umów. Komitety zatwierdzą kandydaturę w osobnym głosowaniu.');
    }else if(f.alarmS&&f.rozwiaz){
      f.sr=true;depart(s,'s','sam','SR');message(s,'Samorządna Rzeczpospolita. Do biura komitetów przeszło szesnastu posłów. Pierwsze prawo weta otrzymały gminy poniżej dziesięciu tysięcy mieszkańców.');
    }else message(s,'Wojewódzki zarząd zachował strukturę KO. Komitety będą rozmawiały z nami osobno.');
  }
}

function coalition(s){
  const f=s.f;
  if(f.C){
    const join=(u,who,why)=>{move(s,u,'PdR');message(s,who+' w PdR. '+why)};
    if(!f.otwarta&&!f.td&&party(s,'pl')==='PL'&&f.patronat)
      join('pl','Polska 2050','Po oddaniu rady wierzycieli Pałacowi ostatni mediatorzy zagłosowali za zjednoczeniem. Zachowano ich niedzielny kwadrans.');
    if(f.td&&f.patronat){f.td=false;f.koniecTD=true;message(s,'PSL odmówiło podpisu pod wnioskiem o zjednoczenie centrum z Pałacem. Oba zjazdy wypowiadają federację. Polska 2050 zachowuje tym razem własną organizację.')}
    if(f.chd&&f.parafie&&f.patronat)
      join('ch','Chrześcijańska Demokracja','Prezydent wyegzekwował uznanie wyboru delegatki. Związkowcy przyjęli gwarancję Kancelarii za podstawę wspólnego statutu.');
    if(f.rp&&!f.pp&&f.przemysl)
      join('mor','Rozwój Plus','Wykonanie zamówień przez gabinet Wolskiego przekonało zjazd do wspólnego programu gospodarczego.');
    if(f.unia&&f.protokoly){
      move(s,'bra izb','KKP');f.rozpadUN=true;
      if(f.jednosc)join('bos','Ruch Narodowy','Bosak wyprowadza z Unii Narodowej 26 posłów. Prezydent honoruje odrzucone przez Brauna mandaty delegatów. Braun odbudowuje Konfederację Korony Polskiej z pozostałych 45 posłów.');
      else{move(s,'bos','RN');message(s,'Unia Narodowa pękła. Ujawnienie dokumentów pozbawiło prezydenta wyłączności na uznawanie mandatów. Ruch Narodowy pozostaje osobno. Braun odzyskuje szyld Konfederacji Korony Polskiej.')}
    }
    if(f.jednosc&&f.milczymy&&f.patronat){
      join('prez trz'+(!f.rp?' mor':''),'PiS','W głosowaniu nad rozwiązaniem partii związkowcy zażądali dowodu, że prezydent wstrzymywał prace Sejmu. Sami zobowiązaliśmy się go nie okazywać. Przewodniczący zamknął dyskusję.');
    }else message(s,'PiS odłożyło decyzję o samorozwiązaniu. Po raz pierwszy o zachowanie własnej partii zabiegali ci, którzy w czerwcu negocjowali z nami odwołanie ministra.');
    if(f.sr&&f.patronat){f.srP=true;message(s,'Samorządna Rzeczpospolita przyjmuje ofertę współpracy wyborczej z PdR. Zachowuje własnych posłów i stawia warunek ochrony gmin.')}
    if(f.jednosc&&!f.td){f.pslP=true;message(s,'PSL podpisuje umowę o wspólnej liście z PdR. Posłowie pozostają w swoim klubie. Do zmiany rządu zażądają wykonania ugód z góry.')}
    message(s,'PdR ma '+seats(s).PdR+' mandatów we własnym klubie. Posłów partnerów wspólnej listy liczymy oddzielnie.');
  }
  if(f.A)f.trzynastu=!!(f.hala||(f.wejsc&&f.rewizjaA&&(f.cech||f.lista||f.dowod)));
  if(f.B)f.trzynastu=!!(f.kolegium||(f.goscie&&f.komisja)||(f.goscie&&f.dowod));
  if(f.C)f.trzynastu=!!(party(s,'trz')==='PS'&&f.oslonimy&&((f.ujawniamy&&(f.stol||f.slad||f.dowod||f.teresa))||(f.sroda&&f.dziennik)));
  message(s,f.trzynastu?'Trzynastu posłów związkowych uzyskało zgodę na rozmowy o nowym premierze. W grudniu zażądają ograniczenia pełnomocnictw albo jawności podpisanej umowy.':'Nie uzyskaliśmy wspólnej deklaracji trzynastu. W Sejmie szukamy innych głosów.');
}
function forecast(s,short){
  const f=s.f;
  const lud=!!(guaranteed(s,'s')||f.przed||(!f.pslP&&!f.ujawniamy&&(f.miasta||f.gminy||f.spoldzielcy||f.hala)));
  const air=!!(f.przed||(f.B?f.kolegium:(f.osobno||f.radio||f.poradnia)));
  const bilateral=!f.td||(lud&&air);
  const review=!!(f.wysluchanie||f.ksiega);
  const local=!!(!f.ro||f.zgoda||f.mandaty);
  const industrial=!!(f.zalogi||f.przemysl||(f.wykup&&s.g>=0));
  const accord=!!(!f.gdansk||f.zwloka||f.zalogi);
  const open=!!(guaranteed(s,'l')||f.jawnie||f.oferty||f.ksiega);
  const left=!!(guaranteed(s,'p')||f.teresa||f.podwykonawcy||review);
  const votes=[],ledger={};
  const add=(id,yes,reason)=>{
    const u=party(s,id),n=units[id][0];
    const label=parties[u][0];
    if(u==='PdR') {yes=false;reason='Zjazd przyjął program urzędującego gabinetu.'}
    votes.push({id,u,n,yes:!!yes,reason});
    if(yes)ledger[label]=(ledger[label]||0)+n;
  };
  add('ko',local,'Komitety Ruchu wymagają ratyfikacji w październiku lub grudniu.');
  add('gd',local&&accord,'Wybrzeże żąda wykonania paktu albo nowej gwarancji od załóg.');
  add('lib',f.lib?(open&&air):local,f.lib?'Liberałowie poza KO wymagają jawności i niezależnej anteny.':'Mandat partii gracza.');
  add('sam',f.sr?(f.przed&&(!f.srP||f.mandaty)):local,f.sr?'Wykonanie gwarancji i, przy pakcie z PdR, zgody z okręgów.':'Mandat partii gracza.');
  add('ch',f.chd?(f.parafie&&f.przed&&short):local,f.chd?'Protokół u związkowców, gwarancja z góry i sto dni.':'Mandat partii gracza.');
  add('prog',f.post?review&&(!f.zl||left):local,f.post?'Powrót do jawnego rozliczenia.':'Mandat partii gracza.');
  add('nl',f.post?review&&(!f.zl||left):!f.zl||left,'Partia Postępu wymaga jawnego rozliczenia, zjednoczona lewica także reprezentacji załóg.');
  add('raz',f.pp?industrial&&left:(left&&(!f.zl||!f.post||review)),'Reprezentacja załóg. Po połączeniu obowiązuje też warunek partnera.');
  add('psl',lud&&bilateral,'Gwarancja dla gmin. W federacji obowiązuje drugie weto.');
  add('pl',air&&bilateral&&(!f.lib||open)&&(party(s,'pl')!=='N'||f.mandaty),'Dostęp do anteny. Po rozpadzie wymagane uchwały okręgów, po przyjęciu liberałów jawność.');
  add('trz',f.trzynastu&&(short||open),'Jesienny mandat trzynastu i sto dni lub jawna umowa.');
  add('mor',f.pp?industrial&&left:!!(f.rp&&industrial&&!short),'Polska Pracująca wymaga poręczeń i reprezentacji załóg. Samodzielny Rozwój Plus chce pełnej kadencji i finansowania.');
  add('men',f.unia&&f.wolnosc&&short&&f.przed&&s.poll[party(s,'ko')]>=280&&s.g>=0,'Nowa Nadzieja poprze krótki mandat, jeśli izby są dobrowolne, gwarancja wykonana, gospodarka stabilna i partia gracza ma co najmniej 28%.');
  add('kat',!f.C&&f.teresa&&(f.parafie||guaranteed(s,'k'))&&short,'Sto dni, uznanie Wójcik i protokół w parafiach lub poręczenie konserwatystów.');
  add('izb',f.A&&f.wejsc&&f.protokoly&&f.rewizjaA&&short,'Przeciw Braunowi po skutecznym zakwestionowaniu protokołów od środka.');
  add('bos',false,'Środowisko Bosaka zgłasza własne warunki ustrojowe.');
  add('bra',false,'Pozostają przy programie Izby.');
  add('prez',false,'Zarząd odmawia głosowania za kandydatką KO.');
  return {votes,ledger,total:votes.reduce((a,v)=>a+(v.yes?v.n:0),0),local,accord};
}
function finish(s){
  const f=s.f,v=forecast(s,!!f.sto);
  const n=vote(s,'13 XII • za zmianą premiera',v.ledger);
  f.win=n>=231;f.obrona=!!(f.dziennik||f.schody||f.kolegium||f.ujawniamy);
  f.waska=!!(f.pelny||!f.przed||!v.accord||s.g<=-3);
  s.end=s.route+(f.win?(f.waska?2:1):(f.obrona?3:4));
  s.final=v;
}
// Fikcyjne role w kampanii. Mała litera oznacza mediację, wielka porozumienie,
// a–d wystąpienie publiczne. Myślnik przepuszcza termin, ~ otwiera naradę.
const advisors={
 l:{name:'Janusz Lewandowski',photo:'lewandowski',color:'#94cee7',press:'a',
    deal:'Otworzyć księgi kampanii',detail:'Kluby poznają nazwiska poręczycieli. Przy grudniowym głosowaniu spełnimy warunek jawności umowy.',
    report:'W czytelni sejmowej wyłożono księgi wraz z podpisami poręczycieli. Pierwsze kopie zamówili posłowie PiS.',
    tour:'Spotkanie z przedsiębiorcami',peace:'Oddać kołom kontrolę nad składkami',reply:'Po raz pierwszy od wyborów okręgi zatwierdzą nasze rachunki przed wpłatą składki.'},
 p:{name:'Barbara Nowacka',photo:'nowacka-2024',color:'#e4a1bf',press:'b',
    deal:'Zwołać rady pracowników',detail:'Razem i lewica uznają, że załogi mają reprezentację. Pozostałe warunki poparcia nadal obowiązują.',
    report:'Do stołu dopuszczono pracowników podwykonawców. Na wspólnej liście delegatów znalazło się jedenaście nazwisk spoza central związkowych.',
    tour:'Otwarta debata w szkołach',peace:'Dopuścić głos młodzieżówek',reply:'Młodzieżówki uzyskały prawo zgłaszania poprawek. Pierwszą przyjęto głosami starszej części klubu.'},
 k:{name:'Radosław Sikorski',photo:'sikorski',color:'#b8b2ec',press:'c',
    deal:'Uzyskać poręczenie dla delegatki',detail:'Przy krótkim mandacie siedmiu katolickich związkowców poprze nas po uznaniu Wójcik, nawet bez protokołu w parafiach. Układ nie wiąże PdR.',
    report:'Siedem podpisów pod poręczeniem trafiło do sekretariatu Senatu. Związkowcy zastrzegli, że gwarantują jedynie sto dni.',
    tour:'Debata o bezpieczeństwie kraju',peace:'Zwolnić koła z dyscypliny w sprawach sumienia',reply:'Wspólne stanowisko przyjęto z trzema zdaniami odrębnymi. Wszystkie wydrukujemy w biuletynie.'},
 s:{name:'Rafał Trzaskowski',photo:'trzaskowski',color:'#90cda5',press:'d',
    deal:'Zebrać gwarancje miast dla gmin',detail:'W grudniu PSL uzna poręczenie miast. Jeśli odrodzi się Trzecia Droga, nadal potrzebujemy zgody jej drugiego klubu.',
    report:'Miasta zgodziły się ręczyć także za gminy z wójtem spoza opozycji. Ludowcy przyjęli wykaz bez poprawek.',
    tour:'Objazd miast powiatowych',peace:'Przekazać kołom wybór pełnomocników',reply:'W siedmiu powiatach nasi pełnomocnicy przegrali głosowanie. W pozostałych przestano zbierać podpisy pod żądaniem zjazdu.'}
};
const retained=(s,k)=>s.n[k]!==null;
const guaranteed=(s,k)=>!!s.deals[k]&&retained(s,k);
function duties(s,k){
  if(!s.meeting||!Object.hasOwn(advisors,k)||!retained(s,k))return [];
  const a=advisors[k],busy=s.ready[k]>s.t?'Powrót po turze '+s.ready[k]:'';
  const half=s.t<=13?1:2;
  const exhausted=s.n[k]>=6?'Frakcja żąda najpierw ustępstw.':'';
  return [
    {id:k.toUpperCase(),name:a.deal,desc:a.detail+' Niezadowolenie frakcji wzrośnie.',blocked:busy||(s.deals[k]?'Porozumienie już zawarte.':k==='k'&&s.f.C?'Związkowcy związali się z Pałacem.':k==='k'&&s.t>=18&&!s.f.teresa?'Klub odrzucił mandat Wójcik.':exhausted)},
    {id:k,name:a.peace,desc:'Niezadowolenie spadnie o jeden stopień. Jedna ugoda na frakcję przed sukcesją i jedna po niej.',blocked:busy||(s.peace[k]===half?'Ugoda w tym półroczu już zawarta.':!s.n[k]?'Brak sporu do rozstrzygnięcia.':'')},
    {id:a.press,name:a.tour,desc:'Przejmiemy do 0,3 pkt proc. poparcia od partii premiera. Niezadowolenie frakcji wzrośnie.',blocked:busy||exhausted}
  ];
}
function recess(s,order){
  if(!s.meeting)throw Error('Poza naradą');
  if(order!=='-'){
    const k=Object.keys(advisors).find(k=>duties(s,k).some(d=>d.id===order&&!d.blocked));
    if(!k)throw Error('Niedostępne zlecenie');
    const a=advisors[k];
    s.ready[k]=s.t+3;
    if(order===k){
      s.peace[k]=s.t<=13?1:2;shift(s,'-'+k);message(s,a.reply);
    }else{
      shift(s,'+'+k);
      if(order===a.press){
        const mine=party(s,'ko'),before=s.poll[mine];
        gain(s,party(s,s.route==='C'?'kat':s.route==='B'?'bos':'bra'),mine,3);
        message(s,a.tour+'. Poparcie dla '+parties[mine][0]+' wzrosło o '+((s.poll[mine]-before)/10).toFixed(1).replace('.',',')+' pkt proc. Okręgi domagają się zwrotu kosztów.');
      }else{
        s.deals[k]=true;message(s,a.report);
      }
    }
  }
  s.meeting=false;s.t++;s.step=0;startTurn(s);
}
function decide(s,i,order='-'){
  if(s.meeting||s.end)throw Error('Brak aktywnej sceny');
  const sc=at(s),o=sc.steps[s.step].options[i];
  s.log=[];s.votes=[];s.history.push(i);
  s.f[o.flag]=true;
  o.changes.forEach(token=>shift(s,token));
  message(s,o.reply);
  if(s.t===13&&s.step===0){
    const f=s.f;
    if(f.cech&&f.akta&&(f.minister||f.lista))message(s,'Bosak zebrał już dwudziestu jeden posłów z obozu Brauna. Do porozumienia brakuje mu ludowców i pewności co do głosów ludzi Morawieckiego.');
    else message(s,'Bosakowi nie udało się zebrać wspólnej delegacji poszkodowanych stowarzyszeń. Jego wniosek pozostanie w kancelarii.');
    if(f.palac&&f.antena)message(s,'Polska 2050 zgłasza gotowość poparcia Jana Wolskiego z biura ugód. Z siedmioma katolickimi związkowcami ma dla Pałacu tyle głosów, ile trzeba odebrać Braunowi.');
    else message(s,'Polska 2050 nie uznała gwarancji prezydenta. Bez jej czternastu posłów kandydat Pałacu nie dostanie większości.');
    if(f.rp&&s.g<0&&!f.rachunki)message(s,'Rozwój Plus odmawia obu delegacjom. Odkąd kredyt stanął, dziewięciu domaga się wglądu do rachunków, których nie wynieśliśmy z komisji.');
  }
  if(++s.step===sc.steps.length){
    after(s);
    if(s.t===24) finish(s);
    else {
      s.meeting=true;s.step=0;
      if(order!=='~')recess(s,order);
    }
  }
  return s;
}
// Stare odnośniki składają się z samych cyfr i pomijają narady.
function readGame(path){
  const s=run(),journal=[];
  if(path.length>70)return null;
  for(let i=0;i<path.length;){
    const sc=at(s),x=path[i],o=sc.steps[s.step]?.options[x];
    if(s.end||s.meeting||!o||!/[012]/.test(x))return null;
    journal.push([path.slice(0,i),sc.key+(s.step?'b':'a'),o.text]);
    decide(s,+x,'~');i++;
    if(!s.meeting)continue;
    const token=path[i];
    if(token==='~')return i+1===path.length?{s,journal}:null;
    if(!token||/[012]/.test(token)){recess(s,'-');continue}
    const duty=Object.keys(advisors).flatMap(k=>duties(s,k)).find(d=>d.id===token&&!d.blocked);
    if(!duty&&token!=='-')return null;
    journal.push([path.slice(0,i)+'~','Narada '+s.t,duty?.name||'Bez zlecenia']);
    s.log=[];recess(s,token);i++;
  }
  return {s,journal};
}
function run(path=[]){
  const s=fresh();startTurn(s);
  for(const i of path)decide(s,i);
  return s;
}

const endings={
 A1:['Drugie czytanie','Zaraz po ogłoszeniu wyniku do marszałkini zwrócił się przewodniczący Izby Wspólnot. Chciał wiedzieć, czy przedstawicieli zrzeszeń obejmuje nasza obietnica publicznego wysłuchania.','Otrzymał numer pierwszy. Od stycznia ubiegał się o ten numer dla Izby. Dostał go jako przedstawiciel własnego cechu.'],
 A2:['Izba przejściowa','Po głosowaniu premier oddał do dyspozycji następczyni wszystkich członków swojego gabinetu. Władze Izby wybrano oddzielnie. Ich kadencja upłynie za trzy lata.','Delegacja, której zawdzięczamy większość, uzależniła podpis pod protokołem od pozostawienia biura Izby. Pierwsze posiedzenie poświęci kontroli naszych zobowiązań.'],
 A3:['Senat na schodach','O szesnastej odczytano wynik. Rząd pozostaje. Wieczorem na schodach Senatu delegaci Kongresu rozdawali pierwszy numer własnego pisma. Całą stronę tytułową zajmował protest przeciw uchwale ich prezydium.','Zamówienie na następny numer złożyło piętnaście straży pożarnych. W zeszłym tygodniu wszystkie głosowały za projektem Brauna.'],
 A4:['Z urzędu','Na pamiątkę pierwszej rocznicy rządu premier oddał do użytku obywateli galerię Izby Wspólnot. Wejście jest bezpłatne. Każda organizacja może wystawić dwie przepustki.','Nasza delegacja czeka na decyzję w sprawie zaliczenia partii politycznych do organizacji. Termin na wniesienie sprzeciwu upłynął wczoraj.'],
 B1:['Czas wolny','Po odczytaniu wyniku Bosak skorzystał z prawa do odpowiedzi. Regulamin przewidywał jeszcze siedem sekund. Kolegium słuchaczy oddało mu resztę wieczoru.','W pierwszej godzinie zażądał od nas wywiązania się z zapowiedzi ponownego głosowania za sto dni. Sekretariat wyznaczył termin w trakcie audycji.'],
 B2:['Według starszeństwa','Nową większość połączyła zgoda na odwołanie premiera. Regulamin konferencji klubów można zmienić tylko jednomyślnie. Bosak objął przewodnictwo jednego z klubów.','Pierwsza prośba o głos po ogłoszeniu wyniku przyszła od człowieka, któremu w lipcu tak uprzejmie wyjaśnialiśmy, do kogo należy się zwrócić.'],
 B3:['Po zamknięciu obrad','Wniosek upadł. Premier podziękował klubom za zgodny udział w rozwiązaniu sporu. Spiker pożegnał słuchaczy i przekazał antenę do studia regionalnego.','W studiu odczytano wszystkie wystąpienia, na które nie wystarczyło czasu w Sejmie. O drugiej nad ranem wśród autorów znalazł się pierwszy poseł obozu rządowego.'],
 B4:['Przez aklamację','Na wniosek premiera kluby postanowiły upamiętnić ocalenie parlamentaryzmu minutą ciszy. Przewodniczący naszej delegacji zgłosił sprzeciw.','Do protokołu wpłynęło sprostowanie, że w trakcie minuty ciszy żaden z klubów nie skorzystał z prawa zabrania głosu. Przyjęto je bez dyskusji.'],
 C1:['Ostatni czwartek','Kiedy padł wynik, sekretarz prezydenta poprosił marszałkinię o podanie godziny jutrzejszego spotkania. Odpowiedziała, że zacznie o dziewiątej. Na galerii wystarczy miejsc.','Pierwszą sprawę skierowano do rozpatrzenia według nazwisk. Spółdzielnia z najmniejszej gminy w kraju wygrała z miastem, którego prezydent kierował naszą kampanią.'],
 C2:['Umowy zostają','Jan Wolski złożył gratulacje. Banki złożyły do akt umowę, na podstawie której zmiana dłużnika wymaga pisemnego potwierdzenia przez gwaranta.','Kandydata na premiera wybierał dziś Sejm. Skład delegacji na jutrzejsze rozmowy o wypłatach podała jak zwykle kancelaria prezydenta.'],
 C3:['Zdanie odrębne','Po przegranym głosowaniu dostaliśmy z Pałacu uzupełniony protokół czwartkowego spotkania. Po raz pierwszy wydrukowano pod nim także nazwiska przeciwników prezydenta.','Wydawnictwo, które ogłosiło te nazwiska, sprzedaje na dworcach dwa razy więcej egzemplarzy niż urzędowy biuletyn. W małych gminach prenumerują je razem proboszcz i zarząd koła Lewicy.'],
 C4:['Z upoważnienia Narodu','Za odroczeniem debaty nad pierwszym projektem po naszym wniosku opowiedziały się wszystkie kluby popierające prezydenta. Na następny czwartek przypada posiedzenie Porozumienia dla Rzeczypospolitej.','W rozesłanym do gmin komunikacie zapewniono, że każdy obywatel ma prawo odwołać się od decyzji dowolnego ministra. Na ostatniej stronie podano nazwisko człowieka, od którego decyzji odwołanie nie przysługuje.']
};
const badges=[
 ['Spóźnieni o siedem minut','Doprowadź do powtórki na kolei, obroń pierwszy wynik w Siedlcach i uzyskaj poparcie trzynastego.',s=>s.f.bilet&&s.f.cech&&s.f.minister],
 ['Wspólny mianownik','Oddaj prawnikom głos w sprawie cechu, doprowadź do powstania Unii i potem do jej rozpadu.',s=>s.f.unia&&s.f.rozpadUN],
 ['Razem z Morawieckim','Pozwól powstać Polsce Pracującej i uzyskaj jej 23 głosy pod kandydaturą marszałkini.',s=>s.f.pp&&s.final.ledger['Polska Pracująca']===23],
 ['Własnym sumptem','Sfinansuj poradnię, z której skorzysta piętnastu odchodzących liberałów.',s=>s.f.poradnia&&s.f.lib],
 ['Przywrócono do porządku','Odmów kolejarzom czasu, po czym oddaj słuchaczom wszystkie godziny.',s=>s.f.odmowa&&s.f.sluchacze],
 ['Dwudziestu ludzi dobrej woli','Odzyskaj w głosowaniu wszystkich dwudziestu chadeków po rozłamie.',s=>s.final.ledger['Chrześcijańska Demokracja']===20],
 ['Partia bezpartyjnych','Przekaż ugody do Pałacu i pomóż PdR wyprzedzić własny klub.',s=>seats(s).PdR>seats(s)[party(s,'ko')]],
 ['Ani jednego więcej','Zbierz dokładnie 231 głosów w obu wotach złożonych przez opozycję.',s=>s.f.minister&&s.final.total===231],
 ['Nie było nas na zebraniu','Zreformuj KO w Ruch Obywatelski i nie uzyskaj jego zgody na własną kandydatkę.',s=>s.f.ro&&!s.final.local],
 ['Proszę mnie wypisać','Wygraj mimo sprzeciwu dziewięciorga z Wybrzeża po złamaniu umowy.',s=>s.f.win&&!s.final.accord&&s.final.local],
 ['Z ław opozycji','Oddaj PiS halę, zachowaj cztery frakcje i odbierz Braunowi rząd bez pomocy Nowej Nadziei.',s=>s.f.hala&&s.f.win&&!s.final.ledger['Nowa Nadzieja']&&Object.values(s.n).every(x=>x!==null)],
 ['Słowo droższe od pieniędzy','Załam gospodarkę, dotrzymaj obietnicy odroczenia i doprowadź do zmiany gabinetu.',s=>s.f.gdansk&&s.f.zwloka&&s.g<=-3&&s.f.win]
];
if(typeof module!=='undefined')module.exports={readGame,advisors,duties,recess,guaranteed,scenes,parties,units,party,seats,at,run,decide,forecast,endings,badges,matches};
