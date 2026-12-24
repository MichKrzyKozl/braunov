decision('odpowiedzOpozycji','01.12','Pierwszy czwartek po głosowaniu',f=>[
  'Marszałkini Senatu otrzymała od przedstawicieli partii rządzących prośbę o wystąpienie w pierwszej audycji po zmianie władzy. Chcą zapytać o podpisy pod naszym wnioskiem.',
  f.minuty?'Rok temu przyjęliśmy korzystny dla nas podział według liczby mandatów. Po naszej wygranej najwięcej czasu dostanie największy klub nowej opozycji.':'W grudniu oddaliśmy co drugi czwartek mniejszym klubom. Po zmianie rządu z naszej gwarancji będzie mógł skorzystać również klub, który właśnie odsuwamy od władzy.',
  f.A?'O głos wystąpił Grzegorz Braun.':f.B?'Bosak domaga się prawa do reprezentowania klubów, które zatwierdzały gości.':'Pałac chce wystąpić w imieniu gmin związanych z PdR.'
 ],[
  opt('pierwszyCzwartek','Oddajmy przeciwnikom pierwszy termin. Zasady przetrwają głosowanie, nawet jeśli przegramy.','l- p+'),
  opt('wydanieSpecjalne','Opłaćmy odrębną transmisję dla wszystkich zainteresowanych. Żaden klub nie wybierze pytań.','l- s-'),
  opt('prawoWiekszosci','Zastrzeżmy pierwsze wystąpienie dla zwycięzcy. Jeśli przegramy, zostaniemy bez gwarancji odpowiedzi.','l+ p-')
 ]);
decision('druk','02.12','Wniosek o zmianę rządu',(f,s)=>[
 'Składamy wniosek o odwołanie '+(f.A?'Grzegorza Brauna':f.B?'Krzysztofa Bosaka':'Jana Wolskiego')+' i wybór Małgorzaty Kidawy-Błońskiej. Do złożenia wystarcza 46 podpisów. Do zwycięstwa potrzeba 231 głosów.',
 party(s,'trz')==='PdR'?'Po wejściu PiS do PdR trzynastu związkowców popiera Wolskiego. Jawna umowa może jeszcze przekonać liberałów.':'Trzynastu związkowców uzna tylko jawną umowę albo mandat na sto dni. '+(f.A?'Działacze Izby żądają ochrony nazwisk negocjatorów.':'Liberałowie domagają się jawnych podpisów.')
],[opt('jawnie','Ogłośmy umowę z podpisami za zgodą autorów. Wycofają się działacze Izby wymagający dyskrecji.','l- PS+'),opt('dyskrecja','Opublikujmy program bez podpisów. Liberałowie będą wymagali osobnego poręczenia.','l+ PS-')]);
decision('ratyfikacja','05.12','Głosowanie kół','Koła żądają odrębnego głosowania nad ostatecznym tekstem umowy. Zgodzą się na nią, jeśli każdy region zachowa prawo odmowy udziału w programie.',
 [opt('ratyfikacja','Przyjmijmy poprawkę regionów. Własny klub poprze wniosek.','s- l+'),opt('brakZgody','Odrzućmy poprawkę. Delegaci z samorządów i Wybrzeża nie dadzą nam głosów.','s+ l-')],f=>!f.mandaty&&(!f.tusk&&!f.zgoda||f.centrumTrz||f.ponowneRO||f.najpierwKlub));
decision('terminK','09.12','Warunki trzynastu',(f,s)=>[
 f.trzynastu?'Związkowcy są gotowi poprzeć wniosek. '+(f.jawnie?'Dzięki publikacji umowy dopuszczają także pełną kadencję.':'Bez jawnych podpisów zgodzą się tylko na sto dni.'):'Nie uzyskaliśmy wspólnej deklaracji trzynastu. '+f.powod13,
 'Marszałkini proponuje zabezpieczyć prawo organizacji do publicznego sprzeciwu, nawet jeśli wniosek upadnie. Część negocjatorów żąda w zamian rezygnacji z odszkodowań.'
],[opt('sprzeciw','Zawrzyjmy porozumienie o jawności. Zrezygnujemy z nowych roszczeń.','p+ l-'),opt('roszczenia','Zachowajmy prawo do odszkodowań. Jawność będzie zależeć od dotychczasowych umów.','p- l+')],always,(f,s)=>{
 f.trzynastu=party(s,'trz')==='PS'&&f.obietnica&&!!(f.A?f.stopList||f.odwolanie&&f.protokoly:f.B?f.kolegium||f.komisja||f.ustepstwo||f.odwolanie&&f.wgladB:f.ujawniamy&&(f.odwolanie||f.nadzor||f.stol)||f.odrebne&&f.dziennik);
 f.powod13=party(s,'trz')==='PdR'?'Posłowie przystąpili do PdR.':!f.obietnica?'Odmówiliśmy wzajemnych gwarancji w październiku.':f.A?'Zabrakło skutecznych skarg na nominacje Izby.':f.B?'Nie zapewniliśmy związkowcom własnego głosu w debacie.':'Nie podważyliśmy kontroli Pałacu nad ugodami.';
});
afterEnter('terminK',(f,s)=>{
 if(f.dyscyplina&&party(s,'trz')==='PS'){f.trzynastu=false;f.powod13='Po złamaniu marcowej umowy odmówiliśmy w sierpniu sprostowania. Trzynastu nie wróciło do rozmów.'}
 if(f.prosTrzynastu&&f.obietnica&&party(s,'trz')==='PS'){f.trzynastu=true;f.powod13='Związkowcy dotrzymują październikowej deklaracji.'}
});
decision('final','13.12','Konstruktywne wotum nieufności',f=>[
 'Sejm rozstrzyga dziś, czy odwołać '+(f.A?'Grzegorza Brauna':f.B?'Krzysztofa Bosaka':'Jana Wolskiego')+' i wybrać Małgorzatę Kidawę-Błońską. Potrzebujemy 231 głosów. Nie będzie nowych wyborów.',
 'Jeżeli przegramy, jeszcze dziś '+threat(f),
 'Oba warianty powołują ten sam rząd. W pierwszym zobowiązujemy się ponownie wystąpić o zaufanie za sto dni. W drugim prosimy o mandat do końca kadencji.'
],[opt('sto','Zobowiążmy się do ponownego głosowania za sto dni.'),opt('pelny','Poprośmy o mandat do końca kadencji.')]);
calendar.push({id:'koniec',day:'13.12',type:'end',tag:'Sejm',title:'Wynik głosowania',when:always,enter:finish});
afterEnter('koniec',(f,s)=>{
 const speaker=f.A?'Grzegorz Braun':f.B?'Krzysztof Bosak':'przedstawiciel PdR';
 f.czwartek=f.wydanieSpecjalne?'Z opłaconej przez nas transmisji skorzystają jako pierwsi autorzy skarg na oba gabinety.':f.pierwszyCzwartek?
 (f.win?'W pierwszy czwartek po zmianie władzy pytania nowej premierce zada '+speaker+'.':'Rząd utrzymał władzę. Zgodnie z porozumieniem pierwszy czas na odpowiedź przypada nam.'):
 f.win?'Pierwszą audycję poprowadzi nasz rząd. O dopuszczeniu pytań opozycji rozstrzygnie jego rzeczniczka.':'Zgodziliśmy się, że pierwsze wystąpienie należy do zwycięzcy. Nasz klub nie otrzymał czasu na odpowiedź.';
});
