// Trzy rządy. Wydatki oraz reakcje klubów wynikają z innego mechanizmu w każdym wariancie.
government('latoA','03.07','Izba zatrzymuje projekt',f=>[
 'Nasz projekt jawności obrad miał trafić na posiedzenie Sejmu. Wiceminister zgłosił ten sam tekst jako inicjatywę rządu. PiS wycofało poparcie dla wersji poselskiej, a Izba zawiesiła rządową.',
 f.wejsc?'Nasi obserwatorzy ustalili, że szefowie okręgów PiS uzyskają wznowienie prac w zamian za miejsca na listach dla delegatów.':'Do Senatu zgłaszają się działacze PiS. W zamian za wznowienie prac nad inwestycjami Izba żąda od nich miejsc na listach.'
],null,f=>f.A);
government('latoB','03.07','Prawo do głosu',(f,s)=>{
 const clubs=seats(s),largest=clubs.KO>=Math.max(...Object.values(clubs));
 return [
  'Krzysztof Bosak zniósł obowiązek uzyskiwania zgody Izby przed wniesieniem ustawy. Zażądał w zamian, by odtąd każdą organizację występującą w konsultacjach przedstawiał jeden z klubów.',
  f.minuty?'W grudniu sami poparliśmy jego zasadę podziału czasu według liczby posłów. Dziś premier przywołał nasze stanowisko, broniąc prawa klubów do wskazywania gości.':'W grudniu odstąpiliśmy mniejszym klubom co drugi czwartek. Bosak zostawia im te terminy, ale chce, żeby za każde wystąpienie odpowiadał przewodniczący klubu.',
  largest?'Jako największy klub dostaniemy najwięcej czasu. Na liście organizacji proszących nas o głos są również ci, którzy zarzucają nam nadużycia.':'Po odejściach mamy '+clubs.KO+' mandatów. Na podziale, który w grudniu dawał nam pierwszeństwo, więcej zyska dziś PiS.'
 ];
},null,f=>f.B);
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
 decision('lipiecA','12.07','Wniosek przeciw własnej Izbie',f=>[
  'Trzy organizacje, które wybrały prezydium Izby, wystąpiły o odwołanie jego przewodniczącego. Premier uzależnił ich zamówienia od poparcia kandydatów do Sejmu. Chcą odczytać protest w Godzinie opozycji.',
  f.wejsc?'Nasi obserwatorzy mogą potwierdzić treść skargi. Przyjmując ją, potwierdzimy zarazem, że Izba może rozstrzygać o składzie własnych władz.':'Po naszym bojkocie wspólne wystąpienie pozwoliłoby Braunowi ogłosić, że opozycja uznała władze Izby.'
 ],[
  opt('wspolnyGlosIzby','Przyjmijmy skargę w imieniu delegatów i oddajmy im czwartkowe wystąpienie.','PS+ l+'),
  opt('wlasnyGlosIzby','Odmówmy uznania Izby. W radiu przedstawimy stanowisko Senatu.','PS- l-'),
  offer('prosMniejszosc','Zwróćmy się do PSL o indywidualne wysłuchanie delegatów. Unikniemy uznania Izby.','PSL+ l-',requireAll([f=>f.prosProwadzenie,'Ludowcy nie prowadzili marcowego wysłuchania.'],[f=>good(f,'PSL'),'Potrzebne są dobre relacje z PSL.']))
 ],f=>f.A);
 decision('lipiecB','12.07','Skarga na Koalicję Obywatelską',f=>[
  'Pierwsza skarga na zastosowanie regulaminu Bosaka dotyczy nas. Zarząd naszego klubu odmówił czasu rodzicom, którzy protestują przeciw zamknięciu szkoły przez prezydenta miasta z KO.',
  f.kolegium?'Po umowie z Mentzenem rodzice mogą wystąpić bez zgody klubu. Bosak chce, żebyśmy sami uchylili odmowę i tym samym uznali prawo klubów do rozpatrywania każdej następnej sprawy.':
  f.goscie?'Oddaliśmy organizacjom nasz czas, ale zachowaliśmy wpływ na listę zgłoszeń. Bosak wyznaczył nam termin na odpowiedź.':'Jako członek kolegium możemy zablokować skargę. Bosak obiecał, że uszanuje nasze weto.',
  '?Kto poparł rodziców?',
  f.unia?'Pod skargą podpisał się Grzegorz Braun. Jeżeli wystąpią rodzice, dopuścimy do głosu również poprzedniego premiera. Bosak będzie musiał bronić regulaminu przed członkiem własnego klubu.':'Mentzen zaoferował rodzicom czas Konfederacji. Jeżeli to on przedstawi skargę, spór o naszą szkołę podzieli klub premiera.'
 ],[
  opt('rodzice','Uchylmy odmowę. Oddajmy rodzicom czas naszego klubu i zachowajmy prawo do rozpoznawania następnych skarg.','s+ p-'),
  offer('apelacja','Przekażmy skargę niezależnej komisji. Poddamy jej kontroli również następne decyzje KO.','l- s+',requireAll([f=>f.kolegium||f.rownosc||f.rotacja,'Zachowaliśmy kontrolę nad wystąpieniami. Brakuje umowy o odwołaniach.'])),
  opt('odmowaSzkoly','Utrzymajmy odmowę. Odpowiedzialność za ewentualne wystąpienie przejmie klub premiera.','s- l+ p+',f=>!f.kolegium)
 ],f=>f.B);
 decision('lipiecC','12.07','Kto poręczy za ostatnią gminę?',f=>[
  'Wolski proponuje spłatę zadłużenia całego powiatu. Jedna gmina nie chce wystawić kandydatów z listy prezydenta. Jeżeli pozostałe podpiszą umowę, ostatnia sama pokryje koszt utrzymania wspólnego szpitala.',
  f.gminy?'W grudniu poręczyliśmy ludowcom prawo każdej rady do odmowy. Dziś wójt przypomniał tę deklarację na antenie.':'Nie poręczyliśmy gminom prawa odmowy. Wójt zwrócił się o pomoc do tych miast, którym Wolski odroczył już spłatę.'
 ],[
  opt('powiat','Uzależnijmy podpisy naszych miast od objęcia pomocą całego powiatu. Zagrozimy już zawartym ugodom.','s+ PSL+'),
  opt('wyjatekGminy','Pozwólmy miastom podpisać odrębne umowy. Ostatnia gmina zostanie bez pomocy.','s- PSL--'),
  offer('prosRady','Poprośmy wójtów o wspólne poręczenie. Oddamy im kontrolę nad rozliczeniami szpitala.','s+ PSL+',requireAll([f=>f.nadzor,'Rady nie uzyskały udziału w nadzorze.'],[f=>!f.sr||f.zgodaSR,'Po rozłamie nie odzyskaliśmy zgody burmistrzów.'],[f=>good(f,'PSL'),'Potrzebne są dobre relacje z PSL.']))
 ],f=>f.C);
decision('centrum','14.07','Kto utrzyma powiaty?',f=>f.zdrada?'Po ujawnieniu nazwisk Polska 2050 odmówiła wspólnego wystąpienia. PSL rozważa udostępnienie lokali. Przy chłodnych relacjach nie przyjmie już od nas czasu antenowego.':f.otwarta?'Po odejściu liberałów Polska Otwarta odrzuciła federację z PSL. Prosi o dostęp do naszej anteny.':'PSL oferuje Polsce 2050 utrzymanie biur w zamian za obowiązek uzgadniania głosowań. Możemy zaoferować czas antenowy z naszej puli.',
 [opt('samodzielna','Zagwarantujmy osobne pasmo dla centrum kosztem wystąpień naszego klubu.','PL+ POt+ l-',(f,s)=>!f.zdrada&&(good(f,'PL')||f.otwarta)),
 opt('duet','Oddajmy czas obu ugrupowaniom wspólnie. Ludowcy będą zatwierdzać gości.','PSL+ PL+ s-',f=>!f.zdrada&&!f.otwarta),
 opt('czasPSL','Przekażmy PSL czas na przedstawienie warunków federacji. Stracimy własną audycję.','PSL++ l+',f=>f.zdrada&&rel(f,'PSL')>=3),opt('bezCentrum','Zachowajmy antenę na kampanię własnej kandydatki. Centrum poszuka własnego rozwiązania.','PL- POt-')]);
afterEnter('centrum',(f,s)=>{
 f.obronaGlosu=!!(f.wspolnyGlosIzby||f.prosMniejszosc||f.apelacja||f.rodzice||f.powiat||f.prosRady);
 if(f.A)s.note.push(f.obronaGlosu?'Delegaci złożyli podpisane zeznania. PiS dołączy je do skarg na obsadę list.':'Bosak udostępnił delegatom swoją audycję. Skargi trafiły do narodowców.');
 if(f.B)s.note.push(f.apelacja?'Komisja przyjęła skargę rodziców. Od dziś również nasi działacze mogą ominąć kierownictwo klubu.':f.rodzice?'Rodzice wystąpili. Bosak powołuje się na naszą decyzję jako dowód, że kontrola klubów działa.':'Odmowę KO zarejestrowano jako pierwszą skargę na kolegium. Przeciwnicy Bosaka w jego klubie zażądali dostępu do dalszych odmów.');
 if(f.C)s.note.push(f.obronaGlosu?'Wolski ustąpił w sprawie szpitala. Wójtowie chcą rozszerzyć ugodę na pozostałe powiaty.':'Pałac objął gminę bezpośrednim nadzorem w zamian za spłatę długu. Część burmistrzów zamierza pójść za jej przykładem.');
});
congress('td','16.07',f=>f.td?'Wraca Trzecia Droga':f.upadek?'Polska 2050 rozwiązuje klub':'Samodzielne centrum',f=>f.td?
 (f.duet?'Wspólna antena wystarczyła do zawarcia umowy.':'Po utracie naszej pomocy Polska 2050 przyjęła ofertę lokali od PSL.')+' Trzecia Droga wraca jako federacja. Dwa kluby zachowują 14 i 20 mandatów, lecz każdy może zawetować poparcie dla nowego premiera.':
 f.upadek?'Po utracie zaplecza zabrakło własnej anteny. PSL po sporze o gwarancje odmówiło federacji. Czternastu niezrzeszonych zażąda osobnych zgód z okręgów.':
 f.otwarta?'Polska Otwarta zachowuje niezależność od ludowców. Wspólny klub chce jawności umów.':'Polska 2050 utrzymała własną sieć dzięki niezależnym biurom lub naszej antenie. PSL nie będzie zatwierdzać jej stanowiska.',
 (f,s)=>{f.td=!f.otwarta&&!f.samodzielna&&(f.duet||((f.zdrada||!f.osobno&&!f.prosDyzur)&&rel(f,'PSL')>=2));
 if(!f.td&&!f.otwarta&&!f.samodzielna&&(!f.biura&&!f.prosDyzur||f.zdrada)){f.upadek=true;assemble(s,'pl','N',1)}});
afterEnter('td',f=>{f.bylaTD=!!f.td});
decision('raty','19.07','Warunki wypłat',f=>f.odmowaGmin?'Po lutowej odmowie utworzenia rezerwy nasze poręczenie nie wystarczy bankom. Nadal możemy zapłacić część rat. Gminom pozostanie mniej na odszkodowania.':f.postoj?'Zamówienia stoją od lutego. Rząd żąda wspólnego poręczenia przed uruchomieniem programu w całym kraju.':'Rząd chce rozszerzyć lutowe poręczenia na cały przemysł. Odpowiedzialność miast wzrośnie dwukrotnie.',
 [opt('wplata','Zgódźmy się na udział miast w kosztach. Ochronimy zatrudnienie kosztem inwestycji lokalnych.','s++ R+ PP+'),opt('rezerwa','Zachowajmy rezerwę na odszkodowania dla gmin. Rząd będzie musiał znaleźć własne finansowanie.','s- R- PP-')]);
government('kraj','23.07','Rząd uruchamia drugą część programu',f=>(f.A?'Braun wypłaca środki najpierw zakładom reprezentowanym w Izbie.':f.B?'Bosak dopuścił do negocjacji zakłady polecone przez kluby parlamentarne.':'Wolski obejmuje gwarancjami przede wszystkim gminy z ugodą prezydencką.')+
 (f.ruszylo?' Po uruchomieniu gwarancji banki wznowiły kredytowanie. Rośnie produkcja w całym kraju.':' Bez wystarczających gwarancji banki odrzuciły większość wniosków. W przemyśle spadło zatrudnienie. '+
 (f.A?'Zyskują związki prowadzące protest.':f.B?'Firmy pozbawione głosu popierają środowisko Mentzena.':'Poszkodowane gminy zwracają się do ludowców.')),
 (f,s)=>{f.ruszylo=!!(f.wplata&&!f.odmowaGmin||f.rezerwaGmin||f.bilans||f.C&&f.nadzor||f.B&&f.kolegium||f.A&&f.skarga);
 const chief=f.A?'bra':f.B?'bos':'kat';
 f.ruszylo?macro(s,1,'ko',chief,13):macro(s,-1,chief,f.A?'raz':f.B?'men':'psl',14)});
meeting('29.07');
