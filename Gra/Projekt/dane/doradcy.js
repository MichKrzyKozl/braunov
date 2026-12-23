const advisors={
 l:{name:'Janusz Lewandowski',photo:'lewandowski',color:'#94cee7',press:'a',
    deal:'Otworzyć księgi kampanii',detail:'Kluby poznają nazwiska poręczycieli. Przy grudniowym głosowaniu spełnimy warunek jawności umowy.',
    report:'W czytelni sejmowej wyłożono księgi wraz z podpisami poręczycieli. Pierwsze kopie zamówili posłowie PiS.',
    tour:'Spotkanie z przedsiębiorcami',peace:'Oddać kołom kontrolę nad składkami',reply:'Po raz pierwszy od wyborów okręgi zatwierdzą nasze rachunki przed wpłatą składki.'},
 p:{name:'Barbara Nowacka',photo:'nowacka-2024',color:'#e4a1bf',press:'b',
    deal:'Zwołać rady pracowników',detail:'Razem i lewica uznają, że załogi mają reprezentację. Pozostałe warunki poparcia nadal obowiązują.',
    report:'Do stołu dopuszczono pracowników podwykonawców. Na wspólnej liście delegatów znalazło się jedenaście nazwisk spoza central związkowych.',
    tour:'Otwarta debata w szkołach',peace:'Dopuścić głos młodzieżówek',reply:'Młodzieżówki uzyskały prawo zgłaszania poprawek. Pierwszą przyjęto głosami starszej części klubu.'},
 k:{name:'Radosław Sikorski',photo:'sikorski',color:'#b8b2ec',press:'c',
    deal:'Uzyskać poręczenie dla delegatki',detail:'Przy krótkim mandacie siedmiu katolickich związkowców poprze nas po uznaniu Wójcik, nawet bez protokołu w parafiach. Układ nie wiąże PdR.',
    report:'Siedem podpisów pod poręczeniem trafiło do sekretariatu Senatu. Związkowcy zastrzegli, że gwarantują jedynie sto dni.',
    tour:'Debata o bezpieczeństwie kraju',peace:'Zwolnić koła z dyscypliny w sprawach sumienia',reply:'Wspólne stanowisko przyjęto z trzema zdaniami odrębnymi. Wszystkie wydrukujemy w biuletynie.'},
 s:{name:'Rafał Trzaskowski',photo:'trzaskowski',color:'#90cda5',press:'d',
    deal:'Zebrać gwarancje miast dla gmin',detail:'W grudniu PSL uzna poręczenie miast. Jeśli odrodzi się Trzecia Droga, nadal potrzebujemy zgody jej drugiego klubu.',
    report:'Miasta zgodziły się ręczyć także za gminy z wójtem spoza opozycji. Ludowcy przyjęli wykaz bez poprawek.',
    tour:'Objazd miast powiatowych',peace:'Przekazać kołom wybór pełnomocników',reply:'W siedmiu powiatach nasi pełnomocnicy przegrali głosowanie. W pozostałych przestano zbierać podpisy pod żądaniem zjazdu.'}
};
const retained=(s,k)=>s.n[k]!==null;
const guaranteed=(s,k)=>!!s.deals[k]&&retained(s,k);
