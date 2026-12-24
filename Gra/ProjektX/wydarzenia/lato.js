// Trzy odpowiedzi rządu na tę samą skargę. Skargi nie są jeszcze głosami w Sejmie.
const petition='Spółdzielnia z Radomia zatrudnia ludzi zwolnionych z huty. Jej członkowie wybrali na przedstawicielkę księgową, która ujawniła zaległości płacowe poprzedniego pracodawcy. ';
government('radomA','17.07','Drugi przedstawiciel',petition+'Braun uznał pełnomocnictwo dyrektora huty. To on ma zdecydować o dostępie konkurenta do konkursu. W okręgu PiS ten sam dyrektor ubiega się o pierwsze miejsce na liście.',null,isA);
episode('podpisA','18.07','Świadkowie z okręgu',(f,s)=>published(s)?'Dzięki związkom znamy nazwisko delegata, który zatwierdził kandydaturę dyrektora. Do zjazdu PiS wpłynęło odwołanie. Autorzy chcą znać nasze źródło.':'Większość w prezydium pozwoliła Braunowi utajnić głosowanie. Bez listy głosujących szef okręgu nie przyjmie skargi na swojego kandydata.',[
 ['prasaA','Ogłośmy nazwisko dyrektora i zażądajmy jego dymisji. Zjazd nie rozpozna skargi.','PS- p-'],
 ['objazd','Sfinansujmy zebrania członków PiS poza siedzibą okręgu. Oddamy im prowadzenie sprawy.','PS+ l+'],
 offer('prosOdpis','Poprośmy okręg o wniesienie skargi z imiennym wykazem. Zobowiążemy się bronić także jego kandydatów.','PS+ p+',requireAll([(f,s)=>published(s),'Prezydium nie musiało ujawniać głosów.'],[f=>f.kopiaIzby||f.prosTrz,'Okręg nie dostał odpisu i nie uzgodnił z nami treści skargi.']))
],isA);
government('radomB','17.07','Pięć minut w ministerstwie',petition+'Bosak zaprosił dyrektora huty na konsultacje programu wsparcia. Księgowa może odpowiedzieć tylko w czasie któregoś z klubów. Wszyscy przeznaczyli go na wystąpienia posłów.',null,isB);
episode('podpisB','18.07','Cudzy czas','Podczas grudniowego podziału czasu ustaliliśmy, komu wolno oddać audycję. Poseł prowadzący nasz dyżur chce zaprosić księgową. Wtedy na pytania o zaległości nie odpowie nasz burmistrz.',[
 ['burmistrzB','Zachowajmy wystąpienie burmistrza. Weźmie na siebie obronę spółdzielni.','s- p+'],
 ['glosCechow','Wykupmy osobną transmisję cechów. Obejrzą ją poza konsultacjami.','l- NN+'],
 offer('prosMinuty','Przekażmy dyżur księgowej bez wglądu w treść wystąpienia.','p- s+',f=>f.rotacja||f.goscie||f.apelacja?'':'Wcześniej zastrzegliśmy prawo zatwierdzania gości. Nie ma niezależnej komisji odwoławczej.')
],isB);
government('radomC','17.07','Ugoda za miejsce na liście',petition+'Wolski proponuje miastu spłatę zadłużenia huty. Załącznik do ugody zobowiązuje radnych do poparcia wspólnej listy z ludźmi prezydenta. Po podpisaniu miasto ma odstąpić od dochodzenia zaległości.',null,isC);
episode('podpisC','18.07','Bunt województw',f=>[
 'Marszałkowie trzech województw zwołali sejmiki. Mogą pokryć koszty obrony gmin, które odmówią podpisu. Potrzebują wspólnego pełnomocnictwa od rad.',
 '?Kto podpisze wezwanie?',
 f.sr?'Po rozłamie szesnastu naszych dawnych posłów przemawia w imieniu burmistrzów. Żądają, byśmy wycofali z wezwania nazwę KO.':f.osobneUmowy?'Po osobnych ugodach wójtowie nie chcą wspólnego wystąpienia. Każdy obawia się utraty zawieszonej raty.':'Wójtowie chcą objąć ochroną także radnych wybranych z list PiS. W kilku gminach oznacza to opłacenie obrony naszych rywali.'
],[
 ['samRadom','Ograniczmy skargę do Radomia. Pozostałe gminy zachowają ugody.','s+ PSL-'],
 ['interwencja','Wyślijmy prawników do każdej gminy osobno. Koszty weźmie na siebie partia.','s- PSL+'],
 offer('prosSejmiki','Dajmy sejmikom pełną swobodę. Oddamy przewodnictwo reprezentantom rad.','PSL+ s-',requireAll([f=>!f.osobneUmowy,'Wójtowie zawarli odrębne ugody.'],[f=>!f.sr||f.zgodaSR,'Po odejściu samorządowców nie zawarliśmy umowy z burmistrzami.'],[(f,s)=>f.gminy||f.nadzor||guaranteed(s,'s'),'Brakuje mandatu rad lub poręczenia regionów.']))
],isC);
const appealA=f=>f.objazd||f.prosOdpis,appealB=f=>f.prosMinuty||f.glosCechow,appealC=f=>f.interwencja||f.prosSejmiki;
congress('werdyktA','26.07',f=>appealA(f)?'Okręg odmawia nominacji':'Pierwsze miejsce dla dyrektora',f=>appealA(f)?'Po wysłuchaniu księgowej członkowie PiS odmówili zatwierdzenia listy. Zjazd krajowy rozpatrzy ich protest we wrześniu. Do tego czasu rząd nie uruchomi miejscowej inwestycji.':'Okręg przyjął nominację. Premier wydał zgodę na przebudowę huty. Jej pracownicy poparli wniosek, by również w sąsiednich okręgach głosowano nad kandydatami Izby.',(f,s)=>transfer(s,appealA(f)?'bra':'prez',appealA(f)?'prez':'bra',8),isA);
congress('werdyktB','26.07',f=>appealB(f)?'Wystąpienie księgowej':'Minister przyjął wyjaśnienia miasta',f=>appealB(f)?'Księgowa przedstawiła umowę z dyrektorem. Na końcu odczytała także nazwiska naszych radnych, którzy zatwierdzili sprzedaż maszyn. Mentzen chce wglądu do wszystkich odmów klubów.':'Burmistrz pominął nazwiska radnych. Bosak opublikował pełne wystąpienie i uznał sprawę za zamkniętą. Członkowie spółdzielni złożyli skargę na nasz klub.',(f,s)=>transfer(s,'ko',appealB(f)?'men':'bos',7),isB);
congress('werdyktC','26.07',f=>f.prosSejmiki?'Wspólny sprzeciw rad':f.interwencja?'Osobne pozwy':'Sejmiki wycofują uchwały',f=>f.prosSejmiki?(f.sr?'Samorządna Rzeczpospolita':'Przedstawiciele wsi')+' uzyskali pełnomocnictwa. Wolski po raz pierwszy zgadza się wykreślić wspólną listę z projektu ugody. Podpisane umowy pozostają w mocy.':f.interwencja?'Prawnicy wnieśli odrębne skargi. Brak wspólnej reprezentacji uniemożliwił zawieszenie spłat w całym województwie. Mamy jednak kopie załączników.':'Bez wspólnej ochrony rady przyjęły odroczenie rat w zamian za poparcie kandydatów Pałacu. Spółdzielnia dostała pomoc pod warunkiem wycofania roszczeń.',(f,s)=>transfer(s,appealC(f)?'kat':'ko',appealC(f)?'psl':'kat',8),isC);

episode('zwolnieniaA','31.07','Cena drugiej zmiany',f=>appealA(f)?'Dyrektor zapowiedział zwolnienia, jeżeli okręg nie odstąpi od skargi. Związki proszą o zgodę na przejściowe zarządzanie hutą przez Izbę.':'Dyrektor przywrócił drugą zmianę. Teraz żąda od związków podpisów poparcia dla wszystkich kandydatów Izby.',[
 ['zarzadIzby','Przyjmijmy pośrednictwo Izby w zamian za utrzymanie zatrudnienia.','p- l+'],
 ['strajkA','Poprzyjmy strajk przeciw naciskom, choć huta znów stanie.','PS- p+'],
 offer('prosZaloga','Powierzmy nadzór obu zmianom. Dyrekcja utraci prawo do nominacji.','PS+ p-',(f,s)=>f.prosHuta||f.zwiazkowyDepozyt||guaranteed(s,'p')?'':'Potrzebujemy umowy załóg, związkowego depozytu lub poręczenia progresywistów.')
],isA);
episode('regulaminB','31.07','Głos bez zaproszenia',f=>appealB(f)?'Po wystąpieniu księgowej przedsiębiorcy chcą samodzielnie wybierać rozmówców ministra. Bosak żąda, by za prawdziwość zarzutów odpowiadał klub.':'Po wystąpieniu burmistrza Bosak proponuje, by już zawsze przedstawiciel klubu odpowiadał za zaproszone organizacje. Mentzen sprzeciwia się temu także w sprawach własnego środowiska.',[
 ['gwarantB','Przyjmijmy odpowiedzialność klubu. Będziemy wybierać gości.','s- l+'],
 ['mikrofon','Sfinansujmy niezależne pasmo. Głos dostaną również krytycy KO.','l- s+'],
 offer('prosCechyB','Powierzmy kontrolę izbom przedsiębiorców w zamian za dobrowolność składek.','NN+ p+',f=>f.wolnosc&&appealB(f)?'':'Cechy wymagają dobrowolności składek i samodzielnego wystąpienia księgowej.')
],isB);
episode('rachunekC','31.07','Pierwsza rata','Wolski proponuje umorzenie raty wszystkim gminom, które wycofają sprzeciw do piątku. Najbiedniejsze rady nie mają pieniędzy na proces.',[
 ['umorzenieC','Poprzyjmy umorzenie. Gminy pozostaną związane z Pałacem.','PSL- s+'],
 ['dlaWszystkich','Pokryjmy koszty obrony. Rady same zdecydują, czy wycofać pozwy.','PSL+ s-'],
 offer('prosOdroczenie','Poprośmy PSL o wspólne odroczenie. Pierwszeństwo uzyskają wsie.','s+ PSL+',requireAll([f=>good(f,'PSL'),'Ludowcy wymagają dobrych relacji.'],[appealC,'Po wycofaniu uchwał zabrakło dokumentów.']))
],isC);

const excluded=f=>f.A?!f.prosZaloga:f.B?!(f.apelacja||f.prosCechyB):!(f.prosSejmiki||f.prosOdroczenie);
const cleanEU=f=>!excluded(f)&&(f.prosKsiega||f.prosKontrola||f.tlumacze);
government('europa','15.08',f=>cleanEU(f)?'Komisja przyjmuje wyjaśnienia':'Spór o Europę',f=>{
 const cause=f.A?'Izba skreśliła spółdzielnie bez własnych delegatów.':f.B?'Minister rozpatrzył tylko wnioski firm zaproszonych przez kluby.':'Biuro Wolskiego dopuściło do konkursu jedynie gminy, które podpisały ugodę.';
 return cleanEU(f)?'Po interwencji w Radomiu rząd przywrócił prawo odwołania. Wiosenna dokumentacja wystarczyła do rozliczenia inwestycji. PiS przypisuje sobie utrzymanie europejskiego finansowania.':[
  'W marcu minister zagwarantował równy dostęp do inwestycji. '+(excluded(f)?cause:'Rząd cofnął odmowy, lecz wciąż nie przekazał pełnej dokumentacji pierwszego konkursu.'),
  '?Na czym zależy partnerom rządu?',
  'Komisja Europejska wstrzyma zwrot wydatków do czasu rozpatrzenia skarg. Posłowie PiS z hutniczych okręgów żądają przywrócenia konkursu. '+(f.C?'Nawrocki proponuje opłacić brakującą część z rezerwy dla zadłużonych gmin.':f.B?'Bosak proponuje zachować wybór gości przez kluby, ale dopuścić pisemne odwołania.':'Braun woli zastąpić zwrot państwowym kredytem, niż pozwolić na zewnętrzną kontrolę wyborów w Izbie.')
 ];
},(f,s)=>{if(cleanEU(f))macro(s,1,'ko',chiefUnit(f),8)});
episode('konkursA','16.08','Delegat przy każdym kontrakcie','Braun godzi się na ponowną ocenę pod warunkiem, że w komisji każdej firmy zasiądzie przedstawiciel Izby.',[
 ['fotelA','Przyjmijmy obecność delegata. Uruchomimy konkurs pod nadzorem Izby.','l+ PS+'],
 ['bezIzby','Odmówmy. Niech rząd odpowie za koszt kredytu.','PS- l-'],
 offer('prosProtokolA','Pokażmy PiS protokoły. Za odstąpienie od nominacji zgodzimy się chronić stare kontrakty.','PS+ p-',(f,s)=>published(s)&&appealA(f)?'':'Potrzebny jest imienny protokół i sprzeciw okręgu.')
],f=>f.A&&!cleanEU(f));
episode('konkursB','16.08','Odwołanie na piśmie','Premier powierzy klubom dobór świadków. Odwołanie będzie można przeczytać dopiero po przyznaniu pieniędzy.',[
 ['pisemneB','Uznajmy odwołanie po wypłacie. Zgłosimy własnych świadków.','s- l+'],
 ['wstrzymanieB','Odłóżmy wypłaty do czasu niezależnego przesłuchania.','PS- p-'],
 offer('prosFirmyB','Oddajmy cechom miejsca KO przy przesłuchaniu firm.','l- s+',f=>f.mikrofon||f.glosCechow||f.kolegium?'':'Nie zapewniliśmy przedsiębiorcom niezależnej anteny ani otwartych obrad.')
],f=>f.B&&!cleanEU(f));
episode('konkursC','16.08','Pieniądze z rezerwy','Ludowcy nie chcą pokryć brakującego zwrotu z rat wsi, które jeszcze nie zawarły ugód. Alternatywą jest ujawnienie umów własnych wójtów.',[
 ['wiesC','Pozwólmy sprawdzić każdą gminę. Narazimy naszych wójtów.','s+ PSL+'],
 ['kredytC','Utrzymajmy poufność ugód. Wsie poczekają na pomoc.','PSL- s-'],
 offer('prosWyjatekC','Przekażmy zanonimizowane umowy za zgodą rad. Rady przejmą nadzór.','PSL+ l+',f=>appealC(f)&&!f.umorzenieC?'':'Bez czynnych skarg nie mamy dostępu do załączników.')
],f=>f.C&&!cleanEU(f));
const restored=f=>f.prosProtokolA||f.prosFirmyB||f.wiesC||f.prosWyjatekC||f.fotelA||f.pisemneB&&(f.tlumacze||f.prosKsiega);
government('rozrachunek','18.08',f=>restored(f)?'Wznowienie konkursu':'Rząd rezygnuje ze zwrotu',f=>[
 restored(f)?'Rząd zarządził ponowną ocenę ofert. Po przywróceniu skreślonych firm banki wznowiły finansowanie. Związki przypisały sukces posłom broniącym miejsc pracy.':
 (f.A?'Braun zaciągnął kredyt krajowy. Na pokrycie odsetek skreślił część zamówień.':f.B?'Bosak pozostawił wybór świadków klubom. Banki wycofały finansowanie drugiej serii kontraktów.':'Wolski pokrył niedobór z rezerwy gmin. Wstrzymano wypłaty również tam, gdzie nie podpisano ugód.'),
 f.ochronaUmow?'Wyłączenie starszych umów spod kontroli ochroniło pierwsze zamówienia.':f.pisemneB&&!restored(f)?'Bez wiosennej dokumentacji odwołanie po wypłacie nie wystarczyło.':'Decyzja obejmuje obie serie inwestycji.'
],(f,s)=>{f.odbicie=!!restored(f);macro(s,f.odbicie?1:-1,f.odbicie?'ko':chiefUnit(f),f.odbicie?chiefUnit(f):f.A?'raz':f.B?'men':'psl',f.ochronaUmow?6:14)},f=>!cleanEU(f));

