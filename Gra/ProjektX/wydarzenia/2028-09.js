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
  f.stopList=!!(f.zjazdy&&(f.skarga||f.hala&&f.cech||f.rewizja&&f.protokoly||f.prosOdpis||f.objazd&&f.jawniSwiadkowie));
  transfer(s,f.stopList?'bra':'prez',f.stopList?'prez':f.wetoBos?'bos':'bra',13);
 }else if(f.B){
  if(!f.unia&&f.zamknij&&f.tajneB){nationalUnion(s);f.pozna=true}
  else if(f.unia&&f.komisja&&!f.wgladB&&!f.prosCechyB){f.braunGora=true;transfer(s,'ko','bra',12)}
 }else{
  f.zjazdP=[];
  const join=(u,label,cause)=>{move(s,u,'PdR');f.zjazdP.push(label+' · '+cause)};
  if(f.td&&f.patronat){f.td=false;f.zjazdP.push('PSL odrzuca zjednoczenie centrum z Pałacem. Trzecia Droga rozpada się. Polska 2050 zachowuje własny klub.')}
  else if(party(s,'pl')==='PL'&&f.patronat&&!f.samodzielna)join('pl','Polska 2050','Po oddaniu rady wierzycieli Pałacowi działacze przechodzą za swoimi sprawami.');
  if(f.chd&&f.parafie&&f.patronat&&!f.prosCh)join('ch','Chrześcijańska Demokracja','Pałac uznał samodzielne wybory szkół.');
  if(f.rp&&!f.pp&&f.ruszylo)join('mor','Rozwój Plus','Realizacja zamówień przekonała Morawieckiego.');
  if(f.unia&&f.protokoly){
   assemble(s,'bra izb','KKP',0);f.unia=false;
   f.zjazdP.push('Protokoły ujawniły nominacje Brauna poza kontrolą narodowców. Unia Narodowa rozpada się.');
   if(f.jednosc)join('bos','Ruch Narodowy','Prezydent uznał mandaty odrzucone przez Brauna.');
   else assemble(s,'bos','RN',1);
  }
  if(f.jednosc&&f.milczymy&&f.patronat)join(f.rp?'prez trz':'prez trz mor','PiS','Bez dowodów nacisku na gminy działacze zgodzili się rozwiązać partię.');
  else f.zjazdP.push('PiS zachowuje własny klub i prawo samodzielnego głosu.');
  f.pslP=f.jednosc&&!f.nadzor&&!f.prosSejmiki;f.srP=f.sr&&f.patronat&&!f.zgodaSR&&!f.dlaWszystkich;
  if(f.srP)f.zjazdP.push('Samorządna Rzeczpospolita podpisuje umowę wyborczą z PdR, zachowując własny klub.');
  s.note.push('PdR ma '+seats(s).PdR+' mandatów. Wspólne listy nie dodają mu głosów w Sejmie.');
 }
});
{
 const prawica=scene('prawica'),tekst=prawica.body;
 prawica.body=(f,s)=>{
  if(f.A&&f.dyscyplina)return (f.stopList?'Zjazdy odrzuciły nominacje Izby. ':f.wetoBos?'Bosak wywalczył dla delegatów prawo weta. ':'Zjazdy utrzymały nominacje Izby. ')+
   'Trzynastu posłów przypomniało nam sierpniową odmowę. O przyszłości okręgów będą rozmawiać wyłącznie w PiS.';
  return tekst(f,s);
 };
}
 congress('stanowisko','12.09',f=>f.A?'Dwie listy w jednym okręgu':f.B?'Kto odpowiada za odmowę?':'Cena zgody powiatów',(f,s)=>{
  if(f.A)return [
   f.obronaGlosu?'Do skarg na listy dołączono zeznania delegatów, którym pomogliśmy w lipcu. Po raz pierwszy przedstawiciele Izby występują po stronie okręgów PiS.':'Nie udostępniliśmy w lipcu czasu delegatom Izby. Bosak reprezentuje ich teraz w rozmowach z okręgami PiS.',
   f.dyscyplina?'W sierpniu odmówiliśmy sprostowania. Posłowie związkowi wykluczyli wspólną deklarację z KO.':f.stopList?'Okręgi przedstawią własne listy. Związkowcy chcą gwarancji, że nasz klub nie zakwestionuje ich prawa do ponownych wyborów.':f.szansa13?'Trzynastu posłów chce wspólnie wystąpić o ponowne głosowanie, choć pierwszy zjazd utrzymał rekomendacje Izby.':'Tylko ponowna publiczna kontrola nominacji może jeszcze przekonać działaczy do zmiany stanowiska.'
  ];
  if(f.B)return [
   f.apelacja?'Niezależna komisja przywróciła rodzicom głos. Po tej decyzji także organizacje odrzucone przez klub premiera zwracają się do niej bezpośrednio.':f.rodzice?'Bosak powołał się na wystąpienie rodziców z naszego czasu. Odmówił utworzenia komisji odwoławczej.':'Premier musiał odpowiedzieć za odrzucenie skargi na nasz klub. Przeciwnicy Bosaka opublikowali odmowę telewizji.',
   f.braunGora?'Braun wykorzystał konflikt do przejęcia władz Unii. Rząd nadal prowadzi Bosak.':f.pozna?'Nowa Nadzieja zapowiada, że zagłosuje osobno nad następnym rządem.':f.dyscyplina?'Związkowcy z PiS odmówili wznowienia rozmów po naszym sierpniowym głosowaniu.':'Posłowie związkowi domagają się teraz takiej samej ochrony dla organizacji, którym głosu odmawia PiS.'
  ];
  return [f.obronaGlosu?'Powiat dostał pieniądze na szpital bez obowiązku podpisania wspólnej listy. Wójtowie przywołują tę ugodę w negocjacjach z Pałacem.':'Po przejęciu długu ostatniej gminy przez Pałac trzy kolejne rady oddały mu kontrolę nad obsadą list.',
   party(s,'trz')==='PdR'?'Trzynastu należy już do klubu prezydenta. Nie podpiszą naszego wniosku.':f.dyscyplina?'Po sierpniowej odmowie związkowcy wykluczyli współpracę z nami.':f.szansa13?'Posłowie PiS gotowi są podpisać się pod prawem gmin do odmowy.':'Związkowcy czekają na dowody nacisku Pałacu.'];
 },(f,s)=>{
  f.szansa13=party(s,'trz')==='PS'&&!f.dyscyplina&&!!(f.rownosc||f.prosProwadzenie)&&
    (f.A?f.obronaGlosu&&f.zjazdy:f.B?f.apelacja:f.obronaGlosu&&f.odrebne);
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
],[offer('prosSLD','Poprośmy lewicę o wynegocjowanie dostępu do akt bez zamykania przesłuchań.','',requireAll([(f,s)=>allyLeft(s),'Potrzebne są dobre relacje z klubem lewicy.'])),opt('amnestia','Poprzyjmy pełną amnestię, aby natychmiast uzyskać rejestr.','p++ l-'),opt('przeciw','Głosujmy przeciw amnestii. Domagajmy się zeznań każdego urzędnika.','p- l+')]);
decision('partieAkt','28.09','Pierwsze zeznania','Lewica wynegocjowała wydawanie dokumentów po zeznaniach każdego urzędnika. Pełnego rejestru nie zobaczymy przed grudniowym głosowaniem.',
 [opt('etapy','Zgódźmy się na opóźnienie. Załogi zachowają prawo do przesłuchań.','p- l+'),opt('amnestia','Wybierzmy pełny rejestr za amnestię.','p++ l-'),opt('przeciw','Odrzućmy także ochronę indywidualną. Dawne SLD może szukać innych głosów.','p- NL- ZL-')],f=>f.prosSLD);
