congress('mor','03.03',f=>f.fundusz?'Dziewięciu odchodzi z PiS':'PiS utrzymuje większość',f=>f.rp?[
 'Dziewięciu posłów Mateusza Morawieckiego wystąpiło z PiS. Ich nowy klub, Rozwój Plus, nie podpisał umowy z premierem. Z 242 głosów pozostały mu 233.',
 'W lutym poparliśmy ich wniosek o państwowe gwarancje dla przemysłu. Gdy Braun go odrzucił, Morawiecki zażądał od PiS głosowania wbrew premierowi. W okręgach przeważył strach przed utratą zamówień.',
 'Rozwój Plus szuka teraz poparcia u reprezentantów załóg. Razem proponuje w zamian oddanie pracownikom połowy miejsc w zarządach ratowanych zakładów.'
]:[
 'Mateusz Morawiecki pozostaje w PiS. Bez naszego poparcia dla jego funduszu nie zebrał w klubie większości za zmianą programu. W zamian otrzyma nadzór nad wydatkami.',
 'Braun zachował 242 głosy. Trzynastu posłów związanych z „Solidarnością” zastrzegło sobie jednak swobodę głosowania w sprawie odpowiedzialności ministra Rudzkiego.'
],
 (f,s)=>{if(f.fundusz){f.rp=true;assemble(s,'mor','RP',4)}});
decision('szkoly','08.03','Osobna reprezentacja szkół',f=>f.parafie?'W styczniu poparliśmy oddzielne wybory nauczycieli w parafiach. Szkoły wyznaniowe powołują się na naszą zgodę i żądają własnej izby z prawem blokowania zmian programu.':'W styczniu poparliśmy wspólne wybory nauczycieli. Kuria domaga się przynajmniej prawa zgłaszania sprzeciwu w sprawach religii.',
 [opt('wyjatek','Dajmy szkołom wyznaniowym prawo weta we własnych sprawach.','p++ k- NL-',f=>f.parafie),opt('sumienie','Zagwarantujmy osobne wysłuchanie i wspólną decyzję wszystkich nauczycieli.','k- p+'),opt('jedna','Odrzućmy odrębne uprawnienia. Każdy nauczyciel będzie miał jeden głos.','k+ p- NL+')]);
decision('skladka','14.03','Bosak przedstawia projekt izb',[
 'Jako marszałek Sejmu Krzysztof Bosak kieruje obradami. Jako lider Ruchu Narodowego przekonuje posłów do obowiązkowego członkostwa w izbach zawodowych. Chce, żeby nawet najmniejszy zakład miał reprezentację.',
 'Sławomir Mentzen odmawia poparcia obowiązkowej składki. Bez jego ludzi Bosakowi trudno będzie utrzymać Konfederację. Braun zaproponował narodowcom wpływ na statut Izby Wspólnot.'
],[opt('wolnosc','Poprzyjmy prawo wystąpienia z izb i odmowy składki. Mentzen zyska poparcie poza prawicą.','KF- l- k+'),opt('powszechne','Brońmy powszechnego członkostwa pod warunkiem wyboru władz przez wszystkich pracowników.','KF+ R+ k- l+')]);
decision('nakaz','21.03','Umowy podpisane bez zgody kół','Zarząd KO wystawił pełnomocnikom powiatowym upoważnienia do zawierania ugód z rządem. Nawet koła, które odmówiły udziału w Kongresie, mogą zostać wpisane na listę poparcia.',
 [opt('wglad','Ujawnijmy upoważnienia członkom. Wstrzymamy negocjacje do rozpatrzenia skarg.','l-- s- PS-'),opt('mandat','Utrzymajmy podpisy władz krajowych. Zdążymy objąć wszystkie powiaty przed majem.','l++ s+')]);
 news('przerwa','26.03','Prezydium Sejmu','Kto wystąpi w czwartek?',f=>[
  'Bosak po raz pierwszy odmówił rządowi zgody na odwołanie audycji. Braun musi wyjaśnić, dlaczego jego minister powierzył negocjacje w dwóch kopalniach ludziom odrzuconym przez załogi.',
  f.depozyt?'Kolejarze zgodzili się odtworzyć odpowiedź Rudzkiego ze stycznia. To oni ustalą kolejność pytań.':f.stenogram?'Nasi prawnicy odnaleźli brakujący fragment w nagraniach dwóch stacji regionalnych. Marszałek potwierdził zgodność obu kopii.':'Dysponujemy tylko pismem, które dopuszcza zastępstwo. Rudzki utrzymuje teraz, że chodziło wyłącznie o chorobę delegata.',
  f.minuty?'Przyjęliśmy zasadę proporcjonalności. Jedynie nasz klub ma dość czasu na przesłuchanie obu stron.':'Wymogliśmy w grudniu prawo do ponawiania pytań. Mniejsze kluby proponują, żeby wykorzystali je sami górnicy.'
 ]);
 decision('gornicy','27.03','Pierwszeństwo załogi','Związkowcy z PiS zgodzą się wystąpić przeciw ministrowi, jeżeli dopuścimy pytania o takie same nominacje za naszych rządów. Nasi byli ministrowie proponują ograniczyć posiedzenie do obecnej kadencji.',[
  opt('rownosc','Przyjmijmy pytania o obydwa rządy. Zagwarantujmy prawo odpowiedzi każdemu, kogo dotyczy skarga.','PS+ R+ p- s+'),
  opt('tylkoRzad','Ograniczmy przesłuchanie do nominacji Rudzkiego. Od początku do końca będziemy pytać premiera.','PS- R- l-'),
  offer('prosProwadzenie','Powierzmy obrady ludowcom. Mają nagranie i zgodę obu stron na niezależne prowadzenie sprawy.','PSL+ PS+',requireAll([f=>f.rotacja,'Według podziału proporcjonalnego PSL ma tylko kilka minut.'],[f=>f.depozyt||f.stenogram,'Brakuje nagrania z odpowiedzią Rudzkiego.'],[f=>good(f,'PSL'),'Ludowcy wymagają dobrych relacji.']))
 ]);
meeting('29.03');
