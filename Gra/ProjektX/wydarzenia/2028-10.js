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
 offer('trzask','Poprzyjmy Trzaskowskiego. Koła zatwierdzą kandydatkę, a gminy zyskają wpływ na program.','PSL++ s-',requireAll([f=>!f.sr,'Samorządowcy odeszli z KO.'],[strong,'Za mało regionów zachowało niezależne pełnomocnictwa.'],[f=>f.przywroc,'Bez przywrócenia wyniku prawyborów Trzaskowski nie kandyduje.'])),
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
 decision('poprawka13','29.10','Podpisy pod cudzym wnioskiem',f=>[
  'W marcu dopuściliśmy do głosu także krytyków naszych rządów. '+(f.A?'Związkowcy chcą powtórzyć wybory w okręgach na tych samych zasadach.':f.B?'Związkowcy przyjęli zasadę niezależnego rozpatrywania skarg, którą zastosowaliśmy wobec własnych działaczy.':'Związkowcy poparli niezależność gmin na warunkach wywalczonych w lipcu.'),
  'Trzynastu posłów PiS chce ogłosić zasady zmiany rządu, zanim nasza kandydatka przedstawi swój program. Złożą podpisy, jeżeli te same zasady będą obowiązywać również w naszych okręgach.'
 ],[
  opt('prosTrzynastu','Poprośmy ich o publiczne zobowiązanie. Dajmy im pierwszeństwo w ogłoszeniu zasad zmiany rządu.','PS+ l+'),
  opt('naszTermin','Zachowajmy pierwszeństwo dla naszej kandydatki. Oprzemy się na dotychczasowych umowach.','PS- l-')
 ],f=>f.szansa13);
decision('zrodlo','30.10','Podpisy z okręgów',f=>f.A?'Związkowcy pytają, czy w przyszłym rządzie przywrócimy dawne zjazdy PiS także tam, gdzie nominaci Izby pokonali naszych sojuszników.':f.B?'Związkowcy chcą dostępu do debaty bez pozwolenia przewodniczącego PiS. Wymaga to również rezygnacji z naszej kontroli nad zaproszeniami.':'Związkowcy chcą ujawnienia wszystkich klauzul wyborczych, także podpisanych przez nasze miasta.',
 [opt('obietnica','Przyjmijmy ten warunek również wbrew własnym działaczom.','PS+ s+'),opt('odmowa13','Odmówmy zobowiązania. Poszukamy głosów w innych środowiskach.','PS-- s-')],(f,s)=>party(s,'trz')==='PS');
scene('zrodlo').when=(f,s)=>party(s,'trz')==='PS'&&!f.dyscyplina;
