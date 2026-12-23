government('kongres','03.05','Kongres nie kończy pracy',f=>[
 'Karol Nawrocki zamknął Kongres po przyjęciu zaleceń. Premier polecił jednak ministerstwom nadal kierować projekty do jego prezydium. Nadał mu nazwę Izby Wspólnot. Prezydent stracił kontrolę nad instytucją, którą sam zwołał.',
 f.zjazd?'Dzięki popartemu przez nas głosowaniu delegatami narodowcy uzyskali kilka miejsc w prezydium.':'Dzięki zasadzie jednego głosu dla każdej organizacji małe związki wymusiły publikację uchwał.',
 '?Co zmienia pierwsza uchwała Izby?',
 'Prezydium odmówiło poparcia dotacji dla gmin, które nie przysłały delegatów. Braun wycofał projekt z obrad rządu. Senat nie dostał żadnej ustawy, do której mógłby zgłosić poprawki.'
]);
 news('majPalac','04.05','Pałac Prezydencki','Zamknięcie obrad',f=>[
  'Nawrocki ogłosił imienny wykaz delegatów, których mandat wygasł wczoraj o osiemnastej. Nazwiska kilkunastu z nich widnieją pod pierwszą uchwałą Izby. W czasie głosowania obecni byli już tylko ich zastępcy.',
  f.palac?'W lutym przekazaliśmy Wolskiemu skargi miast. Prezydent zgodził się udostępnić Senatowi oryginały pełnomocnictw. W zamian chce, by Wolski uczestniczył w przesłuchaniach burmistrzów.':'W lutym pozostawiliśmy skargi miast w Senacie. Wolski zwrócił się do burmistrzów z pominięciem naszego klubu. Ci, którzy chcą odroczenia spłat, mają przesłać mu kopie pełnomocnictw.',
  'Braun odmówił unieważnienia uchwały. Minister podtrzymał wszystkie zastępstwa.'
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
 decision('kopia','15.05','Nagranie z marca',f=>[
  f.zdrada?'Po ujawnieniu nazwisk Polska 2050 odmówiła dalszego pośrednictwa. Kopie, które otrzymaliśmy pod warunkiem poufności, wycofano.':'Po otwartych przesłuchaniach ostatni związkowiec odmawia spotkania z naszym klubem.',
  'W marcu pozwoliliśmy załogom pytać również o nominacje za naszych rządów. Teraz proponują, że same przedstawią nagranie komisji. Warunkiem jest umieszczenie w raporcie nazwisk również naszych byłych ministrów.'
 ],[
  opt('sygnatura','Zgódźmy się na pełny raport. Załoga wróci do negocjacji z trzynastym posłem.','PS+ s+'),
  opt('odrzutRaportu','Ograniczmy raport do obecnego gabinetu. Ostatni poseł nie wznowi rozmów.','PS- s-')
 ],f=>(f.opinia||f.zdrada)&&!f.prosCech&&(f.rownosc||f.prosProwadzenie)&&(f.stenogram||f.depozyt&&!f.zdrada));
decision('gwarancja','17.05','Cena trzynastego głosu',f=>[
 f.prosCech?'Delegat z Siedlec wznowił rozmowy.':f.poufne?'Anonimowe dokumenty przekonały ostatniego posła.':'Ostatni poseł przyjął świadectwa z Senatu. Domaga się podpisu pod wiążącą umową.',
 f.protest?'W styczniu wstrzymaliśmy ugodę w Gdańsku. Kolejarze nadal czekają na pieniądze. Związkowcy żądają gwarancji wypłat niezależnie od nowych wyborów.':'Po styczniowej wypłacie pozostałe raty zależą od dalszego uznawania podpisu przewodniczącego. Związki proponują poprawkę oddzielającą rokowania od wyborów do Kongresu.'
],[opt('trzynasty',f=>f.protest?'Poręczmy termin wypłat z rezerwy miast. Zyskamy ostatni głos.':'Podpiszmy poprawkę. Załoga zachowa prawo wyboru własnego negocjatora.','PS+ l+'),opt('dwanascie','Odmówmy wiązania klubu umową po głosowaniu. Pozostanie 230 głosów.','l- PS-')],f=>f.poufne||f.rozmowy||f.prosCech);
{
 const e=scene('gwarancja'),prior=e.when,body=e.body;
 e.when=(f,s)=>prior(f,s)||f.sygnatura;
 e.body=(f,s)=>{const a=body(f,s);if(f.sygnatura)a[0]='Załoga dostarczyła komisji nagranie wraz z zeznaniami o obu rządach. Ostatni poseł PiS wznowił rozmowy.';return a};
}
decision('obserwatorzy','22.05','Miejsca dla opozycji','Braun oferuje nam miejsca obserwatorów w Izbie. Obserwatorzy mogą kwestionować mandaty delegatów. Nazwy ich partii premier umieści w wykazie uczestników prac nad konstytucją.',
 [opt('wejsc','Wejdźmy do Izby, żeby zaskarżać nominacje ministra od środka.','l+ k- PS+'),opt('bojkot','Pozostańmy w Senacie. Podważmy prawo Izby do kontroli projektów.','l- k+ NL+')]);
dispute('k',1,'24.05','Konserwatyści żądają uznania prawa szkół wyznaniowych do samodzielnego prowadzenia zajęć z religii.','Oddajmy szkołom decyzję o programie religii. Wspólna rada nauczycieli utraci ten głos.','Zostawmy program wspólnej radzie nauczycieli.','p+');
meeting('29.05');
