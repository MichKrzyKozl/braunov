// Punkty finansują działalność partii. Gwarancje gmin i wydatki państwa nie obciążają tej kasy.
const finances={start:4,limit:Infinity,period:4,income:1};
const expenses={
 biura:[2,'Czynsz za biura powiatowe'],
 osobno:[1,'Utrzymanie odrębnych dyżurów'],
 prosPSL:[1,'Konferencja gmin'],
 inspekcja:[1,'Pomoc prawna dla podwykonawców'],
 prosPL:[1,'Zebranie i ochrona dokumentów'],
 sady:[2,'Obsługa odwołań'],
 zbiorowe:[2,'Koszty procesu'],
 wglad:[1,'Kontrola pełnomocnictw'],
 radio:[2,'Produkcja audycji regionalnych'],
 protokoly:[1,'Weryfikacja upoważnień'],
 wejsc:[1,'Praca obserwatorów przy Izbie'],
 regiony:[1,'Sieć pełnomocników'],
 porady:[2,'Prawnicy dla gmin'],
 hala:[2,'Wynajem sal na zjazdy'],
 skarga:[1,'Wspólna obsługa skarg'],
 goscie:[1,'Nagrania organizacji społecznych'],
 oslonimy:[2,'Obsługa pozwów gmin'],
 samodzielna:[2,'Niezależna redakcja radiowa'],
 duet:[1,'Wspólna redakcja radiowa'],
 skargiOb:[1,'Publiczny rejestr skarg'],
 zjazdy:[1,'Obsługa zjazdów okręgowych'],
 komisja:[1,'Organizacja przesłuchań'],
 wlasna:[2,'Prawnicy niezależnej rady'],
 wspolnyGlos:[1,'Debaty w powiatach'],
 audyt:[2,'Niezależny audyt spisów'],
 ro:[2,'Utworzenie federacji komitetów'],
 zgoda:[1,'Zebranie podpisów w kołach'],
 dziennik:[2,'Niezależne pasmo regionalne'],
 publikacja:[1,'Przygotowanie publikacji'],
 mandaty:[2,'Głosowania w okręgach']
};
function expense(s,o){
 const type=calendar[s.i].type;
 if(type==='meeting'&&/^[abcd]$/.test(o.key))return [1,'Organizacja wystąpienia'];
 return type==='decision'?expenses[o.key]:undefined;
}
const price=(s,o)=>expense(s,o)?.[0]||0;
const affordable=(s,o)=>price(s,o)<=s.cash;
const untilIncome=s=>finances.period-(s.count+s.forced)%finances.period;
function post(s,amount,reason){
 s.cash+=amount;
 s.records.push({day:calendar[s.i].day,amount,reason,balance:s.cash});
}
Object.assign(expenses,{
 stenogram:[1,'Niezależna dokumentacja posiedzeń'],
 wspolneRadio:[2,'Transmisja z regionów'],
 wydanieSpecjalne:[1,'Dodatkowe wydanie radiowe']
});
