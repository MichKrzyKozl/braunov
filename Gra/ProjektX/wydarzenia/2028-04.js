decision('dowod','04.04','Trzynastu z PiS',f=>[
 'Rudzki przyznał sobie prawo zastępowania wybranych delegatów kandydatami ministerstwa. W dwóch kopalniach odsunął przeciwników odroczenia wypłat.',
 'Trzynastu posłów PiS związanych z „Solidarnością” obawia się utraty prawa do rokowań. To osobna grupa od 23 posłów, którzy w grudniu wynegocjowali zamówienia. Dwunastu poprze nasz wniosek o odwołanie ministra. Ostatni chce dowodów i gwarancji dla załóg.',
 f.akta?'Polska 2050 powierzyła nam skargi w zamian za ochronę nazwisk. Ujawnienie świadków przyspieszy kontrolę, ale złamie umowę.':'Nie mamy zbiorczego wykazu odmów. Możemy powołać się na skargi złożone w Senacie. Związkowcy chcą poufnych negocjacji.'
],[opt('poufne','Dajmy trzynastemu posłowi wgląd w kopie bez nazwisk. Zachowamy poufność rozmów.','PS+ PL+ l+',f=>f.akta),
 opt('zdrada','Przekażmy prasie akta z nazwiskami wbrew umowie. Uzyskamy publiczne zeznania.','PL----- PS-- l--',f=>f.akta),
 opt('rozmowy','Przedstawmy świadectwa z Senatu na zamkniętym posiedzeniu.','PS+ l+',f=>!f.akta),
 opt('opinia','Prowadźmy otwarte przesłuchania za zgodą świadków. Trzynastka zerwie poufne rozmowy.','l- PS-',f=>!f.akta)]);
afterEnter('dowod',(f,s)=>{
 if(f.prosProwadzenie)s.note.push('PSL dopuściło pytania o obie kadencje. Na wniosek związkowców archiwum trafi do komisji, a nie do naszego klubu.');
 if(f.rownosc)s.note.push('Były minister z naszego rządu potwierdził, że odrzucił dwóch kandydatów związku. Po jego zeznaniach dwaj posłowie PiS wycofali obronę Rudzkiego.');
 if(f.tylkoRzad)s.note.push('Bosak zaproponował poszkodowanym osobne posiedzenie pod swoim przewodnictwem. Zachowa wyłączność na ich zeznania.');
});
congress('zerwanie','05.04','Polska 2050 wycofuje pełnomocników','Złamaliśmy umowę o ochronie świadków. Polska 2050 zamyka wspólne dyżury i szuka ochrony u ludowców. Trzynasty poseł odwołał spotkanie z nami.',(f,s)=>transfer(s,'ko','pl',6),f=>f.zdrada);
decision('kontakt','09.04','Pośrednik z Siedlec','Związkowcy odmawiają spotkania po upublicznieniu sprawy. Delegat cechu pamięta, że obroniliśmy jego wybór. Może wznowić rozmowy, jeśli uznamy go za reprezentanta także tych rzemieślników, którzy nie głosowali.',
 [opt('prosCech','Poprośmy go o pośrednictwo. Uznajemy pełny mandat cechu.','KF+ PS+ l+'),opt('bezCechu','Odrzućmy rozszerzenie mandatu. Pozostaniemy przy dwunastu deklaracjach.','l-')],f=>f.cech&&(f.zdrada||f.opinia));
decision('antena','13.04','Kto ogłosi ugodę?',f=>(f.palac?'Po przekazaniu spraw Wolskiemu gminy wynegocjowały pierwsze odroczenia.':'Mimo naszej odmowy Wolski zawarł ugody bezpośrednio z kilkoma gminami.')+' Polska 2050 chce zapewnić stały dostęp skarżących do radia. Prezydent oferuje im cotygodniowe pasmo pod warunkiem, że jego kancelaria będzie dobierać sprawy.',
 [opt('antena','Przyjmijmy ofertę Nawrockiego. Wolski będzie rozstrzygał, kto zabierze głos.','PL+ l+ s+'),opt('radio','Oddajmy skarżącym część własnych audycji. Ograniczymy czas na stanowisko klubu.','l- PL+ s-')]);
dispute('l',1,'16.04','Liberałowie domagają się prawa do odwołania pełnomocników, którzy podpiszą umowę bez zgody koła.','Wstrzymajmy podpisy do kontroli przez członków. Miasta będą czekać na ugody.','Podtrzymajmy ważność wszystkich upoważnień.','PSL-');
decision('bezBiur','19.04','Gminy bez pełnomocnika',f=>f.zdrada?'Po wycofaniu się wolontariuszy skarżący nie mają już przedstawicieli. PSL może przejąć ich sprawy.':'Nie uzyskaliśmy wspólnej pomocy Polski 2050. Ostatnie odwołania przed Kongresem przyjmie Senat lub sieć biur ludowców. Wybór pełnomocnika przesądzi, kto będzie miał dostęp do akt.',
 [opt('sieciPSL','Przekażmy sprawy biurom PSL. Wójtowie zyskają wpływ na kolejność odwołań.','PSL++ s-'),opt('samSenat','Zostawmy sprawy w Senacie. Przed majem rozpatrzymy tylko odwołania zbiorowe.','l- PSL-')],f=>!f.akta||f.zdrada);
decision('zjazd','22.04','Regulamin Kongresu','Na 3 maja wydrukowano 144 karty do głosowania. Pałac chce odesłać połowę do drukarni. Prezydent uważa, że każda z 72 organizacji powinna dostać po jednej. Narodowcy wygrali w największych cechach i żądają karty dla każdego delegata. Razem z ludźmi Brauna mogą w ten sposób zdobyć osiem z piętnastu miejsc w prezydium.',
 [opt('zjazd','Poprzyjmy równy głos każdego delegata, także z największych organizacji.','KF+ s-'),opt('limit','Zagwarantujmy po jednym głosie każdej organizacji. Mniejsze związki zachowają wpływ.','R+ PSL+ KF-')]);
meeting('28.04');
