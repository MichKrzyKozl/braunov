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
 decision('odmowaKlubu','10.08','Zawiadomienie z regionu',f=>[
  'W marcu zagwarantowaliśmy poszkodowanym możliwość odpowiedzi, niezależnie od tego, kto rządzi. '+(f.A?'Odmowę wystąpienia delegatów Izby':f.B?'Odmowę wystąpienia rodziców':'Pozostawienie gminy bez poręczenia')+' zaskarżyli teraz członkowie naszych własnych kół.',
  'Związkowcy z PiS zawiesili rozmowy o nowym premierze do czasu wyjaśnienia sprawy. Możemy oddać zainteresowanym własną audycję albo opłacić transmisję regionalną.'
 ],[
  opt('sprostowanie','Oddajmy regionalnym kołom termin zarządu. Zrezygnujemy z prezentacji programu.','PS+ s- l+'),
  opt('wspolneRadio','Sfinansujmy wspólne wystąpienie z autorami skargi. Obie strony przedstawią dokumenty.','PS+ l-'),
  opt('dyscyplina','Podtrzymajmy decyzję centrali. Posłowie związkowi wycofają się z rozmów z nami.','PS-- s++')
 ],f=>(f.rownosc||f.prosProwadzenie)&&!f.obronaGlosu);
replyAfter('sprostowanie','Autorzy skargi wystąpili zamiast władz klubu. Związkowcy wracają do rozmów.');
replyAfter('wspolneRadio','Obie strony ujawniły dokumenty. W grudniu centrum uzna ten sposób publikacji za gwarancję niezależnej anteny.');
replyAfter('dyscyplina','Trzynastu posłów pozostanie przy swoim klubie. Do zmiany rządu musimy szukać innych głosów.');
decision('slowo','11.08','Kto ma prawo do odwołania?',f=>f.A?'Izba dopuszcza wyłącznie skargi zrzeszeń. Senat chce przyjmować także wnioski pojedynczych członków.':f.B?'Kolegium przyjmuje wnioski samych klubów. Senatorowie chcą otworzyć własne posiedzenia dla pominiętych.':'Prezydenckie biuro rozpatruje skargi gmin za zamkniętymi drzwiami. Senatorowie chcą przyjmować je publicznie.',
 [opt('skargiOb','Otwórzmy posiedzenia Senatu. Zeznania pozostaną publiczne także po ugodzie.','l- p- k+'),opt('mediacja','Zapewnijmy poufne rozmowy w zamian za szybsze ugody.','l++ k- p+')]);
dispute('l',2,'13.08','Liberałowie chcą, aby członkowie mogli sprawdzić, kto wystawił upoważnienia do zawarcia ugód. Samych zeznań świadków nie ujawniamy.','Otwórzmy wykaz pełnomocnictw. Wstrzyma to część lokalnych ugód.','Utrzymajmy poufność pełnomocnictw.','s+',f=>f.ugodal&&f.mediacja);
decision('kopie','19.08','Archiwum ministerstwa','Urzędnicy proponują wydać kopie poleceń, na podstawie których Rudzki odrzucał delegatów. Żądają zwolnienia z odpowiedzialności. Dawne SLD obawia się utraty dowodów, a poszkodowani żądają przesłuchań.',
 [opt('ochrona','Pozwólmy dawnemu SLD uzyskać od prawicy gwarancję ochrony urzędników. Ułatwi to amnestię także bez nas.','p++ NL+ ZL+'),opt('swiadkowie','Zaproponujmy ochronę wyłącznie świadkom po złożeniu zeznań. Część urzędników odmówi wydania akt.','p- NL- ZL-')]);
dispute('p',1,'21.08','Progresywiści żądają miejsca dla poszkodowanych w komisji badającej odmowy ministra. Urzędnicy grożą wycofaniem się z rozmów.','Zarezerwujmy połowę miejsc dla odrzuconych delegatów.','Pozostawmy komisję wyłącznie w rękach posłów.','l+',f=>f.zalogi&&f.ochrona);
meeting('29.08');
