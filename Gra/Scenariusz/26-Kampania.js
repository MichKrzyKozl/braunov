// Trzynaście głosów · VII. Najpierw konflikt, potem warunek, osobno wynik.
news('wotum','14.12','Sejm','242 głosy za rządem Brauna',[
 'PiS, Konfederacja i Konfederacja Korony Polskiej udzieliły rządowi wotum zaufania. Wszystkie kluby opozycji głosowały przeciw. Mamy razem 218 głosów.',
 'W kampanii 23 posłów PiS wykluczyło taki rząd. Reprezentują okręgi, w których kończą się zamówienia dla przemysłu. W zamian za ich głosy Braun zgodził się na dziesięcioletni program zakupów w polskich zakładach.',
 'PiS obsadziło większość ministerstw. Kierownictwo partii jest przekonane, że zawsze zdąży wymienić premiera. Do tego potrzebuje jednak zgody obu pozostałych klubów albo części opozycji.'
],(f,s)=>vote(s,'14 XII · Wotum zaufania',{PiS:134,Konfederacja:56,'Konfederacja Korony Polskiej':52}));
government('izba','15.12','Pierwsze decyzje premiera',[
 'Prezydent Karol Nawrocki zaprosił na 3 maja przedstawicieli gmin, zawodów i organizacji społecznych. Kongres Narodu ma obradować przez jeden dzień i przedstawić prezydentowi zalecenia.',
 'Braun proponuje, żeby delegaci zostali na stałe. Ich Izba Wspólnot miałaby zastąpić Senat po zmianie konstytucji. Już teraz premier obiecał wstrzymywać projekty rządu, które Izba zakwestionuje.',
 '?Po co Braunowi poparcie delegatów?',
 'Konfederacja Korony Polskiej ma 52 posłów, PiS ma 134. Premier chce, żeby o zamówieniach dla okręgów współdecydowali delegaci. Liczy, że posłowie zaczną uzgadniać z nimi nawet skład przyszłych list wyborczych.',
 'Minister do spraw Kongresu Adam Rudzki ustali, które organizacje mogą wybierać delegatów. Od jego decyzji będzie zależało, kto przemówi w imieniu całego zawodu.'
]);
decision('miasta','17.12','Kto odpowie na zaproszenie?',[
 'Związek miast otrzymał pierwsze zaproszenie na Kongres. Nasi prezydenci miast chcą zabezpieczyć inwestycje jeszcze przed podziałem pieniędzy. Klub obawia się, że premier uzna każdy podpis za zgodę na likwidację Senatu.'
],[opt('miasta','Pozwólmy radom miast określić granice rozmów. Przyjmujemy, że część z nich pojedzie.','s- PSL++ l+'),opt('centrala','Uzależnijmy udział naszych przedstawicieli od wspólnej zgody klubu.','s++ l- PL+')]);
decision('powiat','19.12','Po wyborach zostają biura','Część dotacji wydajemy na wynajem lokali w powiatach. Klub chce przeznaczyć te pieniądze na prawników do spraw odmów ministra. Polska 2050 traci po wyborach ostatnie punkty przyjmowania skarg.',
 [opt('biura','Zachowajmy biura. Odwołania przygotują miejscowi prawnicy na dyżurach społecznych.','PL+ s- l+'),opt('kancelaria','Zamknijmy lokale i zatrudnijmy wspólny zespół odwoławczy przy Senacie.','PL- s+ l-')]);
decision('lokale','20.12','Własny szyld Polski 2050','Polska 2050 prosi o wolne pokoje. Jej wolontariusze chcą samodzielnie przyjmować skargi także na decyzje naszych burmistrzów.',
 [opt('osobno','Oddajmy partnerom klucze i kontrolę nad skargami, również na nas.','PL++ l- s+'),opt('wspolnie','Prowadźmy wspólne dyżury. Oba kluby otrzymają kopie skarg.','PL+ s-')],f=>f.biura);
decision('gminy','21.12','Wójtowie chcą własnego głosu','PSL popiera prawo miast do samodzielnej decyzji. Wójtowie obawiają się, że zostaną związani wydatkami uchwalonymi w dużych miastach.',
 [opt('prosPSL','Poprośmy PSL o zwołanie wspólnej konferencji gmin.','PSL+'),opt('miejskie','Podpiszmy deklarację samych miast. Zachowamy swobodę negocjowania ich wydatków.','PSL- l-')],f=>f.miasta&&good(f,'PSL'));
decision('prawoGmin','22.12','Każda rada z osobna','Ludowcy zwołali konferencję. Chcą, żeby każda rada mogła odmówić udziału w finansowaniu programu. Bez takiego zapisu nie podpiszą deklaracji.',
 [opt('gminy','Przyjmijmy prawo odmowy. Dodatkowe koszty poniosą miasta, które pozostaną.','PSL+ s- l+'),opt('miejskie','Wycofajmy propozycję wspólnego finansowania i pozostańmy przy miastach.','PSL-- l-')],f=>f.prosPSL);
meeting('29.12');

decision('kolej','08.01','O siedem minut',railData.sections.flatMap(x=>x.more?[...x.text,'?'+x.more]:x.text),
 [opt('protest',railData.options[0].text,'R+ p- k+',always,(f,s)=>s.note.push('Zarząd wstrzymał ugodę. Załoga nadal czeka na pieniądze.')),
 opt('rata',railData.options[1].text,'PS+ k- p+',always,(f,s)=>s.note.push('Kolejarze dostali pierwszą ratę. Wybory rozstrzygną jedynie o miejscu na Kongresie.'))]);
decision('podwykonawcy','10.01','Kogo obejmie ugoda?','Wraz z kolejarzami pracują ludzie zatrudnieni przez firmy zewnętrzne. Nie należą do kolejowego związku. Razem prowadzi ich sprawy i może przysłać przedstawicieli na komisję.',
 [opt('prosR','Poprośmy Razem o włączenie podwykonawców do sporu.','R+'),opt('samaKolej','Ograniczmy skargę do wyborów na kolei. Nie odroczymy posiedzenia.','R- k-')],f=>f.protest&&good(f,'R'));
decision('wysluchanie','12.01','Warunek załóg','Razem żąda gwarancji, że podwykonawcy będą mogli wskazać winnych wykluczenia nawet po zawarciu ugody. Śledztwo objęłoby również okres naszych rządów.',
 [opt('zalogi','Zagwarantujmy osobne wysłuchanie podwykonawców bez względu na wynik ugody.','p- R+ l+'),opt('bezZal','Odmówmy gwarancji. Przy komisji pozostaną tylko związkowcy.','p++ R--')],f=>f.prosR);
decision('bezZalogi','13.01','Bez pośrednictwa Razem',f=>f.rata?'Wypłacono pierwszą ratę tylko etatowym kolejarzom. Pracownicy prywatnych firm proszą nas o pomoc. Razem nie poprze układu, który ich pominął.':'Komisja zajmie się wyłącznie koleją. Pominięci podwykonawcy proszą o interwencję u inspektora pracy.',
 [opt('inspekcja','Złóżmy zawiadomienie o zaległościach. Związek będzie musiał udostępnić własne rozliczenia.','R+ PS- p-'),opt('etat','Zachowajmy zakres rokowań. Związek udostępni nam dokumenty o głosowaniu nocnej zmiany.','PS+ p+')],f=>!f.zalogi);
decision('gdansk','14.01','Porozumienie Gdańskie','Po sporze na kolei dziewięcioro naszych posłów z Wybrzeża proponuje wspólną zasadę z Razem i trzynastką z PiS. Przed zamknięciem zakładu pracownicy dostaną czternaście dni na własny plan. Sygnatariusze pozostają w swoich klubach.',
 [opt('gdansk','Podpiszmy porozumienie. Zatrzymamy także własne decyzje, jeżeli załoga tego zażąda.','p- l+ R+ PS+'),opt('bezPaktu','Zostawmy zarządowi zgodę na każde odroczenie z osobna.','p+ l-')]);
government('rejestr','16.01','Kto może wybrać delegata?',[
 'Rudzki dopuszcza po jednej organizacji z każdego zawodu. Wśród pielęgniarek wybrał związek pracowników szpitali. Pominął izbę zawodową, która zrzesza także pielęgniarki pracujące w przychodniach.',
 'Dwie organizacje rolnicze i katolicki klub prowadzący szkoły również dostały odmowy. Parafie udostępniły sale wszystkim kandydatom. Teraz kuria prosi nas o ustalenie, czy nauczyciele tych szkół w ogóle mogą głosować.'
]);
decision('skargi','18.01','Wykaz odmów',f=>f.biura?'Wolontariusze Polski 2050 mają dostęp do odrzuconych wniosków z powiatów. Część skarżących boi się utraty pracy.':'Po zamknięciu biur nasza kancelaria ma jedynie skargi, które wpłynęły do Senatu. Polska 2050 zaczyna rozmawiać z ludowcami o korzystaniu z ich lokali.',
 [opt('prosPL','Poprośmy Polskę 2050 o zebranie odmów z całego kraju.','',f=>f.biura&&good(f,'PL')),opt('jawne','Oprzyjmy sprawę wyłącznie na podpisanych skargach. Autorzy wystąpią publicznie.','l- PL-'),opt('sady','Wnieśmy indywidualne odwołania przez naszych prawników. Akta zostaną w sądach.','NL+ l-',f=>f.kancelaria)]);
decision('ochrona','20.01','Zastrzeżone nazwiska','Polska 2050 wyda nam akta pod warunkiem, że nazwiska pozostaną tajne. Bez nazwisk komisja nie wezwie świadków z urzędu.',
 [opt('akta','Podpiszmy zobowiązanie. Pokażemy mechanizm wykluczenia bez danych świadków.','PL+ l+'),opt('jawne','Zrezygnujmy z akt. Wezwiemy tylko tych, którzy zgodzili się zeznawać.','PL- l-')],f=>f.prosPL);
decision('parafie','24.01','Wybory w szkołach','Nauczyciele szkół wyznaniowych mogą dołączyć do wspólnych wyborów, jeśli zrzekną się odrębnej reprezentacji. Kuria chce zachować osobny głos w sprawach programu.',
 [opt('parafie','Poprzyjmy osobne zebrania w parafiach. Szkoły same wybiorą swoich przedstawicieli.','k- p+'),opt('razemSzkoly','Stańmy po stronie wspólnego głosowania wszystkich nauczycieli.','k++ p- NL+')]);
meeting('29.01');

decision('cech','03.02','Głosowanie w Siedlcach',f=>[
 'Cech, czyli miejscowe zrzeszenie rzemieślników, wybrał na Kongres członka Ruchu Narodowego. Nasz burmistrz odpowiada za potwierdzenie spisu. Odmówił, bo zabrakło dziewięciu nazwisk. Zwycięzca miał przewagę 34 głosów.',
 f.protest?'W Gdańsku zażądaliśmy powtórki, bo głosy nocnej zmiany mogły odwrócić wynik. Tutaj nawet głosy wszystkich pominiętych niczego by nie zmieniły.':'Po ugodzie na kolei związkowcy z PiS chcą wiedzieć, czy uznamy także wynik korzystny dla narodowców.',
 'Bosak chce wykorzystać zwycięstwo w cechu jako dowód, że narodowcy potrafią wygrywać wybory zawodowe bez poparcia Mentzena.'
],[opt('cech','Zażądajmy potwierdzenia wyniku. Pominiętym przysługuje skarga na spis.','PS+ KF+ s+ k-'),opt('powtorka','Poprzyjmy burmistrza. Każdy pominięty ma prawo do powtórki.','PS- KF- s- l+')]);
decision('burmistrz','05.02','Odpowiedzialność w partii',f=>(f.cech?'Burmistrz potwierdził wynik dopiero po naszej interwencji.':'Burmistrz zarządził powtórkę z poparciem klubu.')+' Pominięci członkowie cechu zarzucają mu zaniedbanie. W zarządzie regionu KO odpowiada za szkolenie komisji. Rozstrzygamy o tej funkcji. Urząd burmistrza zachowa.',
 [opt('kolo','Przekażmy ocenę miejscowemu kołu KO. Jego stanowisko zwiąże zarząd.','s- l+'),opt('odwolanie','Odwołajmy go z zarządu regionu za wadliwy spis.','s++ l-')]);
decision('siec','07.02','Kto wniesie odwołania?',f=>f.akta?'Zastrzeżone skargi pokazują, że minister odrzuca te same zawody w kilku województwach. Bez ujawnienia nazwisk nie możemy wnieść wspólnego pozwu.':'Bez wspólnego wykazu odmów samodzielnie szukamy świadków. Nowa Lewica daje nam dostęp do poradni pracowniczych, ale żąda uwzględnienia skarg na nasze miasta.',
 [opt('prosNL','Poprośmy Nową Lewicę o dostęp do poradni.','NL+',f=>good(f,'NL')||f.inspekcja),opt('kancelarie','Przyjmijmy tylko pełnomocnictwa od osób gotowych wystąpić publicznie.','l- p+'),opt('zbiorowe','Sfinansujmy proces izb zawodowych z pieniędzy na objazd powiatów.','s+ p-')]);
decision('poradnie','08.02','Skargi na naszych prezydentów','Prawnicy lewicy znaleźli identyczne odmowy w trzech miastach rządzonych przez nas. Mogą poprowadzić wszystkie sprawy według tej samej zasady.',
 [opt('kontrolaMiast','Przyjmijmy kontrolę także w naszych miastach. Razem z lewicą będziemy bronić zwolnionych pracowników.','NL+ s+ p-'),opt('odmowaMiast','Odrzućmy warunek. Zachowamy poparcie prezydentów, poradnie się wycofają.','NL-- s- p+')],f=>f.prosNL);
decision('zaliczki','09.02','Zamówienia publiczne','Minister finansów chce wstrzymać zaliczki w całym kraju do zatwierdzenia wyborów delegatów. Posłowie PiS z okręgów przemysłowych gotowi są poprzeć wypłaty, jeśli ktoś zagwarantuje zwrot nienależnych pieniędzy.',
 [opt('pomost','Zaproponujmy poręczenie samorządów. Gminy przejmą ryzyko od zakładów.','s+ PS+ PSL-',f=>!f.gminy),opt('fundusz','Poprzyjmy fundusz państwowy Morawieckiego. Obejmie też prywatne firmy.','l+ R- PS+'),opt('kontrola','Zażądajmy kontroli przed wypłatą. Odrzucamy publiczne gwarancje dla firm.','l- PS- NN+')]);
government('przemysl','16.02','Pieniądze dla przemysłu',f=>f.postoj?[
 'Rząd wstrzymał wypłatę zaliczek dla całego programu. Huty i fabryki taboru w pięciu województwach zawieszają drugie zmiany. Straty obejmują już dostawców stali i energii.',
 f.fundusz?'Braun odrzucił wspólny projekt naszych posłów i Morawieckiego. Obawia się, że fundusz uniezależni zakłady od jego delegatów.':'Po odrzuceniu gwarancji przez nasz klub minister finansów utrzymał wymóg pełnej kontroli. Zyskują związki, które uprzedzały o zwolnieniach.'
]:[
 'Rząd uruchomił zaliczki na krajowe zamówienia, w tym tysiąc wagonów. Gminy poręczyły zwrot pieniędzy po zakwestionowaniu umów. Produkcja ruszyła także w stalowniach i zakładach elektrycznych.',
 'Braun przypisał sobie utrzymanie zatrudnienia. Ludowcy przypominają nam, kto zapłaci w razie odmowy ministra.'
],(f,s)=>{f.postoj=!f.pomost;f.postoj?macro(s,-1,'bra',f.fundusz?'ko':'raz'):macro(s,1,'ko','bra')});
decision('rada','19.02','Kto będzie pilnował pieniędzy?',f=>f.postoj?'Związki proponują radę odbudowy zamówień. Nowa Lewica chce włączyć załogi do jej zarządu.':'Miasta żądają nadzoru nad udzielonymi poręczeniami. Nowa Lewica chce włączyć załogi do rady.',
 [opt('pracownicy','Dajmy pracownikom połowę głosów i prawo wstrzymania zwolnień.','NL+ R+ p- l+'),opt('fachowcy','Zostawmy decyzje finansowe ekspertom. Związki otrzymają sprawozdania.','R- p+ l- NL-')]);
decision('odlewnia','20.02','Czternaście dni dla odlewni','Władze miasta chcą zamknąć zadłużoną odlewnię i sprzedać teren, żeby opłacić zaległe pensje. Pracownicy powołują się na Porozumienie Gdańskie. Mają kupca zainteresowanego utrzymaniem zakładu, ale potrzebują dwóch tygodni na przedstawienie oferty.',
 [opt('odroczenieGd','Wykonajmy styczniową umowę. Miasto pokryje odsetki za dwa tygodnie.','s+ p- PS+'),opt('sprzedaz','Poprzyjmy natychmiastową sprzedaż. Dziewięcioro z Wybrzeża zażąda nowej gwarancji przed zmianą rządu.','p+ s- R- PS-')],f=>f.gdansk);
decision('ugody','24.02','Pełnomocnik prezydenta','Jan Wolski z Kancelarii Prezydenta pośredniczy między gminami i bankami. Wynegocjował odroczenie spłat dla trzech miast, którym odmówiono dopuszczenia do Kongresu. Nawrocki chce powierzyć mu wszystkie odwołania.',
 [opt('palac','Przekażmy skargi miast Wolskiemu. Zgadzamy się na ugody poza kontrolą Senatu.','PL+ PSL+ l+'),opt('senat','Pozostawmy skargi w komisji Senatu. Utrzymamy jawność kosztem opóźnienia ugód.','l- PSL-')]);
meeting('28.02');
congress('mor','03.03',f=>f.fundusz?'Dziewięciu odchodzi z PiS':'PiS utrzymuje większość',f=>f.fundusz?
 'Po odmowie finansowania Morawiecki wyprowadza z PiS dziewięciu posłów. Rozwój Plus chce przemysłu niezależnego od decyzji delegatów. Braunowi pozostają 233 głosy. Trzynastu związkowców nadal należy do PiS.':
 'Bez poparcia naszego klubu dla własnego funduszu Morawiecki przyjmuje ofertę kontroli wydatków w ramach PiS. Braun zachowuje wszystkie 242 głosy.',
 (f,s)=>{if(f.fundusz){f.rp=true;assemble(s,'mor','RP',4)}});
decision('szkoly','08.03','Osobna reprezentacja szkół',f=>f.parafie?'W styczniu poparliśmy oddzielne wybory nauczycieli w parafiach. Szkoły wyznaniowe powołują się na naszą zgodę i żądają własnej izby z prawem blokowania zmian programu.':'W styczniu poparliśmy wspólne wybory nauczycieli. Kuria domaga się przynajmniej prawa zgłaszania sprzeciwu w sprawach religii.',
 [opt('wyjatek','Dajmy szkołom wyznaniowym prawo weta we własnych sprawach.','p++ k- NL-',f=>f.parafie),opt('sumienie','Zagwarantujmy osobne wysłuchanie i wspólną decyzję wszystkich nauczycieli.','k- p+'),opt('jedna','Odrzućmy odrębne uprawnienia. Każdy nauczyciel będzie miał jeden głos.','k+ p- NL+')]);
decision('skladka','14.03','Bosak przedstawia projekt izb',[
 'Jako marszałek Sejmu Krzysztof Bosak kieruje obradami. Jako lider Ruchu Narodowego przekonuje posłów do obowiązkowego członkostwa w izbach zawodowych. Chce, żeby nawet najmniejszy zakład miał reprezentację.',
 'Sławomir Mentzen odmawia poparcia obowiązkowej składki. Bez jego ludzi Bosakowi trudno będzie utrzymać Konfederację. Braun zaproponował narodowcom wpływ na statut Izby Wspólnot.'
],[opt('wolnosc','Poprzyjmy prawo wystąpienia z izb i odmowy składki. Mentzen zyska poparcie poza prawicą.','KF- l- k+'),opt('powszechne','Brońmy powszechnego członkostwa pod warunkiem wyboru władz przez wszystkich pracowników.','KF+ R+ k- l+')]);
decision('nakaz','21.03','Umowy podpisane bez zgody kół','Zarząd KO wystawił pełnomocnikom powiatowym upoważnienia do zawierania ugód z rządem. Nawet koła, które odmówiły udziału w Kongresie, mogą zostać wpisane na listę poparcia.',
 [opt('wglad','Ujawnijmy upoważnienia członkom. Wstrzymamy negocjacje do rozpatrzenia skarg.','l-- s- PS-'),opt('mandat','Utrzymajmy podpisy władz krajowych. Zdążymy objąć wszystkie powiaty przed majem.','l++ s+')]);
meeting('29.03');
decision('dowod','04.04','Trzynastu z PiS',f=>[
 'Rudzki przyznał sobie prawo zastępowania wybranych delegatów kandydatami ministerstwa. W dwóch kopalniach odsunął przeciwników odroczenia wypłat.',
 'Trzynastu posłów PiS związanych z „Solidarnością” obawia się utraty prawa do rokowań. To osobna grupa od 23 posłów, którzy w grudniu wynegocjowali zamówienia. Dwunastu poprze nasz wniosek o odwołanie ministra. Ostatni chce dowodów i gwarancji dla załóg.',
 f.akta?'Polska 2050 powierzyła nam skargi w zamian za ochronę nazwisk. Ujawnienie świadków przyspieszy kontrolę, ale złamie umowę.':'Nie mamy zbiorczego wykazu odmów. Możemy powołać się na skargi złożone w Senacie. Związkowcy chcą poufnych negocjacji.'
],[opt('poufne','Dajmy trzynastemu posłowi wgląd w kopie bez nazwisk. Zachowamy poufność rozmów.','PS+ PL+ l+',f=>f.akta),
 opt('zdrada','Przekażmy prasie akta z nazwiskami wbrew umowie. Uzyskamy publiczne zeznania.','PL----- PS-- l--',f=>f.akta),
 opt('rozmowy','Przedstawmy świadectwa z Senatu na zamkniętym posiedzeniu.','PS+ l+',f=>!f.akta),
 opt('opinia','Prowadźmy otwarte przesłuchania za zgodą świadków. Trzynastka zerwie poufne rozmowy.','l- PS-',f=>!f.akta)]);
congress('zerwanie','05.04','Polska 2050 wycofuje pełnomocników','Złamaliśmy umowę o ochronie świadków. Polska 2050 zamyka wspólne dyżury i szuka ochrony u ludowców. Trzynasty poseł odwołał spotkanie z nami.',(f,s)=>transfer(s,'ko','pl',6),f=>f.zdrada);
decision('kontakt','09.04','Pośrednik z Siedlec','Związkowcy odmawiają spotkania po upublicznieniu sprawy. Delegat cechu pamięta, że obroniliśmy jego wybór. Może wznowić rozmowy, jeśli uznamy go za reprezentanta także tych rzemieślników, którzy nie głosowali.',
 [opt('prosCech','Poprośmy go o pośrednictwo. Uznajemy pełny mandat cechu.','KF+ PS+ l+'),opt('bezCechu','Odrzućmy rozszerzenie mandatu. Pozostaniemy przy dwunastu deklaracjach.','l-')],f=>f.cech&&(f.zdrada||f.opinia));
decision('antena','13.04','Kto ogłosi ugodę?',f=>(f.palac?'Po przekazaniu spraw Wolskiemu gminy wynegocjowały pierwsze odroczenia.':'Mimo naszej odmowy Wolski zawarł ugody bezpośrednio z kilkoma gminami.')+' Polska 2050 chce zapewnić stały dostęp skarżących do radia. Prezydent oferuje im cotygodniowe pasmo pod warunkiem, że jego kancelaria będzie dobierać sprawy.',
 [opt('antena','Przyjmijmy ofertę Nawrockiego. Wolski będzie rozstrzygał, kto zabierze głos.','PL+ l+ s+'),opt('radio','Oddajmy skarżącym część własnych audycji. Ograniczymy czas na stanowisko klubu.','l- PL+ s-')]);
dispute('l',1,'16.04','Liberałowie domagają się prawa do odwołania pełnomocników, którzy podpiszą umowę bez zgody koła.','Wstrzymajmy podpisy do kontroli przez członków. Miasta będą czekać na ugody.','Podtrzymajmy ważność wszystkich upoważnień.','PSL-');
decision('bezBiur','19.04','Gminy bez pełnomocnika',f=>f.zdrada?'Po wycofaniu się wolontariuszy skarżący nie mają już przedstawicieli. PSL może przejąć ich sprawy.':'Nie uzyskaliśmy wspólnej pomocy Polski 2050. Ostatnie odwołania przed Kongresem przyjmie Senat lub sieć biur ludowców. Wybór pełnomocnika przesądzi, kto będzie miał dostęp do akt.',
 [opt('sieciPSL','Przekażmy sprawy biurom PSL. Wójtowie zyskają wpływ na kolejność odwołań.','PSL++ s-'),opt('samSenat','Zostawmy sprawy w Senacie. Przed majem rozpatrzymy tylko odwołania zbiorowe.','l- PSL-')],f=>!f.akta||f.zdrada);
decision('zjazd','22.04','Regulamin Kongresu','Prezydent proponuje głosowanie według liczby reprezentowanych organizacji. Narodowcy chcą głosowania delegatami, bo wygrali w największych cechach. Ich przewaga pozwoliłaby im wybrać władze Kongresu z Braunem.',
 [opt('zjazd','Poprzyjmy równy głos każdego delegata, także z największych organizacji.','KF+ s-'),opt('limit','Zagwarantujmy po jednym głosie każdej organizacji. Mniejsze związki zachowają wpływ.','R+ PSL+ KF-')]);
meeting('28.04');
government('kongres','03.05','Kongres nie kończy pracy',f=>[
 'Karol Nawrocki zamknął Kongres po przyjęciu zaleceń. Premier polecił jednak ministerstwom nadal kierować projekty do jego prezydium. Nadał mu nazwę Izby Wspólnot. Prezydent stracił kontrolę nad instytucją, którą sam zwołał.',
 f.zjazd?'Dzięki popartemu przez nas głosowaniu delegatami narodowcy uzyskali kilka miejsc w prezydium.':'Dzięki zasadzie jednego głosu dla każdej organizacji małe związki wymusiły publikację uchwał.',
 '?Co zmienia pierwsza uchwała Izby?',
 'Prezydium odmówiło poparcia dotacji dla gmin, które nie przysłały delegatów. Braun wycofał projekt z obrad rządu. Senat nie dostał żadnej ustawy, do której mógłby zgłosić poprawki.'
]);
decision('kontrola','06.05','Dwa upoważnienia do jednego głosu','W zakładach, które składały skargi, głosowali zastępcy wyznaczeni przez Rudzkiego. Senat może porównać protokoły wyborów z listą obecności. Ujawniają one też, do jakich organizacji należą pracownicy.',
 [opt('protokoly','Zbadajmy imienne upoważnienia w komisji. Opublikujmy różnice bez nazwisk.','l+ PS+'),opt('lista','Opublikujmy wyłącznie uchwały Izby. Nie będziemy gromadzić danych o członkach.','l- PL+')]);
congress('konfa','12.05',f=>f.unia?'Powstaje Unia Narodowa':'Konfederacja utrzymuje wspólny klub',f=>f.unia?[
 'Po uznaniu przez nas wyniku w Siedlcach kolejne cechy dopuściły kandydatów narodowych. '+(f.wolnosc?'Mentzen, pewny poparcia naszego klubu dla dobrowolności składek, odmówił ustępstwa.':'Po głosowaniu delegatami Bosak może współdecydować o statucie Izby bez zgody Mentzena.'),
 'Ruch Narodowy zrywa z Nową Nadzieją i łączy się z Konfederacją Korony Polskiej. Braun chce podporządkować klub delegatom, Bosak broni niezależności posłów. Nowa Nadzieja samodzielnie negocjuje poparcie dla rządu.'
]:[
 f.cech?'Bez przewagi na Kongresie i bez naszego poparcia dla wyjścia z izb żadna strona nie zdołała narzucić drugiej warunków.':'Powtórka w Siedlcach podważyła argument Bosaka, że narodowcy mogą oprzeć własną partię na sieci cechów.',
 'Bosak zachowa wspólny klub. W zamian Mentzen wywalczył prawo odmowy składki. Premier wciąż musi uzgadniać z nimi zmiany w Izbie.'
],(f,s)=>{if(f.cech&&(f.wolnosc||f.zjazd))nationalUnion(s)});
decision('gwarancja','17.05','Cena trzynastego głosu',f=>[
 f.prosCech?'Delegat z Siedlec wznowił rozmowy.':f.poufne?'Anonimowe dokumenty przekonały ostatniego posła.':'Ostatni poseł przyjął świadectwa z Senatu. Domaga się podpisu pod wiążącą umową.',
 f.protest?'W styczniu wstrzymaliśmy ugodę w Gdańsku. Kolejarze nadal czekają na pieniądze. Związkowcy żądają gwarancji wypłat niezależnie od nowych wyborów.':'Po styczniowej wypłacie pozostałe raty zależą od dalszego uznawania podpisu przewodniczącego. Związki proponują poprawkę oddzielającą rokowania od wyborów do Kongresu.'
],[opt('trzynasty',f=>f.protest?'Poręczmy termin wypłat z rezerwy miast. Zyskamy ostatni głos.':'Podpiszmy poprawkę. Załoga zachowa prawo wyboru własnego negocjatora.','PS+ l+'),opt('dwanascie','Odmówmy wiązania klubu umową po głosowaniu. Pozostanie 230 głosów.','l- PS-')],f=>f.poufne||f.rozmowy||f.prosCech);
decision('obserwatorzy','22.05','Miejsca dla opozycji','Braun oferuje nam miejsca obserwatorów w Izbie. Obserwatorzy mogą kwestionować mandaty delegatów. Nazwy ich partii premier umieści w wykazie uczestników prac nad konstytucją.',
 [opt('wejsc','Wejdźmy do Izby, żeby zaskarżać nominacje ministra od środka.','l+ k- PS+'),opt('bojkot','Pozostańmy w Senacie. Podważmy prawo Izby do kontroli projektów.','l- k+ NL+')]);
dispute('k',1,'24.05','Konserwatyści żądają uznania prawa szkół wyznaniowych do samodzielnego prowadzenia zajęć z religii.','Oddajmy szkołom decyzję o programie religii. Wspólna rada nauczycieli utraci ten głos.','Zostawmy program wspólnej radzie nauczycieli.','p+');
meeting('29.05');
news('minister','04.06','Sejm',f=>f.minister?'Sejm odwołał Rudzkiego':'Rudzki zostaje. Zabrakło jednego głosu',f=>[
 'Głosowaliśmy nad odwołaniem ministra Adama Rudzkiego za zastępowanie wybranych delegatów własnymi kandydatami. Wniosek poparło wszystkich 218 posłów wybranych z list opozycji.'+(f.lib||f.chd?' Zagłosowali z nami także posłowie, którzy opuścili nasz klub.':''),
 f.minister?(f.protest?'Poręczenie wypłat':'Poprawka chroniąca rokowania')+' przekonał'+(f.protest?'o':'a')+' ostatniego posła. Trzynastu z PiS zapewniło nam wymagane 231 głosów. Prezydent odwoła ministra.':(f.dwanascie?'Odrzuciliśmy gwarancję dla załóg.':'Po upublicznieniu sprawy nie udało się wznowić rozmów z ostatnim posłem.')+' Dwunastu z PiS dało nam 230 głosów. Potrzebowaliśmy 231.',
 '?Czy zmieni się też premier?',
 'Braun pozostaje premierem. Żeby go odwołać, trzeba zebrać 231 głosów za konkretnym następcą. Bosak i Nawrocki rozpoczęli oddzielne rozmowy z PiS. Żaden nie zgodzi się oddać rządu nam.'
],(f,s)=>{f.minister=!!f.trzynasty;vote(s,'4 VI · Odwołanie ministra',{'Kluby dawnej opozycji':218,'Związkowcy z PiS':f.minister?13:12});transfer(s,f.minister?'bra':'ko',f.minister?'ko':'bra',8)});
government('odpowiedz','06.06',f=>f.minister?'Braun przejmuje rejestr':'Premier zatwierdza nominacje',f=>f.minister?
 'Po dymisji Rudzkiego Braun osobiście przejął nadzór nad rejestrem. Dopuścił powtórne wybory na kolei, ale zachował uprawnienia do zatwierdzania kandydatów. Bosak oferuje działaczom Izby ochronę przed kolejną wymianą delegatów.':
 'Braun zatwierdził dotychczasowe zastępstwa. W zamian za pozostanie trzynastki w klubie zgodził się na powtórkę w Gdańsku. Dla Bosaka jedyną szansą przekonania delegatów są dowody nadużyć.');
decision('archiwum','08.06','Sojusznicy premiera',f=>[
 'Bosak potrzebuje 21 posłów związanych z Izbą i katolickimi związkami. Chce im pokazać, że Braun może wymienić także ich delegatów. Prosi Senat o dokumenty.',
 f.protokoly?'Po kontroli mamy protokoły z podpisami zastępców. Ich wydanie pomoże Bosakowi podważyć decyzje premiera.':'Mamy tylko uchwały. Po porażce ministra część delegatów byłaby gotowa uwierzyć Bosakowi nawet bez imiennego wykazu.'
],[opt('aktaBos','Dajmy wszystkim klubom dostęp do ustaleń Senatu, także ludziom Bosaka.','PS+ l-'),opt('zamkniete','Zastrzeżmy materiały do czasu rozpoznania skarg. Ochronimy świadków.','PL+ l+')]);
decision('radaGmin','10.06','Głosy ludowców',f=>f.gminy?'W grudniu daliśmy każdej radzie prawo odmowy. '+(good(f,'PSL')?'Ludowcy mogą postawić obu kandydatom taki sam warunek.':'Po pogorszeniu relacji PSL nie chce wspólnie stawiać warunków kandydatom.'):'PSL będzie negocjować w imieniu wsi samodzielnie. Do lokalnych poręczeń potrzebujemy pełnomocnictw miast lub wsparcia biur PSL. Gwarancja krajowa wymaga wcześniejszej mediacji Wolskiego.',
 [opt('prosLud','Poprośmy PSL o uzależnienie poparcia od zgody gmin.','',f=>f.gminy&&good(f,'PSL')),opt('rezerwaMiast','Uruchommy własną gwarancję miast. W czerwcu pomoże tylko gminom spoza ugód Pałacu.','PSL+ s+',f=>f.sieciPSL||f.miasta),opt('bezLud','Nie poręczajmy żadnego kandydata. Zachowamy pieniądze na własną umowę w grudniu.','l- PSL-'),opt('kraj','Poprzyjmy państwowe gwarancje negocjowane przez Wolskiego. Pałac przejmie nadzór.','PSL+ s+',f=>f.palac)]);
decision('porozumienie','11.06','Cena gwarancji PSL','Ludowcy zgodzili się wystąpić wspólnie. Bosak odda radom kontrolę nad umowami, lecz miasta pokryją niedobór. Wolski zapewni finansowanie państwa, jeśli gminy powierzą mu rozstrzyganie sporów.',
 [opt('lokalne','Poręczmy ugody lokalne. Miasta przyjmą ryzyko w zamian za prawo odmowy.','s- l+'),opt('kraj','Wybierzmy gwarancję krajową. Rozstrzygnięcia przejdą do Pałacu.','l- s+'),opt('bezLud','Wycofajmy poręczenie. PSL samo określi warunki współpracy.','PSL--')],f=>f.prosLud);
decision('ochronaMiejsc','14.06','Mandat załóg',f=>f.rp?'Dziewięciu posłów Rozwoju Plus domaga się utrzymania krajowych zamówień po zmianie rządu. Razem proponuje wpisać nadzór pracowników do każdej umowy.':'Nowa Lewica i Razem negocjują wspólny statut. Podwykonawcy dostaną swoich reprezentantów, jeśli także my uznamy ich prawo kontroli zamówień.',
 [opt('przemysl','Zagwarantujmy zamówienia z udziałem załóg również po zmianie rządu.','R+ NL+ l+ RP+'),opt('przetarg','Zażądajmy otwartego przetargu. Zakłady ponownie staną do konkursu.','l- p+ R-')]);
decision('regiony','17.06','Pełnomocnicy regionów','Przed zmianą premiera każdy klub zbiera upoważnienia do negocjacji. Trzaskowski proponuje, by pełnomocników samorządowych wskazywały regiony. Tusk chce, by za każde ustępstwo odpowiadał wybrany zarząd krajowy.',
 [opt('regiony','Oddajmy nominacje regionom. Mogą odmówić podpisania krajowej umowy.','s- l+ PSL+'),opt('zarzad','Zachowajmy jeden mandat władz krajowych.','s++ l-')]);
dispute('s',1,'18.06','Samorządowcy żądają głosowania w każdej gminie objętej przyszłą gwarancją. Władze krajowe chcą podpisać umowę w imieniu wszystkich.','Dopuśćmy weto rad. Klub utraci prawo do zbiorczego podpisu.','Utrzymajmy podpis władz krajowych dla wszystkich gmin.','l+',f=>f.gminy&&f.kraj);
decision('bezPSL','19.06','Umowa bez ludowców',f=>f.sieciPSL?'Biura ludowców prowadzą nasze odwołania, ale ich władze nie przyjęły wspólnej gwarancji.':'Nie uzgodniliśmy z PSL wspólnej gwarancji. Rady gmin mogą podpisać umowy osobno. Jeśli zapłacimy za ich obsługę, nie będą musiały szukać pomocy w Pałacu.',
 [opt('porady','Opłaćmy prawników dla rad. Będą mogły odmówić podpisania ugód Pałacu.','s- l+'),opt('bezPorad','Ograniczmy pomoc do naszych miast. Pozostałe gminy zwrócą się do Wolskiego.','s+ l- PL+')],f=>!f.prosLud);
decision('kandydaci','21.06','Dwa projekty zmiany rządu',f=>[
 'Obaj kandydaci obiecali Mentzenowi dobrowolność składek. PiS uzależnia zmianę premiera od poparcia PSL. Wycofanie naszego sprzeciwu wobec jednego porozumienia może przesądzić, komu ludowcy zaufają.',
 f.palac&&f.antena?'Wolski ma już ugody i dostęp do radia. Polska 2050 zgadza się włączyć do negocjacji.':'Pałac potrzebuje jednocześnie ugód i wpływu na antenę. Bez nich Polska 2050 nie poprze Wolskiego.',
 canBos(f)?'Bosak uzyskał zgodę grupy delegatów na rozmowy dzięki materiałom Senatu.':'Posłowie Izby nie otrzymali od Bosaka wystarczających dowodów, żeby wystąpić przeciw Braunowi.'
],[opt('zgodaB','Uznajmy porozumienia regionalne za wiążące. Ułatwi to PSL rozmowy z Bosakiem.','PSL+ s-',f=>canBos(f)&&!f.kraj),
 opt('zgodaC','Uznajmy mediację Pałacu za wiążącą dla naszych miast.','PL+ s+',f=>canPal(f)&&!f.lokalne),
 opt('bezZgody','Odrzućmy obie gwarancje. PSL może nadal porozumieć się bez nas.','PSL- PL-'),
 opt('zawieszenie','Podważmy prawo obu kandydatów do reprezentowania gmin. Gdy zabraknie naszych gwarancji, ludowcy mogą porozumieć się bez nas.','PSL-- s- PS-')]);
function canBos(f){return !!(f.aktaBos&&(f.minister||f.protokoly)&&(f.cech||f.zjazd))}
function canPal(f){return !!(f.palac&&f.antena)}
function succession(f,s){
 const mor=!f.rp||f.przemysl;
 const b=canBos(f),c=canPal(f),autonomous=rel(f,'PSL')<4||!f.gminy;
 const preferC=f.kraj||f.zgodaC||(!f.lokalne&&!f.zgodaB&&f.antena);
 const willing=autonomous||f.kraj||f.zgodaC||f.lokalne||f.zgodaB;
 const pick=!willing?'':c&&(!b||preferC)?'C':b?'B':'';
 const base={'PiS bez dziewięciu':125,'Grupa Morawieckiego':mor?9:0,'Narodowcy Bosaka':26,'Posłowie Mentzena':30};
 const B=vote(s,'Wariant · Krzysztof Bosak',{...base,'Działacze Izby i związkowcy':b?21:0,PSL:pick==='B'?20:0});
 const C=vote(s,'Wariant · Jan Wolski',{...base,'Katoliccy związkowcy':c?7:0,'Polska 2050':c?14:0,PSL:pick==='C'?20:0});
 s.route=B>=231?'B':C>=231?'C':'A';f[s.route]=true;
 f.lud=pick;f.morVote=mor;
 if(f.C){assemble(s,'kat','PdR',1);f.pdr=true}
 transfer(s,s.route==='A'?'prez':'bra',f.C?'kat':f.B?'bos':'bra',7);
}
news('sukcesja','27.06','Sejm',f=>f.A?'Braun pozostaje premierem':f.B?'Krzysztof Bosak zastępuje Brauna':'Jan Wolski tworzy rząd prezydenta',f=>[
 f.A?'Nie zebrano 231 głosów za jednym następcą. Oba projekty upadły przed głosowaniem. Braun zachowuje kontrolę nad Izbą.':f.B?'231 posłów wybrało Bosaka na premiera. Nowy szef rządu oddaje stanowisko marszałka. Zamiast podporządkować Sejm delegatom, chce uzależnić dostęp do debaty od zgody klubów.':'231 posłów wybrało Jana Wolskiego. Prezydent pozostaje głową państwa. Siedmiu katolickich związkowców zakłada Porozumienie dla Rzeczypospolitej (PdR), parlamentarne zaplecze Pałacu.',
 f.lud?(f.lud==='C'?'PSL wybrało państwowe gwarancje Wolskiego.':'PSL wybrało porozumienia lokalne Bosaka.')+(f.morVote?'':' Bez gwarancji zamówień dziewięciu z Rozwoju Plus odmówiło poparcia.'):'PSL nie podpisało żadnego porozumienia. '+(!canPal(f)&&!canBos(f)?'Obu kandydatom zabrakło partnerów jeszcze przed rozmową z ludowcami.':'Ludowcy respektują sprzeciw naszych gmin.'),
 'Oba zestawienia pokazują deklaracje z negocjacji. Tych samych posłów brano pod uwagę w dwóch alternatywnych większościach.'
],succession);
congress('lewica','28.06',f=>f.pp?'Polska Pracująca':f.zl?'Powstaje Zjednoczona Lewica':'Dwa kluby lewicy',f=>f.pp?
 'Po oddaniu nadzoru ekspertom Razem znalazło sojusznika w Rozwoju Plus. Za udział załóg w radzie funduszu godzi się na publiczne wsparcie prywatnych zakładów. Obie grupy będą głosować razem.':
 f.zl?'Nowa Lewica przyjęła zasadę reprezentacji podwykonawców. Razem godzi się wejść do wspólnego rządu po wysłuchaniu ich skarg. Wspólna partia uzależnia od tej umowy poparcie dla naszej kandydatki.':
 'Razem nie uzyskało wspólnej gwarancji dla pracowników firm zewnętrznych. Nowa Lewica będzie negocjować osobno. Poparcie jednego klubu nie wiąże drugiego.',
 (f,s)=>{if(f.rp&&f.fachowcy){f.pp=true;assemble(s,'mor raz','PP',Math.min(rel(f,'R'),rel(f,'RP')))}
 else if(f.pracownicy&&(f.zalogi||f.przemysl||f.kontrolaMiast)&&rel(f,'NL')>=4)unionLeft(s)});
meeting('30.06');
// Trzy rządy. Wydatki oraz reakcje klubów wynikają z innego mechanizmu w każdym wariancie.
government('latoA','03.07','Izba zatrzymuje projekt',f=>[
 'Nasz projekt jawności obrad miał trafić na posiedzenie Sejmu. Wiceminister zgłosił ten sam tekst jako inicjatywę rządu. PiS wycofało poparcie dla wersji poselskiej, a Izba zawiesiła rządową.',
 f.wejsc?'Nasi obserwatorzy ustalili, że szefowie okręgów PiS uzyskają wznowienie prac w zamian za miejsca na listach dla delegatów.':'Do Senatu zgłaszają się działacze PiS. W zamian za wznowienie prac nad inwestycjami Izba żąda od nich miejsc na listach.'
],null,f=>f.A);
government('latoB','03.07','Prawo do głosu','Bosak odebrał Izbie możliwość wstrzymywania projektów. Teraz proponuje każdemu klubowi czas w radiu w proporcji do liczby posłów. Organizacja społeczna wystąpi tylko za zgodą klubu. Jako największy klub dostaniemy najwięcej czasu i możliwość blokowania własnych krytyków.',null,f=>f.B);
government('latoC','03.07','Gwarancja prezydenta','Wolski ograniczył Izbę do roli doradczej i przekazał prezydenckiemu biuru ugód podział państwowych gwarancji dla zadłużonych gmin. Nawrocki obiecał pierwszeństwo tym, które podpiszą umowę o wspólnej liście w przyszłych wyborach. PSL zachowuje własny klub.',null,f=>f.C);
decision('listy','06.07','Pierwsze nominacje',f=>f.wejsc?'Dzięki obecności w Izbie możemy zaskarżyć prawo jej delegatów do oceniania kandydatów PiS. W zamian musimy uznać samą Izbę za stronę sporu.':'Po bojkocie Izby możemy pomóc okręgom PiS na zewnątrz. Regionalni działacze chcą zwołać ponowne zjazdy bez udziału delegatów.',
 [opt('rewizja','Zaskarżmy upoważnienia przed prezydium Izby.','l+ PS+',f=>f.wejsc),opt('hala','Udostępnijmy lokalne sale niezależnym zjazdom PiS. Podważymy tym prawomocność obrad Izby.','l- PS+ s+'),opt('listyPrasa','Ujawnijmy warunki nominacji, nawet jeżeli część działaczy wycofa skargi.','l- PS-')],f=>f.A);
decision('trzA','09.07','Wspólne odwołanie','Broniliśmy wyboru narodowca w Siedlcach i dochowaliśmy poufności w rozmowach o ministrze. Trzynastu może dostarczyć protokoły ze swoich okręgów.',
 [opt('prosTrz','Poprośmy o protokoły. Autorzy chcą wpływu na treść odwołania.','PS+'),opt('kampania','Zachowajmy kontrolę nad kampanią i wystąpmy we własnym imieniu.','l-')],f=>f.A&&f.cech&&(f.poufne||f.rozmowy)&&rel(f,'PS')>=3);
decision('cenaA','10.07','Podpisy pod skargą','Związkowcy chcą przywrócić dawne władze okręgów wraz z działaczami, którzy poparli Rudzkiego. Bez ich podpisu prezydium odrzuci skargę.',
 [opt('skarga','Podpiszmy wspólną skargę, także w obronie zwolenników ministra.','p+ PS+'),opt('bezSkargi','Odmówmy przywrócenia ludzi Rudzkiego. Pozostaje nam publiczny protest.','p- PS-')],f=>f.prosTrz);
decision('veto','06.07','Nasze prawo weta','W kolegium ustalającym porządek debat każdy przewodniczący klubu może zawetować wystąpienie gościa. Odmowa udziału oznacza przekazanie naszej części czasu kancelarii premiera.',
 [opt('fotel','Obejmijmy miejsce w kolegium. Sami zdecydujemy, którzy świadkowie wystąpią.','l+ p+'),opt('goscie','Oddajmy własny czas zaproszonym organizacjom i zrezygnujmy z weta.','l- p- PS-')],f=>f.B);
decision('mentzen','09.07','Podpis Nowej Nadziei','Mentzen pamięta nasz sprzeciw wobec składek. Jego klub może z nami otworzyć debatę dla organizacji bez poparcia partii.',
 [opt('prosNN','Poprośmy Nową Nadzieję o podpis. Wspólnie ustalimy regulamin.','NN+'),opt('bezNN','Zachowajmy niezależność od Mentzena i rozstrzygajmy każdy wniosek osobno.','NN- p-')],f=>f.B&&f.unia&&f.wolnosc&&rel(f,'NN')>=4);
decision('cenaB','10.07','Jedno prawo dla krytyków','Nowa Nadzieja podpisze wniosek, jeśli również organizacje występujące przeciw nam dostaną antenę poza kontrolą KO.',
 [opt('kolegium','Zrezygnujmy z kontroli nad wystąpieniami. Otworzymy także posiedzenia komisji.','l- NN+'),opt('bezNN','Nie ustępujmy. Klub zachowa wpływ na listę gości.','NN--')],f=>f.prosNN);
decision('radaC','06.07','Warunki pomocy','Wolski chce włączyć nas do rady wierzycieli. Przyjęcie miejsca zobowiązuje do uznania dotychczasowych decyzji o pomocy. Wśród pominiętych jest kilka naszych gmin.',
 [opt('stol','Przyjmijmy miejsce, żeby uzyskać wgląd w umowy Pałacu.','l+ s+ PSL+'),opt('oslonimy','Zaskarżmy listę beneficjentów w imieniu pominiętych gmin.','s- l- PSL-')],f=>f.C);
decision('wojtowie','09.07','Deklaracja z grudnia','Ludowcy chcą skorzystać z uzgodnionego w grudniu prawa gmin do odmowy. Wspólny protest może pozbawić Pałac pierwszych podpisów.',
 [opt('prosWies','Poprośmy PSL o zebranie wójtów przeciw umowom wyborczym.','PSL+'),opt('osobneUmowy','Pozostawmy gminom swobodę negocjowania pomocy.','s- PSL-')],f=>f.C&&f.gminy&&good(f,'PSL'));
decision('cenaC','10.07','Gminy chcą kontrolować fundusz','PSL żąda połowy miejsc w radzie funduszu dla wójtów. W miastach mielibyśmy mniejszość.',
 [opt('nadzor','Oddajmy połowę miejsc gminom wiejskim.','s+ PSL+'),opt('osobneUmowy','Odmówmy. Każda gmina podpisze własną umowę.','PSL-- s-')],f=>f.prosWies);
decision('srC','11.07','Osobny podpis burmistrzów','Samorządna Rzeczpospolita działa już poza naszym klubem. Przyłączy się do protestu wójtów, jeśli wycofamy pełnomocników KO z jej gmin.',
 [opt('zgodaSR','Wycofajmy pełnomocników. Zapewnimy większość niezależnym gminom.','SR++'),opt('bezSR','Zostawmy pełnomocników. Burmistrzowie będą negocjować z Pałacem.','SR-')],f=>f.nadzor&&f.sr);
decision('centrum','14.07','Kto utrzyma powiaty?',f=>f.zdrada?'Po ujawnieniu nazwisk Polska 2050 odmówiła wspólnego wystąpienia. PSL rozważa udostępnienie lokali. Przy chłodnych relacjach nie przyjmie już od nas czasu antenowego.':f.otwarta?'Po odejściu liberałów Polska Otwarta odrzuciła federację z PSL. Prosi o dostęp do naszej anteny.':'PSL oferuje Polsce 2050 utrzymanie biur w zamian za obowiązek uzgadniania głosowań. Możemy zaoferować czas antenowy z naszej puli.',
 [opt('samodzielna','Zagwarantujmy osobne pasmo dla centrum kosztem wystąpień naszego klubu.','PL+ POt+ l-',(f,s)=>!f.zdrada&&(good(f,'PL')||f.otwarta)),
 opt('duet','Oddajmy czas obu ugrupowaniom wspólnie. Ludowcy będą zatwierdzać gości.','PSL+ PL+ s-',f=>!f.zdrada&&!f.otwarta),
 opt('czasPSL','Przekażmy PSL czas na przedstawienie warunków federacji. Stracimy własną audycję.','PSL++ l+',f=>f.zdrada&&rel(f,'PSL')>=3),opt('bezCentrum','Zachowajmy antenę na kampanię własnej kandydatki. Centrum poszuka własnego rozwiązania.','PL- POt-')]);
congress('td','16.07',f=>f.td?'Wraca Trzecia Droga':f.upadek?'Polska 2050 rozwiązuje klub':'Samodzielne centrum',f=>f.td?
 (f.duet?'Wspólna antena wystarczyła do zawarcia umowy.':'Po utracie naszej pomocy Polska 2050 przyjęła ofertę lokali od PSL.')+' Trzecia Droga wraca jako federacja. Dwa kluby zachowują 14 i 20 mandatów, lecz każdy może zawetować poparcie dla nowego premiera.':
 f.upadek?'Nie zapewniliśmy ani biur, ani anteny. PSL po sporze o gwarancje odmówiło federacji. Czternastu niezrzeszonych zażąda osobnych zgód z okręgów.':
 f.otwarta?'Polska Otwarta zachowuje niezależność od ludowców. Wspólny klub chce jawności umów.':'Polska 2050 utrzymała własną sieć dzięki niezależnym biurom lub naszej antenie. PSL nie będzie zatwierdzać jej stanowiska.',
 (f,s)=>{f.td=!f.otwarta&&!f.samodzielna&&(f.duet||((f.zdrada||!f.osobno)&&rel(f,'PSL')>=2));
 if(!f.td&&!f.otwarta&&!f.samodzielna&&(!f.biura||f.zdrada)){f.upadek=true;assemble(s,'pl','N',1)}});
decision('raty','19.07','Warunki wypłat',f=>f.postoj?'Zamówienia stoją od lutego. Rząd żąda wspólnego poręczenia przed uruchomieniem programu w całym kraju.':'Rząd chce rozszerzyć lutowe poręczenia na cały przemysł. Odpowiedzialność miast wzrośnie dwukrotnie.',
 [opt('wplata','Zgódźmy się na udział miast w kosztach. Ochronimy zatrudnienie kosztem inwestycji lokalnych.','s++ R+ PP+'),opt('rezerwa','Zachowajmy rezerwę na odszkodowania dla gmin. Rząd będzie musiał znaleźć własne finansowanie.','s- R- PP-')]);
government('kraj','23.07','Rząd uruchamia drugą część programu',f=>(f.A?'Braun wypłaca środki najpierw zakładom reprezentowanym w Izbie.':f.B?'Bosak dopuścił do negocjacji zakłady polecone przez kluby parlamentarne.':'Wolski obejmuje gwarancjami przede wszystkim gminy z ugodą prezydencką.')+
 (f.ruszylo?' Po uruchomieniu gwarancji banki wznowiły kredytowanie. Rośnie produkcja w całym kraju.':' Bez wystarczających gwarancji banki odrzuciły większość wniosków. W przemyśle spadło zatrudnienie. '+
 (f.A?'Zyskują związki prowadzące protest.':f.B?'Firmy pozbawione głosu popierają środowisko Mentzena.':'Poszkodowane gminy zwracają się do ludowców.')),
 (f,s)=>{f.ruszylo=!!(f.wplata||f.C&&f.nadzor||f.B&&f.kolegium||f.A&&f.skarga);
 const chief=f.A?'bra':f.B?'bos':'kat';
 f.ruszylo?macro(s,1,'ko',chief,13):macro(s,-1,chief,f.A?'raz':f.B?'men':'psl',14)});
meeting('29.07');
decision('teresa','04.08','Teresa Wójcik wygrywa wybory',f=>[
 'Po powtórzeniu głosowania w Gdańsku nocna zmiana wybrała Teresę Wójcik. Związkowcy chcą, żeby podpisała także porozumienie płacowe.',
 f.protest?'W styczniu zażądaliśmy nowych wyborów przed zawarciem ugody. Odsunięcie Wójcik złamie nasze zobowiązanie.':'W styczniu poparliśmy wypłatę pierwszej raty. Wójcik otrzymała mandat na Kongres. Aby przejęła rokowania, załoga musi osobno upoważnić ją do negocjacji.'
],[opt('teresa',f=>f.protest?'Uznajmy jej mandat do rokowań. Odłóżmy podpisanie umowy do jej powrotu.':'Zwołajmy głosowanie nad pełnomocnictwem Wójcik. Opóźni to wypłatę raty.','k- PS+ l+'),opt('zarzadZw','Zostawmy podpis zarządowi związku, żeby wypłaty ruszyły bez zwłoki.','k++ PS- l-')]);
dispute('k',2,'05.08','Konserwatyści żądają wiążącego głosu wybranej delegatki przy zawarciu ostatecznej umowy.','Uzależnijmy ostateczną ugodę od podpisu Wójcik.','Pozostawmy ostateczną decyzję centrali związku.','l+',f=>f.protest&&f.zarzadZw);
decision('protokol','08.08','Gwarancja dla podwykonawców','W styczniu obiecaliśmy wysłuchanie podwykonawców. Zjednoczona Lewica proponuje przekazać im protokół komisji, który daje prawo zwołania przesłuchań nawet po sprzeciwie władz partii.',
 [opt('protokol','Oddajmy protokół załogom. Nie będziemy mogli odwołać ich wystąpienia.','ZL+ p- l+'),opt('schowek','Zachowajmy prawo ustalania terminu w klubie.','ZL- p+ l-')],f=>f.zl&&f.zalogi);
decision('pracujaca','08.08','Wspólny wniosek z przemysłu','Polska Pracująca chce publicznego wykupu zadłużonych fabryk. Rozwój Plus wniósł do partii program inwestycji, Razem prawo załóg do wyznaczania połowy zarządu. Oba warunki obejmą również firmy prywatne.',
 [opt('wykup','Przyjmijmy warunki wykupu. Ograniczymy prawa dotychczasowych właścicieli.','PP++ l+'),opt('odmowaPP','Odrzućmy wykup. Zostawimy akcje w rękach obecnych właścicieli.','PP-- l-')],f=>f.pp);
decision('dwaKluby','08.08','Dwie delegacje pracowników','Razem i Nowa Lewica zachowały odrębne kluby. Oba chcą reprezentować pracowników przy rozmowach o przyszłym rządzie. Razem uzależnia wspólne stanowisko od prawa załóg do zawetowania porozumienia.',
 [opt('wetaZalog','Przyznajmy załogom prawo weta. Ryzykujemy, że odrzucą cały program.','R++ NL- p-'),opt('osobneKluby','Zawrzyjmy dwie umowy bez prawa weta. Razem zażąda osobnej gwarancji dla pracowników.','R- NL+ l-')],f=>!f.pp&&!f.zl);
decision('slowo','11.08','Kto ma prawo do odwołania?',f=>f.A?'Izba dopuszcza wyłącznie skargi zrzeszeń. Senat chce przyjmować także wnioski pojedynczych członków.':f.B?'Kolegium przyjmuje wnioski samych klubów. Senatorowie chcą otworzyć własne posiedzenia dla pominiętych.':'Prezydenckie biuro rozpatruje skargi gmin za zamkniętymi drzwiami. Senatorowie chcą przyjmować je publicznie.',
 [opt('skargiOb','Otwórzmy posiedzenia Senatu. Zeznania pozostaną publiczne także po ugodzie.','l- p- k+'),opt('mediacja','Zapewnijmy poufne rozmowy w zamian za szybsze ugody.','l++ k- p+')]);
dispute('l',2,'13.08','Liberałowie chcą, aby członkowie mogli sprawdzić, kto wystawił upoważnienia do zawarcia ugód. Samych zeznań świadków nie ujawniamy.','Otwórzmy wykaz pełnomocnictw. Wstrzyma to część lokalnych ugód.','Utrzymajmy poufność pełnomocnictw.','s+',f=>f.ugodal&&f.mediacja);
decision('kopie','19.08','Archiwum ministerstwa','Urzędnicy proponują wydać kopie poleceń, na podstawie których Rudzki odrzucał delegatów. Żądają zwolnienia z odpowiedzialności. Dawne SLD obawia się utraty dowodów, a poszkodowani żądają przesłuchań.',
 [opt('ochrona','Pozwólmy dawnemu SLD uzyskać od prawicy gwarancję ochrony urzędników. Ułatwi to amnestię także bez nas.','p++ NL+ ZL+'),opt('swiadkowie','Zaproponujmy ochronę wyłącznie świadkom po złożeniu zeznań. Część urzędników odmówi wydania akt.','p- NL- ZL-')]);
dispute('p',1,'21.08','Progresywiści żądają miejsca dla poszkodowanych w komisji badającej odmowy ministra. Urzędnicy grożą wycofaniem się z rozmów.','Zarezerwujmy połowę miejsc dla odrzuconych delegatów.','Pozostawmy komisję wyłącznie w rękach posłów.','l+',f=>f.zalogi&&f.ochrona);
meeting('29.08');
decision('pis','03.09','Kto układa listy PiS?',f=>[
 'Izba chce przyznać swoim delegatom pierwszeństwo przy wskazywaniu kandydatów PiS. W kilku okręgach rekomendacje zastąpiły już głosowania członków.',
 f.skarga?'Związkowcy dostarczyli dowody. Zgodnie z umową musimy uwzględnić wszystkich odwołanych działaczy.':f.hala?'Na zjazdach w udostępnionych przez nas salach okręgi zakwestionowały rekomendacje.':'Potrzebujemy dowodów, że prezydium przekroczyło uprawnienia. Inaczej odwołania okręgów upadną.',
 'Związkowcy chcą przywrócenia zarządów. Bosak proponuje uzależnić każdą nominację od weta delegatów. Poparcie jego rozwiązania utrwali udział Izby w wyborach.'
],[opt('zjazdy','Poprzyjmy powtórzenie zjazdów PiS. Odzyskamy partnerów, jeśli skargi się utrzymają.','PS+ l-'),opt('wetoBos','Poprzyjmy prawo weta delegatów. Bosak ograniczy władzę premiera kosztem zarządów PiS.','PS-- KF+ UN+')],f=>f.A);
decision('gosc','03.09','Sprzeciw w klubie premiera',f=>f.unia?'Braun chce bronić zwierzchnictwa delegatów nad posłami. Bosak odmawia mu poparcia klubu. Obaj należą do Unii Narodowej. Otwarcie komisji pozwoli Braunowi wystąpić przeciw własnemu premierowi.':'Klub Bosaka odmówił głosu przedsiębiorcom, którzy zaskarżyli składki. Mentzen grozi rozłamem, jeżeli pozostawimy organizacje bez możliwości odwołania.',
 [opt('komisja','Otwórzmy komisję dla odrzuconych gości. Nasz klub również podda się kontroli.','l- NN+'),opt('zamknij','Utrzymajmy rozstrzygnięcia przewodniczących klubów.','l+ NN-',f=>!f.kolegium),opt('odroczenie','Zostawmy otwartą antenę, ale odłóżmy przesłuchanie do grudnia.','p+ NN-',f=>f.kolegium)],f=>f.B);
decision('rezyserka','05.09','Dokumenty w reżyserce','Radio przechowuje odmowy wystąpień i nazwiska wnioskodawców. Udostępnienie ich senatorom ujawni także odmowy naszego klubu.',
 [opt('wgladB','Otwórzmy dokumentację komisji, również w sprawach naszych krytyków.','l- p-'),opt('tajneB','Zachowajmy tajemnicę korespondencji gości z klubami.','l+ k-')],f=>f.B);
decision('oferta','03.09','Lista prezydenta',f=>f.stol?'W radzie wierzycieli zobaczyliśmy klauzulę wiążącą spłatę długów z kandydowaniem z listy PdR. Ujawnienie dokumentu będzie oznaczało utratę miejsca w radzie.':'Po naszej skardze trzy gminy wydały kopie umów. Wolski oferuje wycofanie klauzul wyborczych dla tych gmin w zamian za milczenie o pozostałych.',
 [opt('ujawniamy','Pokażmy treść umów wszystkim radom. Wyjdziemy z negocjacji Pałacu.','l- PSL+ s+'),opt('milczymy','Utrzymajmy poufność. Ocalimy ugody zainteresowanych gmin.','l++ s- PSL-')],f=>f.C);
decision('redukcja','05.09','Rada wierzycieli','Prezydent proponuje przenieść całą obsługę zadłużenia do PdR. Niezależna rada miast utrzyma się tylko pod warunkiem opłacenia własnych prawników.',
 [opt('patronat','Przekażmy obsługę Pałacowi. Mniejsze ugrupowania stracą własne zaplecze.','l+ PL-'),opt('wlasna','Pokryjmy koszt niezależnej rady z pieniędzy na kampanię KO.','s- PSL+ PL+')],f=>f.C);
decision('klauzula','09.09','Zastrzeżenia do porozumienia','Związkowcy PiS żądają, aby każdy klub mógł ogłosić zdanie odrębne przed zjazdem PdR. Prezydent oferuje w zamian wspólne negocjacje w sprawie miejsc pracy.',
 [opt('jednosc','Uznajmy wspólną reprezentację. Stracimy samodzielny głos na zjeździe.','PS- s-'),opt('odrebne','Zastrzeżmy odrębne wystąpienia. PiS utrzyma własne struktury.','PS+ l-')],f=>f.C);
congress('prawica','12.09',f=>f.A?'Okręgi PiS głosują':f.B?'Kto kieruje prawicą?':'Zjazd PdR',f=>f.A?
 (f.stopList?'Zjazdy odrzuciły nominacje Izby. Trzynastu związkowców rozpoczyna rozmowy z nami o zmianie rządu.':f.wetoBos?'Bosak wywalczył dla delegatów prawo weta. Braun nie może sam wyznaczać kandydatów. PiS nadal negocjuje listy z Izbą.':'Bez wspólnie złożonych skarg zjazdy utrzymały nominacje Izby. Związkowcy nie zaryzykują otwartego buntu.') :
 f.B?(f.pozna?'Mentzen wyprowadził Nową Nadzieję po utajnieniu odmów. Ruch Narodowy natychmiast tworzy z Braunem Unię Narodową. Bosak pozostaje premierem.':
 f.braunGora?'Po otwarciu komisji Braun przekonał delegatów, że Bosak tłumi sprzeciw. Odzyskuje kierownictwo Unii Narodowej. Bosak pozostaje premierem, ale do zmiany regulaminu potrzebuje już głosów spoza swojego klubu.':
 f.unia?'Bosak utrzymał Unię Narodową pod kontrolą posłów. Delegaci Brauna nie zdobędą głosu bez ich zgody.':'Po ustępstwach w sprawie odmów Mentzen pozostaje w Konfederacji. Przedsiębiorcy będą mogli złożyć odwołanie.'):
 ['Nawrocki przyjmuje do Porozumienia dla Rzeczypospolitej całe grupy posłów. Za wspólny klub oferuje swoim partnerom stały udział w podziale gwarancji.',
 ...f.zjazdP,'PSL pozostaje osobnym klubem. '+(f.pslP?'Podpisuje umowę wyborczą z PdR i żąda od nas wypłat z góry.':'Odrzuca wspólną listę z Pałacem.')],
 (f,s)=>{
 if(f.A){
  f.stopList=!!(f.zjazdy&&(f.skarga||f.hala&&f.cech||f.rewizja&&f.protokoly));
  transfer(s,f.stopList?'bra':'prez',f.stopList?'prez':f.wetoBos?'bos':'bra',13);
 }else if(f.B){
  if(!f.unia&&f.zamknij&&f.tajneB){nationalUnion(s);f.pozna=true}
  else if(f.unia&&f.komisja&&!f.wgladB){f.braunGora=true;transfer(s,'ko','bra',12)}
 }else{
  f.zjazdP=[];
  const join=(u,label,cause)=>{move(s,u,'PdR');f.zjazdP.push(label+' · '+cause)};
  if(f.td&&f.patronat){f.td=false;f.zjazdP.push('PSL odrzuca zjednoczenie centrum z Pałacem. Trzecia Droga rozpada się. Polska 2050 zachowuje własny klub.')}
  else if(party(s,'pl')==='PL'&&f.patronat&&!f.samodzielna)join('pl','Polska 2050','Po oddaniu rady wierzycieli Pałacowi działacze przechodzą za swoimi sprawami.');
  if(f.chd&&f.parafie&&f.patronat)join('ch','Chrześcijańska Demokracja','Pałac uznał samodzielne wybory szkół.');
  if(f.rp&&!f.pp&&f.ruszylo)join('mor','Rozwój Plus','Realizacja zamówień przekonała Morawieckiego.');
  if(f.unia&&f.protokoly){
   assemble(s,'bra izb','KKP',0);f.unia=false;
   f.zjazdP.push('Protokoły ujawniły nominacje Brauna poza kontrolą narodowców. Unia Narodowa rozpada się.');
   if(f.jednosc)join('bos','Ruch Narodowy','Prezydent uznał mandaty odrzucone przez Brauna.');
   else assemble(s,'bos','RN',1);
  }
  if(f.jednosc&&f.milczymy&&f.patronat)join(f.rp?'prez trz':'prez trz mor','PiS','Bez dowodów nacisku na gminy działacze zgodzili się rozwiązać partię.');
  else f.zjazdP.push('PiS zachowuje własny klub i prawo samodzielnego głosu.');
  f.pslP=f.jednosc&&!f.nadzor;f.srP=f.sr&&f.patronat&&!f.zgodaSR;
  if(f.srP)f.zjazdP.push('Samorządna Rzeczpospolita podpisuje umowę wyborczą z PdR, zachowując własny klub.');
  s.note.push('PdR ma '+seats(s).PdR+' mandatów. Wspólne listy nie dodają mu głosów w Sejmie.');
 }
});
decision('sieci','13.09','Kto dotrze do okręgów?',f=>f.td?'Oba kluby Trzeciej Drogi żądają wspólnego wystąpienia w powiatach. Chcą móc ogłosić także sprzeciw wobec naszego programu.':'Potrzebujemy niezależnego sposobu informowania powiatów o warunkach rządu. Kuria oferuje sale parafialne pod warunkiem udziału również przeciwników KO. Nasi działacze chcą spotkań tylko dla sygnatariuszy wniosku.',
 [opt('wspolnyGlos','Otwórzmy spotkania dla przeciwników. Zgodzimy się na publikację wszystkich stanowisk.','l- k- p+'),opt('sygnatariusze','Przeznaczmy zebrania na uzgadnianie wspólnego programu. Prawo głosu dostaną sygnatariusze.','p- l+ k+')]);
decision('spis','15.09','Ilu obywateli popiera rząd?',f=>f.A?'Izba zsumowała członków wszystkich zrzeszeń. Jednego rolnika może reprezentować gmina, spółdzielnia i parafia. W rezultacie premier ogłosił poparcie większe od liczby wyborców o sześć milionów.':'Senat chce zbadać, ile osób naprawdę upoważniło '+(f.B?'kluby do decydowania o dostępie do radia.':'Pałac do negocjowania umów gmin.')+' Audyt wymaga porównania spisów z nazwiskami.',
 [opt('audyt','Przeprowadźmy niezależną kontrolę spisów, także naszych pełnomocnictw.','l- s+'),opt('bezDanych','Chrońmy nazwiska. Opublikujmy tylko szacunek bez możliwości sprawdzenia powtórzeń.','l+ s-')]);
government('kryzys','19.09',f=>f.kryzys?'Gwarancje nie wystarczyły':'Wypłaty obejmują cały kraj',f=>[
 f.A?'Premier nakazał bankowi państwowemu honorować wykaz Izby. '+(f.stopList?'Po unieważnieniu nominacji bank przyjmuje również odwołania okręgów.':'Zakłady bez rekomendacji nie otrzymają kredytów.'):
 f.B?'Bosak przyznał kredyty przedsiębiorstwom zgłaszanym w audycjach klubowych. '+(f.komisja||f.kolegium?'Po otwarciu debaty firmy spoza klubów także uzyskują finansowanie.':'Firmy bez poparcia klubu tracą płynność.'):
 'Wolski uruchomił państwową spłatę zadłużenia. '+(f.nadzor||f.patronat?'Gwarancje obejmują większość gmin.':'Gminy bez ugody zamrażają inwestycje.'),
 f.kryzys?'W całym kraju spada zatrudnienie u dostawców. '+(f.audyt?'Nasz audyt ujawnił skalę wykluczenia. Więcej wyborców ufa teraz nam.':'Na proteście zyskują bezpośredni przedstawiciele pominiętych środowisk.'):'Dostawcy otrzymali zapłatę, zakłady wznawiają nabór. Zyskuje obóz premiera.'
],(f,s)=>{f.kryzys=!(f.A?f.stopList:f.B?f.komisja||f.kolegium:f.nadzor||f.patronat);
 const gov=f.A?'bra':f.B?'bos':'kat';
 f.kryzys?macro(s,-1,gov,f.audyt?'ko':f.A?'raz':f.B?'men':'psl',18):macro(s,1,'ko',gov,11);
 if(f.A&&s.poll[party(s,'bra')]<65){f.slaby=true;s.note.push('Poparcie klubu Brauna spadło poniżej 6,5%. Posłowie Izby dopuszczają rozmowy o zmianie premiera. Mandaty zachowują.')}});
decision('krytycy','21.09','Odpowiedź na spadek zatrudnienia',f=>f.A?'Związki chcą wystąpić przeciw selekcji zakładów, ale odmawiają poparcia naszej kandydatki bez gwarancji dla przemysłu.':f.B?'Przedsiębiorcy proszą o wystąpienie poza kontrolą kolegium. Oddanie naszej audycji oznacza utratę czasu na prezentację kandydatki.':'Gminy proszą o objęcie ich miejską gwarancją, zanim przystąpią do PdR. Oznacza to rezygnację z rezerwy na grudzień.',
 [opt('pomoc','Przyjmijmy żądania poszkodowanych. Zyskamy ich publiczne poparcie kosztem własnej kampanii.','s+ p-'),opt('samodzielnie','Zachowajmy środki na grudzień. Poszkodowani wystąpią pod własnym szyldem.','s- p+')],f=>f.kryzys);
meeting('23.09');
decision('archiwa','25.09','Amnestia za archiwum',(f,s)=>[
 names(realLeft(s))+' negocjuje z urzędnikami wydanie rejestru skarg. Dawne SLD chce ustalić, kto polecił Rudzkiemu odrzucać wnioski. W zamian urzędnicy żądają zbiorowej amnestii i zamknięcia przesłuchań.',
 f.ochrona?'W sierpniu pozwoliliśmy negocjować z prawicą. Większość rządowa może teraz przyjąć amnestię bez nas.':'Bez porozumienia z nami brakuje głosów za amnestią.',
 allyLeft(s)?'Dzięki współpracy z lewicą możemy jeszcze negocjować wydawanie dokumentów partiami.':'Klub odmawia nam dostępu do negocjacji. O przyjęciu jego propozycji zdecydujemy w Sejmie.'
],[opt('prosSLD','Poprośmy lewicę o wynegocjowanie dostępu do akt bez zamykania przesłuchań.','',(f,s)=>allyLeft(s)),opt('amnestia','Poprzyjmy pełną amnestię, aby natychmiast uzyskać rejestr.','p++ l-'),opt('przeciw','Głosujmy przeciw amnestii. Domagajmy się zeznań każdego urzędnika.','p- l+')]);
decision('partieAkt','28.09','Pierwsze zeznania','Lewica wynegocjowała wydawanie dokumentów po zeznaniach każdego urzędnika. Pełnego rejestru nie zobaczymy przed grudniowym głosowaniem.',
 [opt('etapy','Zgódźmy się na opóźnienie. Załogi zachowają prawo do przesłuchań.','p- l+'),opt('amnestia','Wybierzmy pełny rejestr za amnestię.','p++ l-'),opt('przeciw','Odrzućmy także ochronę indywidualną. Dawne SLD może szukać innych głosów.','p- NL- ZL-')],f=>f.prosSLD);
news('wynikAkt','01.10','Sejm',f=>f.am?'Sejm uchwalił amnestię':'Przesłuchania trwają',f=>[
 f.am?(f.amnestia?'Nasz klub pomógł uchwalić zbiorową amnestię.':'Mimo naszego sprzeciwu dawne SLD skorzystało z uzyskanej w sierpniu obietnicy prawicy. Ustawa przeszła bez naszych głosów.')+' Rejestr wskazuje odpowiedzialnych za odmowy. Komisja zamyka przesłuchania.':
 f.etapy?'Urzędnicy zeznają kolejno. Dostaliśmy pierwszą część akt. Komisja przesłucha świadków.':'Bez umowy z prawicą zabrakło większości za amnestią. Urzędnicy zatrzymali akta, lecz świadkowie mogą zeznawać.',
 f.am&&f.zl?'Razem uzależnia pozostanie we wspólnej partii od publicznego wysłuchania załóg poza komisją.':'Poszkodowani domagają się prawa do opublikowania własnych zeznań.'
],(f,s)=>{f.am=!!(f.amnestia||f.przeciw&&f.ochrona);if(f.am&&f.zl)effects(s,'ZL-')});
dispute('p',2,'02.10','Progresywiści żądają jawnego posiedzenia klubu z poszkodowanymi. Komisja rządowa nie może już zagwarantować im głosu przed grudniem.','Oddajmy poszkodowanym posiedzenie programowe. Odłożymy prezentację programu.','Zachowajmy posiedzenie wyłącznie dla członków klubu.','l+',f=>f.zalogi&&f.am);
decision('prezydentMiasta','10.10','Wynik prawyborów',f=>f.sr?'Po odejściu samorządowców miejscowe koło nadal broni kandydatki wybranej w prawyborach. Centrala chce powierzyć kierownictwo kampanii negocjatorowi klubu.':'Koła wybrały w prawyborach szefową kampanii. Zarząd krajowy unieważnił wynik, bo wybrana kandydatka odmawia podpisywania umów w imieniu gmin. Regiony żądają przywrócenia jej mandatu.',
 [opt('przywroc','Przywróćmy zwyciężczynię prawyborów. Umowy lokalne będą zatwierdzać koła.','s- l+ PSL+'),opt('rozwiaz','Rozwiążmy koło i utrzymajmy decyzję centrali. Pełnomocnik podpisze umowę sam.','s++ l-')]);
dispute('s',2,'12.10','Samorządowcy żądają, żeby członkowie mogli zablokować decyzję zarządu o rozwiązaniu koła.','Przyznajmy członkom prawo weta. Będziemy potrzebować zgody okręgów.','Odrzućmy weto. Pełna odpowiedzialność zostanie przy zarządzie.','l+',f=>f.rozwiaz&&(f.ugodas||f.miasta));
decision('ustrój','18.10','Zjazd Koalicji Obywatelskiej',(f,s)=>[
 'Przed rozmowami o nowym rządzie musimy wskazać, kto zaciągnie zobowiązania w imieniu całej partii. Zwolennicy Tuska bronią jednej odpowiedzialności przed wyborcami.',
 f.sr?'Samorządowcy założyli osobną partię. Zjazd rozpatruje zakres kontroli pozostałych kół.':strong(f)?'Regiony uzyskały własne pełnomocnictwa. Mogą przekształcić KO w federację komitetów.'+(f.przywroc?' Przywrócenie wyniku prawyborów skłoniło Trzaskowskiego do startu w wyborach przewodniczącego.':' Odrzucenie wyniku prawyborów zamknęło drogę do kandydatury Trzaskowskiego.'):'Za mało regionów zachowało niezależne pełnomocnictwa, by postawić wniosek o federację.'
],[opt('tusk','Powierzmy Tuskowi krajowy mandat w sprawie rządu. Gminy zachowają kontrolę nad umowami lokalnymi.','s+ l-',always),
 opt('kola','Pozostawmy Tuska na czele partii, ale poddajmy umowę ratyfikacji kół.','l+ s-'),
 opt('trzask','Poprzyjmy Trzaskowskiego. Koła zatwierdzą kandydatkę, a gminy zyskają wpływ na program.','PSL++ s-',f=>!f.sr&&strong(f)&&f.przywroc),
 opt('ro','Przekształćmy KO w Ruch Obywatelski. Komitety będą mogły odmówić podpisu.','PSL+ s- l+',f=>!f.sr&&strong(f), (f,s)=>assemble(s,Object.keys(units).filter(u=>party(s,u)==='KO').join(' '),'RO'))]);
function strong(f){return [f.miasta,f.kolo,f.regiony].filter(Boolean).length>=2}
meeting('20.10');
decision('kandydatka','24.10','Kandydatka na premiera',f=>[
 'Marszałkini Senatu Małgorzata Kidawa-Błońska zgadza się stanąć na czele rządu. Chce przywrócić jawne prace parlamentu i uniezależnić rząd od '+(f.A?'prezydium Izby.':f.B?'kolegium klubów.':'biura ugód Nawrockiego.'),
 f.tusk?'Tusk ma zgodę na negocjacje. Pozostaje ustalić granice programu.':'Koła muszą zatwierdzić mandat kandydatki. Wcześniejsza zgoda przyspieszy negocjacje, ale ograniczy późniejsze ustępstwa.'
],[opt('zgoda','Zbierzmy już teraz podpisy pod ograniczonym programem przywrócenia jawności.','s- l-'),opt('zwloka','Zaczekajmy na warunki partnerów. W grudniu możemy potrzebować osobnej ratyfikacji.','s+ p-')]);
decision('radiowa','27.10','Ostatnia transmisja regionalna',f=>f.A?'PiS chce powtórzyć głosowania w okręgach. Publiczne przesłuchanie może przełamać opór działaczy związanych z Izbą. Na ten sam dzień marszałkini Senatu zwołała jawne posiedzenie o prawach opozycji.':
 f.B?'Bosak oddał klubom ostatnią transmisję przed decyzją o stałym regulaminie. Wykaz odmów może przekonać posłów PiS. Własne audycje regionów pozostaną dostępne także po naszej porażce.':
 'Pałac żąda wyłączności na publikację ugód. Możemy oddać transmisję związkowcom PiS albo zorganizować odrębne pasmo gmin, które przetrwa grudniowe głosowanie.',
 [opt('odwolanie',f=>f.A?'Transmitujmy zjazdy PiS. Spróbujemy odblokować głosy trzynastu.':f.B?'Pokażmy odmowy klubów i zażądajmy od PiS otwarcia komisji.':'Oddajmy antenę przeciwnikom centralizacji, aby odzyskać podpisy związkowców.','PS+ l+'),
 opt('dziennik',f=>f.A?'Pokażmy obrady Senatu. Utrwalimy prawo do publikacji sprzeciwu po ewentualnej przegranej.':'Ustanówmy niezależne pasmo regionów. Utrzymamy je nawet po porażce w Sejmie.','l- PL+ s-')]);
decision('zrodlo','30.10','Podpisy z okręgów',f=>f.A?'Związkowcy pytają, czy w przyszłym rządzie przywrócimy dawne zjazdy PiS także tam, gdzie nominaci Izby pokonali naszych sojuszników.':f.B?'Związkowcy chcą dostępu do debaty bez pozwolenia przewodniczącego PiS. Wymaga to również rezygnacji z naszej kontroli nad zaproszeniami.':'Związkowcy chcą ujawnienia wszystkich klauzul wyborczych, także podpisanych przez nasze miasta.',
 [opt('obietnica','Przyjmijmy ten warunek również wbrew własnym działaczom.','PS+ s+'),opt('odmowa13','Odmówmy zobowiązania. Poszukamy głosów w innych środowiskach.','PS-- s-')],(f,s)=>party(s,'trz')==='PS');
government('termin','03.11','Rząd wyznacza termin',f=>[
 f.A?'Braun uzyskał od koalicjantów zgodę na stałe kierowanie wszystkich projektów rządu do Izby przed wniesieniem ich do Sejmu. Senat formalnie pozostaje. Premier zobowiąże się jednak wycofać każdą propozycję odrzuconą przez delegatów.':
 f.B?'Bosak wynegocjował stały regulamin konsultacji. Jedynie goście zgłoszeni przez kierownictwa klubów zostaną wysłuchani przed przyjęciem projektu przez rząd. Nasze czasowe wyjątki wygasną.':
 'Wolski zapowiedział wieloletnie porozumienie z bankami. O dostępie gmin do restrukturyzacji długów będzie rozstrzygać biuro prezydenta. Po podpisaniu zmiana zasad będzie wymagała zgody wierzycieli.',
 'Gabinet przyjmie porozumienie na posiedzeniu w rocznicę zaprzysiężenia, 13 grudnia. Nasz wniosek o zmianę premiera Sejm rozpatrzy tego samego dnia przed posiedzeniem rządu.'
]);
decision('bezPartnerow','04.11','Głosy bez umowy z centrum',f=>f.upadek?'Po rozwiązaniu klubu Polski 2050 posłowie będą wracać po zgodę do okręgów. Żądają zwrotu kosztów niezależnej obsługi wniosków.':'Centrum nie zapewniło nam wspólnej większości. Związkowcy z okręgów przemysłowych chcą wiedzieć, czy w przyszłym rządzie oddamy załogom nadzór nad programem zamówień.',
 [opt('regionalne','Dajmy okręgom własny budżet na kontrolę zamówień. Ograniczymy swobodę przyszłego ministra.','l+ s- R+'),opt('budzet','Utrzymajmy budżet krajowy. Poseł będzie odpowiadał za głos bez lokalnego weta.','l- s+ R-')],f=>!f.td&&!f.samodzielna);
decision('dowody','05.11','Wykaz odpowiedzialnych',f=>f.am?'Amnestia pozwoliła uzyskać pełny wykaz poleceń ministra. Publikacja utrudni nam zdobycie głosów urzędników Izby, ale pozwoli poszkodowanym domagać się odszkodowań.':f.etapy?'Mamy pierwsze protokoły zeznań. Możemy je wydać przed zakończeniem prac, ryzykując wycofanie pozostałych świadków.':'Bez akt Rudzkiego mamy jedynie oświadczenia poszkodowanych. Ich publikacja może narazić autorów na ponowną odmowę ministra.',
 [opt('publikacja','Za zgodą poszkodowanych opublikujmy dostępne dowody. Zabezpieczymy roszczenia.','p- l- PS-'),opt('archiwizacja','Zabezpieczmy dokumenty w Senacie do zakończenia negocjacji.','p+ PS+ l+')]);
decision('ostatnie','11.11','Ostatnie wysłuchanie',f=>[
 'Po amnestii komisja nie przesłucha podwykonawców. Jeśli nie wystąpią publicznie przed głosowaniem władz lewicy, z partii odejdzie czternaścioro posłów Razem.',
 'Załogi mogą jeszcze wystąpić '+(f.A?'na otwartym posiedzeniu Senatu.':f.B?'w naszym paśmie radiowym.':'w transmitowanej debacie o ugodach.')+' Ten termin zarezerwowaliśmy na prezentację kandydatki.'
],[opt('oddaj','Oddajmy termin załogom. Kandydatkę przedstawimy dopiero w grudniu.','p- ZL+'),opt('premiera','Przedstawmy kandydatkę. Przyjmujemy ryzyko rozpadu lewicy.','p+ ZL-')],f=>f.zl&&f.am&&!f.protokol&&!f.sporp2Tak);
congress('razem','12.11',f=>f.rozpadZL?'Razem opuszcza Zjednoczoną Lewicę':'Lewica utrzymuje wspólny klub',f=>f.rozpadZL?[
 'Po amnestii zabrakło publicznego wysłuchania. Razem wycofuje 14 posłów. '+(f.post?'Byli progresywiści KO i Nowa Lewica tworzą Partię Postępu z 40 mandatami.':'Nowa Lewica zachowuje 25 mandatów.'),
 f.zalogi?'Obiecaliśmy załogom wystąpienie już w styczniu. Razem odmawia kolejnej umowy.':f.przeciw?'Głosowaliśmy przeciw amnestii. Razem jest gotowe negocjować osobno.':'Poparliśmy amnestię. Razem odmówiło dalszych rozmów.'
]:[f.protokol?'Dzięki przekazanemu w sierpniu protokołowi załogi samodzielnie zwołały wysłuchanie.':f.sporp2Tak?'Ugoda z progresywistami dała poszkodowanym posiedzenie klubu.':'Oddaliśmy załogom czas naszej kandydatki.','Razem pozostaje we wspólnej partii. Utrzymanie porozumienia wymaga uznania zeznań załóg.'],
 (f,s)=>{if(!f.protokol&&!f.oddaj&&!f.sporp2Tak){
  f.rozpadZL=true;f.zl=false;
  assemble(s,'raz','R',f.przeciw&&!f.zalogi?f.rBefore+1:0);
  assemble(s,f.post?'prog nl':'nl',f.post?'PaP':'NL',f.post?1:f.nlBefore);
 }else{f.hearing=true;effects(s,'ZL+')}},f=>f.zl&&f.am);
decision('podpisyR','14.11','Czternaście podpisów','Razem docenia nasz sprzeciw wobec amnestii. Proponuje poprzeć rząd na sto dni pod warunkiem wysłuchania pracowników na pierwszym posiedzeniu.',
 [opt('prosRaz','Poprośmy o podpisy i zarezerwujmy pierwsze posiedzenie dla załóg.','R+ l+'),opt('bezRaz','Nie zobowiązujmy kandydatki. Zachowamy swobodę ułożenia programu.','R--')],f=>f.rozpadZL&&f.przeciw&&!f.zalogi&&good(f,'R'));
decision('niezalezni','16.11','Poparcie poza klubami',(f,s)=>'Po sporach o gwarancje i zadłużenie gmin '+(f.pslP?'PSL współpracuje wyborczo z Pałacem. Żąda wypłat przed głosowaniem.':'ludowcy chcą wypłaty odszkodowań przed głosowaniem. Gwarancja miast może ją zastąpić, jeśli PSL ufa naszej reprezentacji.')+' Wypłata zmniejszy rezerwę przyszłego gabinetu.',
 [opt('przed','Zabezpieczmy wypłaty z góry. Kandydatka przyjmie zobowiązania gmin.','PSL++ l+ SR+'),opt('po','Zostawmy rozliczenie następnemu rządowi. Będziemy potrzebować gwarancji partnerów.','PSL- l-')]);
decision('mandaty','19.11','Potwierdzenie umowy',f=>f.td?'PSL i Polska 2050 muszą uzgodnić wspólne stanowisko. Niezależny dostęp do anteny kosztuje nas czas kampanii.':'Okręgi proszą o osobną ratyfikację. '+(f.zwloka&&!f.tusk?'Po odłożeniu decyzji w październiku bez niej część naszego obozu nie może poprzeć wniosku.':'Przyjęcie ich poprawek ograniczy swobodę nowego gabinetu.'),
 [opt('mandaty','Poddajmy umowę pod głosowanie w okręgach. Uszanujemy ich odrębne warunki.','s- l+ SR+'),opt('pasmo','Zagwarantujmy niezależną antenę przed głosowaniem. Odłożymy ratyfikację do grudnia.','PL+ POt+ l-')]);
decision('rozliczenie','21.11','Głos poszkodowanych',f=>f.inspekcja?'Po naszym styczniowym zawiadomieniu inspektor potwierdził zaległości wobec podwykonawców. Dziś ich pełnomocnicy chcą objąć roszczenia wspólną ugodą.':f.zalogi?'Podwykonawcy przypominają o naszej styczniowej obietnicy. Chcą wiedzieć, czy autorzy skarg będą mieli prawo weryfikować wypłaty.':'Organizacje spoza ministerialnego rejestru chcą samodzielnie kontrolować wypłaty. Związki obawiają się, że utracą wyłączne prawo do rokowań.',
 [opt('odszkodowania','Pozwólmy poszkodowanym kontrolować wypłaty nawet przy sprzeciwie związku.','p- R+ PS-'),opt('przezZwiazek','Pozostańmy przy pośrednictwie związków. Zyskamy pomoc w rozmowach z posłami PiS.','PS+ p+')]);
decision('fundament','22.11','Co zostanie z porozumienia?',f=>f.A?'Delegaci żądają zachowania biura Izby z prawem opinii. W zamian część z nich może wycofać poparcie dla premiera.':f.B?'Posłowie chcą zachować udział klubów w rozdziale anteny. Rezygnują z wyłączności, jeśli zachowają pierwszeństwo.':'Pracownicy Pałacu gotowi są ujawnić umowy, jeśli następny gabinet zagwarantuje utrzymanie już podpisanych ugód.',
 [opt('ustepstwo',f=>f.A?'Pozostawmy Izbie głos doradczy. Możemy uzyskać głosy jej delegatów.':f.B?'Przyznajmy klubom pierwszeństwo. Ułatwi to związkowcom poparcie wniosku.':'Utrzymajmy podpisane ugody. Ułatwi to gminom zerwanie współpracy z Pałacem.','PS+ PSL+ l+'),opt('zerwanie','Odrzućmy dalsze przywileje. Będziemy musieli uzyskać większość bez tych ustępstw.','l- p-')]);
meeting('26.11');
decision('wybrzeze','24.11','Dziewięcioro z Wybrzeża','W lutym poparliśmy sprzedaż odlewni bez czternastu dni na plan załogi. Dziewięcioro naszych posłów uzależnia poparcie kandydatki od prawa pracowników do wstrzymania podobnej decyzji w przyszłości.',
 [opt('nowyPakt','Wpiszmy prawo odroczenia do umowy z kandydatką. Gminy poniosą koszty zwłoki.','s+ p-'),opt('bezPaktu2','Nie odnawiajmy porozumienia. Dziewięcioro z Wybrzeża odmówi poparcia.','p+ s-')],f=>f.sprzedaz);
decision('ostatniSojusz','29.11','Samodzielna inicjatywa gmin',f=>f.porady?'Prawnicy, których opłaciliśmy w czerwcu, obronili odmowy podpisania ugód z Pałacem. Rady proponują wspólną gwarancję.':'Poza stolicą udało się zebrać poparcie dla porozumienia bez zgody władz partyjnych. W zamian rady żądają jawnego wykazu wszystkich umów z samorządami.',
 [opt('ratunek','Przyjmijmy ofertę. Opublikujemy także lokalne umowy naszych prezydentów.','PSL++ l- s+'),opt('bezRatunku','Odrzućmy gwarancję. Nie narazimy burmistrzów na ujawnienie ugód.','PSL- s-')],f=>f.porady||f.wspolnyGlos&&f.regionalne);
decision('druk','02.12','Wniosek o zmianę rządu',(f,s)=>[
 'Składamy wniosek o odwołanie '+(f.A?'Grzegorza Brauna':f.B?'Krzysztofa Bosaka':'Jana Wolskiego')+' i wybór Małgorzaty Kidawy-Błońskiej. Do złożenia wystarcza 46 podpisów. Do zwycięstwa potrzeba 231 głosów.',
 party(s,'trz')==='PdR'?'Po wejściu PiS do PdR trzynastu związkowców popiera Wolskiego. Jawna umowa może jeszcze przekonać liberałów.':'Trzynastu związkowców uzna tylko jawną umowę albo mandat na sto dni. '+(f.A?'Działacze Izby żądają ochrony nazwisk negocjatorów.':'Liberałowie domagają się jawnych podpisów.')
],[opt('jawnie','Ogłośmy umowę z podpisami za zgodą autorów. Wycofają się działacze Izby wymagający dyskrecji.','l- PS+'),opt('dyskrecja','Opublikujmy program bez podpisów. Liberałowie będą wymagali osobnego poręczenia.','l+ PS-')]);
decision('ratyfikacja','05.12','Głosowanie kół','Po odłożeniu ratyfikacji ani w październiku, ani w listopadzie koła nie zatwierdziły umowy. Zgodzą się na nią, jeśli każdy region zachowa prawo odmowy udziału w programie.',
 [opt('ratyfikacja','Przyjmijmy poprawkę regionów. Własny klub poprze wniosek.','s- l+'),opt('brakZgody','Odrzućmy poprawkę. Delegaci z samorządów i Wybrzeża nie dadzą nam głosów.','s+ l-')],f=>!f.tusk&&!f.zgoda&&!f.mandaty);
decision('terminK','09.12','Warunki trzynastu',(f,s)=>[
 f.trzynastu?'Związkowcy są gotowi poprzeć wniosek. '+(f.jawnie?'Dzięki publikacji umowy dopuszczają także pełną kadencję.':'Bez jawnych podpisów zgodzą się tylko na sto dni.'):'Nie uzyskaliśmy wspólnej deklaracji trzynastu. '+f.powod13,
 'Marszałkini proponuje zabezpieczyć prawo organizacji do publicznego sprzeciwu, nawet jeśli wniosek upadnie. Część negocjatorów żąda w zamian rezygnacji z odszkodowań.'
],[opt('sprzeciw','Zawrzyjmy porozumienie o jawności. Zrezygnujemy z nowych roszczeń.','p+ l-'),opt('roszczenia','Zachowajmy prawo do odszkodowań. Jawność będzie zależeć od dotychczasowych umów.','p- l+')],always,(f,s)=>{
 f.trzynastu=party(s,'trz')==='PS'&&f.obietnica&&!!(f.A?f.stopList||f.odwolanie&&f.protokoly:f.B?f.kolegium||f.komisja||f.ustepstwo||f.odwolanie&&f.wgladB:f.ujawniamy&&(f.odwolanie||f.nadzor||f.stol)||f.odrebne&&f.dziennik);
 f.powod13=party(s,'trz')==='PdR'?'Posłowie przystąpili do PdR.':!f.obietnica?'Odmówiliśmy wzajemnych gwarancji w październiku.':f.A?'Zabrakło skutecznych skarg na nominacje Izby.':f.B?'Nie zapewniliśmy związkowcom własnego głosu w debacie.':'Nie podważyliśmy kontroli Pałacu nad ugodami.';
});
decision('final','13.12','Konstruktywne wotum nieufności',f=>[
 'Sejm rozstrzyga dziś, czy odwołać '+(f.A?'Grzegorza Brauna':f.B?'Krzysztofa Bosaka':'Jana Wolskiego')+' i wybrać Małgorzatę Kidawę-Błońską. Potrzebujemy 231 głosów. Nie będzie nowych wyborów.',
 'Jeżeli przegramy, jeszcze dziś '+threat(f),
 'Oba warianty powołują ten sam rząd. W pierwszym zobowiązujemy się ponownie wystąpić o zaufanie za sto dni. W drugim prosimy o mandat do końca kadencji.'
],[opt('sto','Zobowiążmy się do ponownego głosowania za sto dni.'),opt('pelny','Poprośmy o mandat do końca kadencji.')]);
function threat(f){return f.A?'Braun uzależni wniesienie każdego rządowego projektu od zgody Izby Wspólnot.':f.B?'Bosak odda kierownictwom klubów wyłączne prawo zapraszania do konsultacji rządowych.':'Wolski powierzy biuru Nawrockiego decyzje o pomocy dla zadłużonych gmin na kolejne lata.'}
calendar.push({id:'koniec',day:'13.12',type:'end',tag:'Sejm',title:'Wynik głosowania',when:always,enter:finish});
