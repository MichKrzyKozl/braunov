// Wrzesień. Różne środowiska mogą złożyć tę samą gwarancję. Jej cena wróci w grudniu.
congress('progIzby','20.09','Poniżej sześciu i pół procent',(f,s)=>[
 'Po decyzji banku poparcie dla klubu Brauna spadło do '+(s.poll[party(s,'bra')]/10).toFixed(1).replace('.',',')+'%. Jego posłowie zachowali wszystkie mandaty. Czternastu działaczy Izby po raz pierwszy odmówiło jednak wspólnego wystąpienia z premierem.',
 'Są gotowi rozmawiać z nami o stu dniach. Żądają zachowania biura Izby i nieujawniania nazwisk negocjatorów. Jawna umowa z trzynastoma posłami PiS może nam teraz zaszkodzić.'
],null,f=>f.slaby);
episode('przewagaA','22.09','Pełnomocnicy Brauna',f=>f.stopList?'Po utracie nominacji w PiS Braun powierzył swoim delegatom kontrolę terminów inwestycji. Okręgi proszą nas o zbadanie zwłoki.':'Delegaci kontrolują kolejność wypłat. Bosak proponuje powierzyć odwołania narodowcom. Jeżeli się zgodzimy, Izba zachowa swoją rolę również po wygranej KO.',[
 ['odwolaniaBos','Przyjmijmy pośrednictwo narodowców. Przywrócą terminy w zamian za utrzymanie biura Izby.','PS- k-'],
 ['bezPosrednikow','Zażądajmy bezpośrednich wypłat. Zaryzykujemy zerwanie rozmów z delegatami.','PS+ l-'],
 offer('prosBank','Powierzmy Senatowi kontrolę harmonogramu. Udostępnimy także wykaz miast KO.','PS+ s+',f=>f.audyt||f.prosOdpis?'':'Potrzebujemy audytu lub odpisów z protestem okręgu.')
],isA);
episode('biuroA','04.10','Czternaście etatów','Działacze Izby chcą utrzymać biuro, w którym zatrudnieni są prawnicy małych organizacji. Związki obawiają się, że biuro nadal będzie rozstrzygać o ważności wyborów.',[
 ['kompetencjeA','Ograniczmy biuro do udzielania porad. Tylko przy zachowaniu biura mamy szansę na głosy delegatów.','k- p+'],
 ['senatA','Przenieśmy prawników do Senatu. Delegaci odmówią współpracy.','l- k+'],
 offer('prosPrawnicy','Oddajmy nadzór związkom. Biuro zachowa pracowników, utraci głos przy wyborach.','p- l+',f=>f.zwiazkowyDepozyt||f.prosZaloga?'':'Żaden związek nie otrzymał od nas mandatu do nadzoru.')
],f=>f.A&&(f.slaby||f.odwolaniaBos||f.rewizja&&f.protokoly));
episode('zjazdB','22.09',f=>f.braunGora?'Premier bez własnego klubu':f.unia?'Dwa mandaty Bosaka':'Cena wspólnej Konfederacji',f=>[
 f.braunGora?'Braun nakazał posłom Unii zawiesić prace nad regulaminem premiera. Bosak szuka większości wśród dawnych partnerów z Konfederacji.':f.unia?'Bosak kieruje jednocześnie rządem i Unią Narodową. Chce wykluczyć z obrad delegatów, którzy wystąpili przeciw niemu.':'Mentzen wymógł na premierze prawo odwołania od odmowy głosu. Teraz chce zabezpieczyć je również przed naszym wetem.',
 '?Poprawka do regulaminu',
 'Nowa Nadzieja odda rozpatrywanie odwołań niezależnemu zespołowi. Warunkiem jest zrzeczenie się przez KO prawa weta również w przyszłej kadencji.'
],[
 ['wetoKO','Zachowajmy weto. Nie możemy zagwarantować decyzji przyszłego klubu.','l+ s-'],
 ['umowaNN','Zrezygnujmy z weta również po zwycięstwie. Pozostawimy otwartą drogę do rozmów z Mentzenem.','l- p+ NN+'],
 offer('prosOdmowy','Poprośmy rodziców z lipcowej skargi o nadzór. Oddamy im miejsce KO w zespole.','s+ p-',f=>f.apelacja||f.prosMinuty?'':'W lipcu zabrakło niezależnej skargi albo prawa do swobodnej wypowiedzi.')
],isB);
episode('audycjaB','04.10','Pierwszy gość spoza klubu','Do radia zgłosiły się dwie organizacje. Przedsiębiorcy Mentzena chcą ujawnić decyzje ministrów. Związki domagają się odpowiedzi na pytania o dawne rządy KO. W pierwszej audycji wystarczy czasu na jedno przesłuchanie.',[
 ['pytaniaB','Zacznijmy od naszych ministrów. Związkowcy uznają prawo do odpowiedzi.','PS+ l+'],
 ['ministerB','Zacznijmy od obecnego rządu. Przedsiębiorcy otrzymają pełny czas.','NN+ PS-'],
 offer('prosEmisja','Oddajmy obu organizacjom nasz wieczorny program. Zrezygnujemy z wystąpienia kandydatki w tym tygodniu.','PS+ s+',f=>f.mikrofon||f.wspolneRadio?'':'Nie zapewniliśmy odrębnego pasma.')
],f=>f.B&&!f.wetoKO);
episode('sieciC','22.09','Bezpartyjni w Pałacu',(f,s)=>[
 'Na liście obecności spotkania z prezydentem widnieje więcej podpisów niż w klubie PdR. Do klubu przeszło '+seats(s).PdR+' posłów. Urzędnicy Nawrockiego pozostają bezpartyjni.',
 '?Kto odpowiada za gminy?',
 f.pslP?'PSL podpisało umowę wyborczą, ale zachowało dwudziestu posłów. Chce przedstawić poręczenie wypłat przed głosowaniem.':'PSL zachowało własną listę. Ludowcy chcą wiedzieć, czy nasza kandydatka utrzyma pomoc dla wsi, które podpisały ugodę.'
],[
 ['rowneC','Uznajmy roszczenia wszystkich gmin. Ludowcy będą wymagać gwarancji na pełną kadencję.','PSL+ l+'],
 ['odmowaC','Dajmy pierwszeństwo gminom bez ugody. Wsie związane z Pałacem poczekają.','PSL- s-'],
 offer('prosPowiatC','Zostawmy podział radom. Nasi prezydenci miast utracą pierwszeństwo.','s+ PSL+',f=>f.prosSejmiki||f.dlaWszystkich||f.prosRady?'':'Rady potrzebują własnego umocowania lub pomocy prawnej.')
],isC);
episode('narodowiC','04.10','Po rozpadzie Unii',(f,s)=>party(s,'bos')==='PdR'?'Narodowcy weszli do PdR w zamian za uznanie ich delegatów. Żądają rozszerzenia umowy także na kandydatów odrzuconych przez nas.':'Ruch Narodowy odzyskał samodzielność. Oferuje dokumenty o działaniach Brauna, jeśli uznamy wszystkie wybory jego delegatów.',[
 ['uznanieRN','Uznajmy wszystkie protokoły. Odrzucimy skargi na pominięcia w spisach.','l+ k-'],
 ['skargiRN','Zachowajmy skargi. Narodowcy nie przekażą dokumentacji.','l- k+'],
 offer('prosSiedlce','Zastosujmy precedens z Siedlec. Powtórzymy tylko głosowania, których wynik mógł się zmienić.','k- s+',f=>f.cech?'':'W Siedlcach poparliśmy bezwarunkową powtórkę.')
],(f,s)=>f.C&&['RN','PdR'].includes(party(s,'bos')));
government('decyzjaA','08.10','Uchwała bez numeru',f=>[
 'Do Senatu wrócił wniosek o dotacje dla gmin pominiętych w maju. Minęło pięć miesięcy. Rząd nadal nie przesłał go do Sejmu.',
 f.prosBank?'Senatorowie porównali terminy i ogłosili wykaz wstrzymanych wypłat. Nawet przy porażce w grudniu będą mogli publikować odmowy.':f.odwolaniaBos?'Bosak przywrócił terminy, ale uzależnił kolejne wypłaty od zachowania biura Izby. Jeśli zerwiemy układ, stracimy podpisy delegatów.':'Braun wprowadził miesięczną przerwę między odmową Izby a ponownym rozpatrzeniem projektu. Może w ten sposób odwlekać każdą ustawę.'
],null,isA);
government('decyzjaB','08.10','Pierwsze odwołanie',f=>f.wetoKO?'Premier posłużył się naszym sprzeciwem. Żaden klub nie utraci prawa odmowy. Mentzen wycofał ofertę poparcia rządu przejściowego.':f.prosEmisja?'Oba przesłuchania wyemitowano w całości. Kopie mają rozgłośnie, które zobowiązały się nadawać także po 13 grudnia.':f.pytaniaB?'Były minister odpowiedział na pytania związków. Trzynastu posłów domaga się tego samego prawa w swoim klubie.':'Przedsiębiorcy ogłosili wykaz odmów. Mentzen zapowiada, że za krótkim mandatem może głosować wyłącznie jako przywódca samodzielnego klubu.',null,isB);
government('decyzjaC','08.10','Pierwszeństwo rad',f=>f.prosPowiatC?'Wolski przekazał radom dostęp do pełnych umów. Wspólna skarga będzie możliwa nawet po porażce w Sejmie.':f.uznanieRN||f.prosSiedlce?'Po interwencji narodowców Pałac wydał kopie decyzji o wyłączeniu delegatów. Wójtowie dołączają je do skarg.':'Pałac żąda imiennych deklaracji przed wznowieniem wypłat. '+(f.rowneC?'Wójtowie powołują się na naszą obietnicę pomocy przez całą kadencję.':'Część wsi traci nadzieję na pomoc bez zgody prezydenta.'),null,isC);

// Kto jest stroną umowy po sierpniowych i jesiennych zmianach.
episode('programPP','21.10','Program Polski Pracującej','Dziewięciu posłów Rozwoju Plus chce gwarancji zakupów na trzy lata. Czternaścioro z Razem żąda w zamian udziału pracowników w radach zakładów. Obie grupy deklarują wspólne głosowanie.',[
 ['dlugaPP','Podpiszmy program wieloletni. Wszystkich 23 posłów będzie wymagać pełnego mandatu.','PP+ l+'],
 ['czasowaPP','Zaproponujmy tylko wykup długów na sto dni. Bez wcześniejszej zgody na wykup klub odmówi.','PP- l-'],
 offer('rezolucja','Sfinansujmy głosowania załóg. Uszanujemy ich decyzję przy obu mandatach.','PP+ s+',f=>f.wykup||f.przemysl?'':'Brakuje wcześniejszego zobowiązania wobec zakładów.')
],f=>f.pp);
episode('programZL','21.10','Dwie lewice, jeden klub',f=>[
 'Delegaci dawnego SLD przypomnieli w Sejmie słowa Tadeusza Mazowieckiego z 1989 roku. „Przeszłość odkreślamy grubą linią”. Nie chcą, żeby nowy rząd odpowiadał za każdą decyzję poprzedników.',
 '?Stanowisko Razem',
 f.am?'Posłowie Razem domagają się wysłuchania także po amnestii. Bez niego wyjdą ze wspólnej partii.':'Dla Razem o wartości zmiany rządu zdecyduje to, czy podwykonawcy dostaną prawo kontroli zamówień.'
],[
 ['stabilnaZL','Zagwarantujmy nadzór na pełną kadencję. Wspólny klub odrzuci sto dni.','ZL+ l+'],
 ['komisjaZL','Ograniczmy mandat do stu dni pracy komisji. Potrzeba zgody załóg.','ZL- l-'],
 offer('prosWspolna','Poprośmy lewicę o samodzielne prowadzenie komisji przy obu mandatach. Wyrzekniemy się przewodnictwa.','p- s+', (f,s)=>allyLeft(s)||guaranteed(s,'p')?'':'Potrzebujemy dobrych stosunków z lewicą lub poręczenia progresywistów.')
],f=>f.zl);
episode('programPost','21.10','Czterdziestu z Partii Postępu','Dawni progresywiści i posłowie Nowej Lewicy wspólnie żądają prawa do ujawnienia skarg także na miasta KO. Bez ich czterdziestu głosów nie wystarczy nam poparcie dawnych partnerów.',[
 ['raportPost','Zgódźmy się na niezależny raport. Po amnestii nadal potrzebne będzie wysłuchanie.','PaP+ s+'],
 ['ciszaPost','Zastrzeżmy sprawy miast. Partia Postępu nie poprze pełnego mandatu.','PaP- s-'],
 offer('prosRaport','Oddajmy przewodnictwo poszkodowanym. Ich raport będzie równoznaczny z wysłuchaniem.','PaP+ l+',f=>f.kontrolaMiast||f.swiadkowie?'':'Nie mamy wspólnej kontroli miast ani zeznań świadków.')
],f=>f.post&&!f.zl);
episode('programNL','21.10','Osobne rozmowy','Zarząd Nowej Lewicy chce negocjować pełny program. Razem obawia się, że połączenie spraw ustrojowych z gospodarczymi zakończy się rezygnacją z nadzoru załóg.',[
 ['krotkaNL','Zaproponujmy sto dni. Razem poprze tylko ten termin, jeśli zabezpieczymy nadzór.','R+ NL-'],
 ['pelnaNL','Poprzyjmy dłuższy program. Nowa Lewica odmówi krótkiego mandatu.','NL+ R-'],
 offer('prosObie','Poprośmy o dwie odrębne deklaracje. Oba kluby zachowają kontrolę nad umową.','l+',f=>good(f,'R')&&good(f,'NL')?'':'Obie partie muszą mieć z nami dobre relacje.')
],f=>!f.post&&!f.zl&&!f.pp);
episode('regionyRO','25.10','Pierwsze weto w federacji','Jedno z kół Ruchu Obywatelskiego odrzuciło krajową gwarancję. Statut daje mu prawo wyłączenia własnej gminy. Zarząd obawia się, że podobne uchwały przyjmą następne powiaty.',[
 ['wyjatekRO','Zachowajmy wyłączenie. Region zagłosuje z nami, ale PSL zażąda wypłaty z góry.','s- PSL-'],
 ['ponowneRO','Powtórzmy głosowanie. Bez ratyfikacji w okręgach utracimy szesnaście głosów.','s+ PSL+'],
 offer('prosRO','Poprośmy burmistrzów o poręczenie. Zwiążą własne budżety na rok.','s+', (f,s)=>f.prosWojt||guaranteed(s,'s')?'':'Brakuje poręczenia wójtów albo doradcy regionów.')
],f=>f.ro);
episode('regionyTrz','25.10','Pierwsza nominacja Trzaskowskiego','Nowy przewodniczący chce oddać regionom przewodniczenie rokowaniom. Kandydatka na premiera domaga się jednej reprezentacji przy podpisywaniu umowy.',[
 ['regionTrz','Dajmy przewodnictwo gminom. Wzmocnimy poręczenie dla wsi.','s- PSL+'],
 ['centrumTrz','Zachowajmy podpis kandydatki. Potrzebne będzie głosowanie okręgów.','s+ l-'],
 ['potwierdzTrz','Prześlijmy tekst każdemu kołu. Zebrania potwierdzą podpis kandydatki.','s- l+']
],f=>f.trzask);
episode('regionySR','25.10','Szesnaście osobnych podpisów',f=>f.srP?'Samorządna Rzeczpospolita podpisała z PdR umowę wyborczą. Zachowała własny klub. Warunkiem zmiany stanowiska jest likwidacja klauzul wyborczych.':'Burmistrzowie po rozłamie chcą niezależnego nadzoru nad każdą wypłatą. Oferują szesnaście głosów w zamian za prawo samodzielnej skargi.',[
 ['powrotSR','Zgódźmy się na nadzór rad. Wypłata z góry pozostanie warunkiem umowy.','SR++ l+'],
 ['bezNadzoru','Nie rozszerzajmy dotychczasowych gwarancji.','SR- l-'],
 offer('prosDawni','Poprośmy rady o wspólne wystąpienie bez naszego szyldu.','SR++ s-',f=>f.zgodaSR||f.porady?'':'Nie zawarliśmy ugody i nie zapewniliśmy pomocy prawnej.')
],f=>f.sr);
episode('regionyKO','25.10','Klub i koła',f=>f.kola?'Tusk obiecał kołom prawo ratyfikacji. Pada wniosek, by rozpocząć od okręgów, które głosowały przeciw niemu.':'Tusk ma mandat do podpisania porozumienia. Koła z Wybrzeża żądają potwierdzenia, że umowa obejmie także majątek miast.',[
 ['najpierwKlub','Dajmy pierwszeństwo klubowi. Bez późniejszej ratyfikacji regiony będą mogły odmówić.','s+ l-'],
 ['kolaKO','Przyjmijmy zastrzeżenia kół. Dołączymy ich roszczenia do programu.','s- l+'],
 offer('prosGdansk','Poprośmy Wybrzeże o poręczenie rozmów. Zwiąże nas umowa z pracownikami.','s- p-',f=>f.gdansk&&!f.sprzedaz?'':'Brakuje dotrzymanego Porozumienia Gdańskiego.')
],f=>!f.trzask&&!f.ro&&!f.sr);
