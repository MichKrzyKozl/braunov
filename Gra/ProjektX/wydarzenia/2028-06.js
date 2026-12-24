news('minister','04.06','Sejm',f=>f.minister?'Sejm odwołał Rudzkiego':'Rudzki zostaje. Zabrakło jednego głosu',f=>[
 'Głosowaliśmy nad odwołaniem ministra Adama Rudzkiego za zastępowanie wybranych delegatów własnymi kandydatami. Wniosek poparło wszystkich 218 posłów wybranych z list opozycji.'+(f.lib||f.chd?' Zagłosowali z nami także posłowie, którzy opuścili nasz klub.':''),
 f.minister?(f.protest?'Poręczenie wypłat':'Poprawka chroniąca rokowania')+' przekonał'+(f.protest?'o':'a')+' ostatniego posła. Trzynastu z PiS zapewniło nam wymagane 231 głosów. Prezydent odwoła ministra.':(f.dwanascie?'Odrzuciliśmy gwarancję dla załóg.':'Po upublicznieniu sprawy nie udało się wznowić rozmów z ostatnim posłem.')+' Dwunastu z PiS dało nam 230 głosów. Potrzebowaliśmy 231.',
 '?Czy zmieni się też premier?',
 'Braun pozostaje premierem. Żeby go odwołać, trzeba zebrać 231 głosów za konkretnym następcą. Bosak i Nawrocki rozpoczęli oddzielne rozmowy z PiS. Żaden nie zgodzi się oddać rządu nam.'
],(f,s)=>{f.minister=!!f.trzynasty;vote(s,'4 VI · Odwołanie ministra',{'Kluby dawnej opozycji':218,'Związkowcy z PiS':f.minister?13:12});transfer(s,f.minister?'bra':'ko',f.minister?'ko':'bra',8)});
government('odpowiedz','06.06',f=>f.minister?'Braun przejmuje rejestr':'Premier zatwierdza nominacje',f=>f.minister?
 'Po dymisji Rudzkiego Braun osobiście przejął nadzór nad rejestrem. Dopuścił powtórne wybory na kolei, ale zachował uprawnienia do zatwierdzania kandydatów. Bosak oferuje działaczom Izby ochronę przed kolejną wymianą delegatów.':
 'Braun zatwierdził dotychczasowe zastępstwa. W zamian za pozostanie trzynastki w klubie zgodził się na powtórkę w Gdańsku. Dla Bosaka jedyną szansą przekonania delegatów są dowody nadużyć.');
decision('archiwum','08.06','Sojusznicy premiera',f=>[
 'Bosak potrzebuje 21 posłów związanych z Izbą i katolickimi związkami. Chce im pokazać, że Braun może wymienić także ich delegatów. Prosi Senat o dokumenty.',
 f.protokoly?'Po kontroli mamy protokoły z podpisami zastępców. Ich wydanie pomoże Bosakowi podważyć decyzje premiera.':'Mamy tylko uchwały. Po porażce ministra część delegatów byłaby gotowa uwierzyć Bosakowi nawet bez imiennego wykazu.'
],[opt('aktaBos','Dajmy wszystkim klubom dostęp do ustaleń Senatu, także ludziom Bosaka.','PS+ l-'),opt('zamkniete','Zastrzeżmy materiały do czasu rozpoznania skarg. Ochronimy świadków.','PL+ l+')]);
decision('radaGmin','10.06','Głosy ludowców',f=>f.gminy?'W grudniu daliśmy każdej radzie prawo odmowy. '+(good(f,'PSL')?'Ludowcy mogą postawić obu kandydatom taki sam warunek.':'Po pogorszeniu relacji PSL nie chce wspólnie stawiać warunków kandydatom.'):'PSL będzie negocjować w imieniu wsi samodzielnie. Do lokalnych poręczeń potrzebujemy pełnomocnictw miast lub wsparcia biur PSL. Gwarancja krajowa wymaga wcześniejszej mediacji Wolskiego.',
 [opt('prosLud','Poprośmy PSL o uzależnienie poparcia od zgody gmin.','',f=>f.gminy&&good(f,'PSL')),opt('rezerwaMiast','Uruchommy własną gwarancję miast. W czerwcu pomoże tylko gminom spoza ugód Pałacu.','PSL+ s+',f=>f.sieciPSL||f.miasta),opt('bezLud','Nie poręczajmy żadnego kandydata. Zachowamy pieniądze na własną umowę w grudniu.','l- PSL-'),opt('kraj','Poprzyjmy państwowe gwarancje negocjowane przez Wolskiego. Pałac przejmie nadzór.','PSL+ s+',f=>f.palac)]);
decision('porozumienie','11.06','Cena gwarancji PSL','Ludowcy zgodzili się wystąpić wspólnie. Bosak odda radom kontrolę nad umowami, lecz miasta pokryją niedobór. Wolski zapewni finansowanie państwa, jeśli gminy powierzą mu rozstrzyganie sporów.',
 [opt('lokalne','Poręczmy ugody lokalne. Miasta przyjmą ryzyko w zamian za prawo odmowy.','s- l+'),opt('kraj','Wybierzmy gwarancję krajową. Rozstrzygnięcia przejdą do Pałacu.','l- s+'),opt('bezLud','Wycofajmy poręczenie. PSL samo określi warunki współpracy.','PSL--')],f=>f.prosLud);
decision('ochronaMiejsc','14.06','Mandat załóg',f=>f.rp?'Dziewięciu posłów Rozwoju Plus domaga się utrzymania krajowych zamówień po zmianie rządu. Razem proponuje wpisać nadzór pracowników do każdej umowy.':'Nowa Lewica i Razem negocjują wspólny statut. Podwykonawcy dostaną swoich reprezentantów, jeśli także my uznamy ich prawo kontroli zamówień.',
 [opt('przemysl','Zagwarantujmy zamówienia z udziałem załóg również po zmianie rządu.','R+ NL+ l+ RP+'),opt('przetarg','Zażądajmy otwartego przetargu. Zakłady ponownie staną do konkursu.','l- p+ R-')]);
decision('regiony','17.06','Pełnomocnicy regionów','Przed zmianą premiera każdy klub zbiera upoważnienia do negocjacji. Trzaskowski proponuje, by pełnomocników samorządowych wskazywały regiony. Tusk chce, by za każde ustępstwo odpowiadał wybrany zarząd krajowy.',
 [opt('regiony','Oddajmy nominacje regionom. Mogą odmówić podpisania krajowej umowy.','s- l+ PSL+'),opt('zarzad','Zachowajmy jeden mandat władz krajowych.','s++ l-')]);
dispute('s',1,'18.06','Samorządowcy żądają głosowania w każdej gminie objętej przyszłą gwarancją. Władze krajowe chcą podpisać umowę w imieniu wszystkich.','Dopuśćmy weto rad. Klub utraci prawo do zbiorczego podpisu.','Utrzymajmy podpis władz krajowych dla wszystkich gmin.','l+',f=>f.gminy&&f.kraj);
decision('bezPSL','19.06','Umowa bez ludowców',f=>f.sieciPSL?'Biura ludowców prowadzą nasze odwołania, ale ich władze nie przyjęły wspólnej gwarancji.':'Nie uzgodniliśmy z PSL wspólnej gwarancji. Rady gmin mogą podpisać umowy osobno. Jeśli zapłacimy za ich obsługę, nie będą musiały szukać pomocy w Pałacu.',
 [opt('porady','Opłaćmy prawników dla rad. Będą mogły odmówić podpisania ugód Pałacu.','s- l+'),opt('bezPorad','Ograniczmy pomoc do naszych miast. Pozostałe gminy zwrócą się do Wolskiego.','s+ l- PL+')],f=>!f.prosLud);
 congress('liczenie','20.06','Rozmowy bez naszego udziału',f=>[
  'Kierownictwo PiS najpierw sprawdziło, czy przez zmianę premiera może odzyskać kontrolę nad zamówieniami. Po zsumowaniu własnych głosów i posłów '+(f.unia?'Ruchu Narodowego i Nowej Nadziei':'Konfederacji')+' doliczyło się '+(f.rp&&!f.przemysl?'181. Dziewięciu z Rozwoju Plus odmówiło bez gwarancji dla przemysłu.':'190. Do większości brakuje 41.'),
  f.tylkoRzad?'W marcu zostawiliśmy Bosakowi przesłuchanie poszkodowanych za naszych rządów. Z ich zeznaniami objechał okręgi. Część delegatów widzi w nim jedynego obrońcę przed dwoma kolejnymi gabinetami.':'Po marcowym wysłuchaniu Bosak nie może już wystąpić jako jedyny rzecznik załóg. Musi przekonać delegatów do obrony ich własnych mandatów.',
  '?Co zrobią ludowcy?',
  f.gminy&&rel(f,'PSL')>=4?'Zarząd PSL chce szybkiej zmiany rządu. Wójtowie przypominają jednak o grudniowej deklaracji z nami. Bez poręczenia będą głosować przeciw podpisaniu umowy.':'Wójtowie nie uzyskali wiążącej gwarancji we współpracy z nami. Upoważnili zarząd PSL do samodzielnych negocjacji z oboma kandydatami.'
 ]);
decision('kandydaci','21.06','Dwa projekty zmiany rządu',f=>[
 'Bosak i Jan Wolski zgadzają się znieść obowiązkową składkę na izby. Mentzen poprze każdego, kto zbierze resztę głosów. Dwadzieścia mandatów PSL może dopełnić tylko jedną większość.',
 canPal(f)?'Wolski ma poparcie czternastu posłów '+(f.otwarta?'dawnej Polski 2050 z klubu Polski Otwartej':'Polski 2050')+' i siedmiu katolickich związkowców. Przekonały ich ugody z gminami i gwarantowany czas w radiu.':'Bez ugód i stałej anteny Wolski nie pozyskał razem Polski 2050 i katolickich związkowców.',
 canBos(f)?'Bosak uzyskał 21 deklaracji z obozu Brauna. '+(f.tylkoRzad&&!f.cech&&!f.zjazd?'Rozstrzygnęło oddane mu przez nas marcowe przesłuchanie.':'Delegaci otrzymali od niego materiały Senatu i zapewnienie, że zachowają mandaty.'):'Bosakowi nie udało się zebrać 21 deklaracji przeciw premierowi we własnym obozie.',
 f.rp&&!f.przemysl?'Bez dziewięciu posłów Morawieckiego obaj kandydaci mogą liczyć najwyżej na 222 głosy. Nasze stanowisko przesądzi o dalszych rozmowach z PSL.':'Żaden z kandydatów nie potrzebuje głosów KO. Decydujemy, czy ułatwić ludowcom zawarcie umowy.'
],[offer('zgodaB','Uznajmy porozumienia regionalne za wiążące. Ułatwi to PSL rozmowy z Bosakiem.','PSL+ s-',requireAll([f=>!f.kraj,'Związaliśmy miasta poręczeniem krajowym.'],[canBos,'Bosak potrzebuje akt Senatu, dowodu nadużyć lub dymisji ministra oraz poparcia delegatów albo marcowego przesłuchania.'])),
 offer('zgodaC','Uznajmy mediację Pałacu za wiążącą dla naszych miast.','PL+ s+',requireAll([f=>!f.lokalne,'Miasta zastrzegły sobie prawo do osobnych umów.'],[canPal,'Wolski potrzebuje ugód Pałacu i stałej anteny.'])),
 opt('bezZgody','Odrzućmy obie gwarancje. PSL może nadal porozumieć się bez nas.','PSL- PL-'),
 opt('zawieszenie','Podważmy prawo obu kandydatów do reprezentowania gmin. Gdy zabraknie naszych gwarancji, ludowcy mogą porozumieć się bez nas.','PSL-- s- PS-')]);
function canBos(f){return !!(f.aktaBos&&(f.minister||f.protokoly)&&(f.cech||f.zjazd||f.tylkoRzad))}
function canPal(f){return !!(f.palac&&f.antena)}
function succession(f,s){
 const mor=!f.rp||f.przemysl;
 const b=canBos(f)&&!f.kraj,c=canPal(f)&&!f.lokalne,autonomous=rel(f,'PSL')<4||!f.gminy;
 const preferC=f.kraj||f.zgodaC||(!f.lokalne&&!f.zgodaB&&f.antena);
 const willing=autonomous||f.kraj||f.zgodaC||f.lokalne||f.zgodaB;
 const pick=!willing?'':c&&(!b||preferC)?'C':b?'B':'';
 const base={'PiS bez dziewięciu':125,'Grupa Morawieckiego':mor?9:0,'Narodowcy Bosaka':26,'Posłowie Mentzena':30};
 const B=vote(s,'Wariant · Krzysztof Bosak',{...base,'Działacze Izby i związkowcy':b?21:0,PSL:pick==='B'?20:0});
 const C=vote(s,'Wariant · Jan Wolski',{...base,'Katoliccy związkowcy':c?7:0,[f.otwarta?'Polska Otwarta · grupa Polski 2050':'Polska 2050']:c?14:0,PSL:pick==='C'?20:0});
 s.route=B>=231?'B':C>=231?'C':'A';f[s.route]=true;
 f.lud=pick;f.morVote=mor;
 if(f.C){assemble(s,'kat','PdR',1);f.pdr=true}
 transfer(s,s.route==='A'?'prez':'bra',f.C?'kat':f.B?'bos':'bra',7);
}
news('sukcesja','27.06','Sejm',f=>f.A?'Braun pozostaje premierem':f.B?'Krzysztof Bosak zastępuje Brauna':'Jan Wolski tworzy rząd prezydenta',f=>[
 f.A?'Nie zebrano 231 głosów za jednym następcą. Oba projekty upadły przed głosowaniem. Braun zachowuje kontrolę nad Izbą.':f.B?'231 posłów wybrało Bosaka na premiera. Nowy szef rządu oddaje stanowisko marszałka. Zamiast podporządkować Sejm delegatom, chce uzależnić dostęp do debaty od zgody klubów.':'231 posłów wybrało Jana Wolskiego. Prezydent pozostaje głową państwa. Siedmiu katolickich związkowców zakłada Porozumienie dla Rzeczypospolitej (PdR), parlamentarne zaplecze Pałacu.',
 f.lud?(f.lud==='C'?'PSL wybrało państwowe gwarancje Wolskiego.':'PSL wybrało porozumienia lokalne Bosaka.')+(f.morVote?'':' Bez gwarancji zamówień dziewięciu z Rozwoju Plus odmówiło poparcia.'):'PSL nie podpisało żadnego porozumienia. '+(!canPal(f)&&!canBos(f)?'Obu kandydatom zabrakło partnerów jeszcze przed rozmową z ludowcami.':f.lokalne||f.kraj?'Jedyny kandydat z kompletem dodatkowych podpisów nie uzyskał właściwej gwarancji.':'Ludowcy respektują sprzeciw naszych gmin.'),
 'Oba zestawienia pokazują deklaracje z negocjacji. Tych samych posłów brano pod uwagę w dwóch alternatywnych większościach.'
],succession);
congress('lewica','28.06',f=>f.pp?'Polska Pracująca':f.zl?'Powstaje Zjednoczona Lewica':'Dwa kluby lewicy',f=>f.pp?
 'Po oddaniu nadzoru ekspertom Razem znalazło sojusznika w Rozwoju Plus. Za udział załóg w radzie funduszu godzi się na publiczne wsparcie prywatnych zakładów. Obie grupy będą głosować razem.':
 f.zl?'Nowa Lewica przyjęła zasadę reprezentacji podwykonawców. Razem godzi się wejść do wspólnego rządu po wysłuchaniu ich skarg. Wspólna partia uzależnia od tej umowy poparcie dla naszej kandydatki.':
 'Razem nie uzyskało wspólnej gwarancji dla pracowników firm zewnętrznych. Nowa Lewica będzie negocjować osobno. Poparcie jednego klubu nie wiąże drugiego.',
 (f,s)=>{if(f.rp&&f.fachowcy){f.pp=true;assemble(s,'mor raz','PP',Math.min(rel(f,'R'),rel(f,'RP')))}
 else if(f.pracownicy&&(f.zalogi||f.przemysl||f.kontrolaMiast)&&rel(f,'NL')>=4)unionLeft(s)});
meeting('30.06');
