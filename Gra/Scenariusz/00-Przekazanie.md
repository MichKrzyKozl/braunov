# Braunov · Przekazanie kolejnemu modelowi

## Najnowsze uwagi Pawła i pytania na następny czat

### Muzyka do kolejnej wersji

- Dobre zakończenie KO — [Wojciech Kilar, Marsz Kawalerii](https://www.youtube.com/watch?v=aA6r0IriVpQ). Zarezerwować na finał. Wcześniejsza propozycja użycia przy powstaniu Bloku Prezydenckiego jest nieaktualna.
- Motyw Bosaka — [Szara piechota](https://www.youtube.com/watch?v=t815V9viQeU).
- Zakończenie zdecentralizowanej KO — [Gdy naród do boju](https://www.youtube.com/watch?v=TpxhoTpP9Tk). Użyć tego nagrania.
- To ustalenia redakcyjne. Nagrania nie zostały dodane do alfy 0.1.

- [Alfa 0.1](../Alfa/index.html) to lokalne wydanie dla graczy. Pliki w Gra/Alfa powstają z V i Gra/Narzedzia/menu-alfa.js. Po zmianach uruchom z katalogu projektu `node Gra/Narzedzia/alfa.cjs` i `node Gra/Narzedzia/sprawdz_alfe.cjs`. Zapis braunov.alpha.v1 przechowuje ścieżkę decyzji V. Przed VI zmień klucz lub dodaj migrację. Do sprawdzenia w przeglądarce pozostają układ, trwałość zapisu i dźwięk.

- V ma osobny ekran Źródła (#zrodla) i pięć lokalnych preludiów w folderze muzyka. Po redakcji VI dodać w tej sekcji osobną zakładkę osiągnięć. Zachować czyste ekrany wydarzeń. Przy zmianie terminów rozłamów zaktualizować score() w 21-Rok.html, które korzysta z numerów tur V.

- **2. Priorytet.** Duża część odpowiedzi ma zależeć od wcześniejszych decyzji, partnerów i sytuacji w kraju. Przygotować przykłady dla każdego rywala. Zachować możliwość ukończenia gry po utracie sojuszników. Po dodaniu opcji sprawdzić stare zapisy, które używają pozycji odpowiedzi, oraz testy osiągalności.
- **6 i 7. Wpleść w fabułę VI.** Przeciwnicy mają samodzielnie reagować na działania KO. Szczególnie ważne są różne polityczne skutki kryzysu. W V spadek gospodarczy przesuwa głosy rządzących do gracza w turach 6, 10, 14, 18 i 22. [Pomysły do VI](23-Plan-VI.html#odpowiedzi) są propozycjami, kod V pozostaje bez zmian.
- **3. Do wyjaśnienia.** Które obecne warianty są już opcjonalne? Kiedy wystarcza zmienny akapit, kiedy inna wersja obowiązkowej sceny, a kiedy cała dodatkowa scena z decyzją? Czy dodatkowe sceny mają zajmować miejsce narady? Nie ustalono tego.
- **1 i 4. Odłożyć.** Stopniowanie buntu przed rozłamem oraz niepewne prognozy głosowań zachować na później. Nadal obowiązuje poniższe zadanie o wielu terminach rozłamu. **5.** Pamięć zdradzonych sojuszników nie dostała osobnej oceny.

## Zadanie od Pawła do VI — kilka okazji do rozłamu każdej frakcji KO

W V liberałowie mogą odejść tylko w T16, konserwatyści w T18, progresywiści w T20, samorządowcy w T21. W VI każda frakcja ma móc odejść w różnych momentach kampanii, również po przetrwaniu dotychczasowej próby. Powiązać ryzyko z konkretnymi sporami, pamięcią obietnic i narastającym niezadowoleniem. Bez losowania. Pokazać ostrzeżenie i realną możliwość ugody. Przykładowe konflikty są w [planie VI](23-Plan-VI.html#rozlamy).

Sprawdzić dla każdej frakcji wcześniejszy rozłam, późniejszy rozłam po zażegnaniu pierwszego sporu i pozostanie do końca. Po odejściu rozliczyć mandaty, poparcie, doradcę i poręczenie tylko raz. Uwzględnić aktualny skład pozostałych partii. Zaktualizować drzewka po wdrożeniu.

[Plan VI · W czyim imieniu?](23-Plan-VI.html) · Autor chce umożliwić ponowny rozpad Zjednoczonej Lewicy i usamodzielnienie Razem. Podoba mu się pomysł zmiany kierownictwa KO i kilku wariantów ustroju partii. Do oceny pozostaje rola Bosaka. Plan zawiera propozycje, szczegółowe warunki nie są jeszcze zatwierdzone. Grywalna pozostaje V.

**Aktualny scenariusz to [Dwa porządki · V](21-Rok.html).** [Tekst ze wszystkimi wariantami](21-Rok.html#tekst) · [Warunki](21-Rok.html#reguly) · [Porównanie z IV](21-Rok.html#zmiany). Paweł zlecił nową wersję w osobnym pliku. Zarys IV i jego wcześniejsze demo zostały zachowane.

## Drogi partii w V

[Osiem statycznych drzewek](22-Drogi-partii.html) · [PDF](22-Drogi-partii.pdf). Zastępują dawny materiał 16 w pracy nad wersją V. Po zmianie reguł sprawdź ręcznie warunki i opisy w [generatorze](../Narzedzia/zbuduj_22.py), następnie uruchom go w Pythonie z ReportLab i Node.js w PATH. Z gry pobierane są kolory i wybrane daty do kontroli, układ gałęzi jest autorski.

[5 grudnia · największy klub PdR](21-Rok.html#gra/01011100100001111000011101000110101010112110) · 201 posłów w klubie i 36 poza nim na podstawie umów wyborczych. PSL i Samorządna RP nadal głosują oddzielnie. Nie przenoś do tej wersji mandatów z mockupu wyborów 2029.

## Ocena pomysłów na mechaniki po dodaniu doradców

Uwagi Pawła do ośmiu propozycji. Na razie zapisać do dalszej pracy, bez wdrażania.

- **5. Radykalizacja społeczeństwa** — pomysł oceniony pozytywnie. Do rozwinięcia wpływ protestów, represji i kryzysu gospodarczego na przepływ wyborców ku radykalnym partiom.
- **6. Sukcesja w PiS** — zachować na później. Braun, Bosak, Nawrocki i Morawiecki rywalizują o wpływy w strukturach PiS. KO może pośrednio pomóc jednemu z nich.
- **4. Negocjacje programowe** — ewentualnie w przyszłości. Ustępstwa wobec partnerów mogą wywołać sprzeciw własnych frakcji.
- **7. Konflikty między doradcami** — zachować z zastrzeżeniem, że grożą nadmierną rozbudową gry. Rozważano własne inicjatywy doradców, odmowę zlecenia i wspólne interwencje.
- **1. Kongresy partyjne i 2. Inicjatywa polityczna** — niejasne, jak wpasować je w kampanię. Brak decyzji o dodaniu osobnych mechanik.
- **3. Popularność poszczególnych polityków** — odrzucona jako zbędna komplikacja. Zachować poparcie partii.
- **8. Normalizacja** — Paweł nie ocenił tej propozycji.

## Narady klubu w V

[Po pierwszej turze](21-Rok.html#gra/00~) · [Przykład po dwóch rozłamach](21-Rok.html#gra/110010001000110101010011100111100010~)

Po drugiej decyzji w turach 1–23 otwiera się narada. Autor chce po jednym doradcy na frakcję i utraty doradcy po jej odejściu. Testowe obsady to Janusz Lewandowski, Barbara Nowacka, Radosław Sikorski i Rafał Trzaskowski. Próbne zasady obejmują jedno opcjonalne zlecenie, dwie narady przerwy, ugodę raz na półrocze, wystąpienie lub frakcyjne poręczenie. Po rozłamie tracimy też poręczenie. Reforma KO zachowuje pozostałych doradców. Do wyważenia po próbie.

Funkcja readGame w 21-Rok.js czyta również stare zapisy cyfrowe. Po drugiej cyfrze tury opcjonalna litera oznacza zadanie, myślnik pominięcie, a tylda otwartą naradę. Zwykłe run nadal odtwarza samą fabułę. Test sprawdz_21.cjs uwzględnia oba tryby.

## Co działa w V

- Przysięga, 24 tury i 47 decyzji od grudnia 2027 do grudnia 2028. Wotum zaufania 242 do 218. Po ewentualnym odejściu dziewięciu pozostają 233 głosy. Trzy drogi od 27 czerwca. A oznacza Brauna, B Bosaka, C bezpartyjnego Jana Wolskiego z poparciem Nawrockiego. Wolski jest postacią fikcyjną.
- [Przykładowe rokowania z PSL](21-Rok.html#gra/0000000000000000000000000) pozwalają zmienić wynik sukcesji jedną decyzją. Adres zapisuje kolejność wyborów. Po edycji kolejności opcji stare zapisy wymagają sprawdzenia.
- Cztery frakcje, przemiany ugrupowań, 18 grup poselskich i dwa warianty wniosku KO w finale. 12 zakończeń i 12 osiągnięć. To grywalny scenariusz do oceny tempa i skutków wyborów. Progi i poparcie są robocze.
- [21-Rok.js](21-Rok.js) zawiera sceny i reguły. W zapisie tur @ rozpoczyna scenę, [warunek] oznacza wariant akapitu, * wprowadza drugą decyzję. Wiersz > zawiera wybór, skutki i odpowiedź oddzielone znakiem |. Przysięga, czytnik, objaśnienia reguł i porównanie są w sąsiednim pliku HTML. Oba pliki muszą zostać razem. Fotografie korzystają z lokalnych zasobów projektu.
- Uruchom z katalogu projektu `node Gra/Narzedzia/sprawdz_21.cjs`. Próba obejmuje 12 000 przebiegów i 17 porównań z jedną zmienioną decyzją. Sprawdza osiągalność, rachunek mandatów, poparcie i spójność wybranych przemian. Nie służy do szacowania szans gracza.
- Do oceny po lekturze pozostają tempo drugich decyzji, czytelność ostrzeżeń przed rozłamami, trudność trzech ścieżek i waga sondaży. Starsze wskazówki poniżej opisują pochodzenie pomysłów. Dla bieżącej wersji miarodajny jest plik 21.

Pracuj w `C:\Users\pawel\Documents\ChatGPT\braunov`. Starszy katalog sesji `go-on` może nadal być domyślnym katalogiem narzędzi. Ustaw właściwy katalog roboczy. Pisz po polsku.

## Materiały sprzed V · Nawrocki i małe partie

W IV Blok Prezydencki jest otoczeniem bez mandatów. W proponowanym rozwinięciu KO w marcu oddaje Pałacowi pieczę nad ugodami, a 11 czerwca udostępnia mu antenę. Sukces mediacji może po czerwcowym kryzysie doprowadzić do powstania zespołu posłów w lipcu, a w sierpniu do założenia Porozumienia dla Rzeczypospolitej (PdR). Nawrocki pozostaje bezpartyjny. Jesienią kolejne zjazdy decydują o integracji. Inspiracja w lokalnych scenach Dynamica, pliki schleicher_8 oraz schleicher_10 do schleicher_14. Każde ugrupowanie wymaga własnego powodu, warunku zależnego od KO i możliwości odmowy.

[Wybory 2029](../../Mockupy/Podglad/Blok-prezydencki.html) to skrajny wariant epilogu poza rokiem kampanii. Kliknięcie wciętych wierszy rozwija osiem historii. PdR może przejąć PiS, Rozwój Plus, Polskę 2050, Chrześcijańską Demokrację oraz Ruch Narodowy. Najpierw musi powstać Unia Narodowa. Dopiero po ujawnieniu przez KO protokołów i zerwaniu Bosaka z Braunem narodowcy mogą dołączyć do PdR. Siedmiu dysydentów z Konfederacji Korony Polskiej liczymy osobno. PSL i Samorządna Rzeczpospolita pozostają samodzielnymi partnerami. W przykładzie blok ma 242 mandaty przed wyborami i 308 po nich. To fikcyjne dane mockupu, nie wynik symulacji ani obowiązkowy finał.

### Barwy i wyniki

Stosuj oficjalne kolory, gdy są dostępne. PiS ma #1A2973. Autor wybrał dla Ruchu Narodowego ciemną zieleń #0B6037 ze względu na skojarzenie ideowe. Nowa Nadzieja ma #00B9DC. Paweł wybrał srebrnoszary #BFC8CC dla Bloku Prezydenckiego i PdR. W wynikach pokazuj blok pogrubionym wierszem, pod nim w tej samej tabeli wcięte ugrupowania. Nie doliczaj ich powtórnie. Wszystkie mandaty wylatują ze środka jednocześnie.

## Panel gry w demie

[Wersja bez muzyki](../../Mockupy/Podglad/Wyniki-wyborow.html) i lokalne demo z muzyką korzystają z paneli z [warianty.mjs](../Narzedzia/warianty.mjs). Po zmianie sceny lub paneli odśwież obie wersje poleceniami z początku generatora. Podgląd przysięgi jest generowany z [tekstu sceny](Przysiega.html). Lewa kolumna pokazuje miesiąc, partię, pozycję, przywództwo, nastroje czterech frakcji i relacje z siedmioma partiami. Prawa pokazuje władze i Sejm. Nazwisko premiera ujawniamy dopiero na ostatnim ekranie. Nastroje i relacje są próbką do oceny interfejsu. Ich początkowych wartości jeszcze nie ustalono.

Pomysł do rozważenia przy kolejnej redakcji. KO zaczyna w opozycji. Jeśli pozostałe kluby upoważnią ją do wspólnych rozmów, prowadzi opozycję. Po samodzielnym układzie z Pałacem może stracić ten mandat. W Ruchu Obywatelskim Tusk może pozostać przewodniczącym, a komitety uzyskać prawo zatwierdzania umów. Te warianty nie są jeszcze mechaniką dema.

## Co otworzyć

1. [19-Rok.html](19-Rok.html) to poprzedni zarys, redakcja IV. [20-Partie.html](20-Partie.html) zawiera późniejsze poprawki do ugrupowań. W działającej wersji warunki z 20 dostosowano do kalendarza V. Nie wszystkie propozycje mechanik z 20 są zatwierdzone.
2. [02-Zalozenia.md](02-Zalozenia.md) opisuje styl i frakcje. [03-Postep.md](03-Postep.md) rozdziela działające próby i dalsze prace. [00-START.md](00-START.md) zawiera indeks.
3. [Przysięga](Przysiega.html) to klikalne otwarcie. [01-Scenariusz.md](01-Scenariusz.md) zawiera też 12 epilogów do adaptacji. Nie ma jeszcze pełnego silnika gry. Dokumenty 11–18, próby i diagramy dotyczą wcześniejszych redakcji. Stare nazwy, pięć frakcji, kalendarz 106 kart i tory A–D są nieaktualne.

## Ustalenia autora

- Gracz kieruje KO. Rok od 13 grudnia 2027 do 13 grudnia 2028. Bez przedterminowych wyborów. W otwarciu przeplataj słowa przysięgi z wydarzeniami, nazwisko premiera ujawnij na końcu. Początkowo tylko cała prawica może zawrzeć koalicję. Braun zgadza się wyłącznie na własny gabinet. Buduje Kongres i wpływy w terenie, aby uniezależnić się od PiS.
- 4 czerwca odbywa się wotum wobec ministra. 27 czerwca Braun zostaje, Bosak obejmuje rząd albo Nawrocki podporządkowuje sobie gabinet innego premiera. Każdy rywal ma własne drugie półrocze. Zwycięstwo KO dopiero na końcu. Potem tylko epilog.
- Decyzje KO mają także pośrednio zmieniać inne partie. Zero losowości. Proste sprawdzenia konkretnych obietnic i głosów. Poparcie i gospodarka na pierwszym planie, media i Kościół w konkretnych konfliktach. Nie zmuszaj gracza do wyboru między zgodnymi działaniami.
- W KO działają cztery frakcje. Są to liberałowie, progresywiści, konserwatyści i samorządowcy. Państwowcy usunięci. Pełnomocnictwa do rozmów z Pałacem wydaje kierownictwo. Dziewięcioro z Wybrzeża to grupa ponad podziałami.
- Zaniedbanie progresywistów otwiera drogę do Partii Postępu z Nową Lewicą, konserwatystów do Chrześcijańskiej Demokracji. Liberalni dysydenci wzmacniają ocalałą Polskę 2050, blokując Trzecią Drogę. Po rozpadzie Polski 2050 mogą utworzyć Wolnych Demokratów. Samorządowcy mogą wywalczyć lokalną ugodę, zreformować KO w Ruch Obywatelski albo odejść do Samorządnej Rzeczypospolitej.
- Rozpad Konfederacji automatycznie tworzy Unię Narodową Bosaka i Brauna. Mentzen zachowuje Nową Nadzieję. Pisz pełną nazwę Konfederacja Korony Polskiej. Blok Prezydencki to potoczne określenie bezpartyjnego otoczenia Nawrockiego, bez własnych mandatów.
- Polska Pracująca łączy Razem i Rozwój Plus w jedną partię. Zjednoczona Lewica łączy Razem i Nową Lewicę. Nie licz tych samych ludzi dwa razy. Wszystkie 13 przemian i ich zależności opisuje [katalog partii](20-Partie.html#indeks).

## System mieszany · założenia sprzed V

Łącz pamięć konkretnych decyzji z punktami, które narastają lub maleją po kolejnych wydarzeniach. Zapisuj osobno fakty, takie jak dotrzymanie obietnicy, odrzucenie ultimatum czy rozpad partii. Przy rozstrzyganiu scen sprawdzaj zarówno progi punktowe, jak i potrzebne fakty. Te same decyzje zawsze dają ten sam wynik.

**Autor pozwala zmienić liczbę i dobór statystyk podczas przepisywania scenariusza.** Propozycja 20 wartości liczbowych na starcie jest robocza. Można je dodawać, scalać lub usuwać zależnie od potrzeb fabuły. Jeśli o wyniku przesądza jedno wydarzenie, wystarczy zapamiętać decyzję. Licznik ma sens, gdy kilka różnych wyborów wpływa na późniejszy konflikt. W V część liczników zastąpiły konkretne obietnice.

- **4 liczniki niezadowolenia w KO.** Osobno dla liberałów, progresywistów, konserwatystów i samorządowców. Przykładowa skala 0–10 obejmuje lojalność (0–3), krytykę (4–5), nieposłuszeństwo (6–7), ultimatum (8–9) i możliwość rozłamu (10). Przed odejściem daj graczowi szansę na ugodę.
- **7 konfliktów w pozostałych partiach.** PiS — wpływy Morawieckiego. Konfederacja — konflikt narodowców z wolnościowcami. Polska 2050 — siła struktur terenowych. PSL — niezależność od Pałacu. Nowa Lewica — poparcie dla zjednoczenia lewicy. Razem — gotowość do kompromisu. Konfederacja Korony Polskiej — autorytet Brauna.
- **8 wartości poparcia** dla ugrupowań początkowych oraz **1 wskaźnik gospodarki**. Po rozłamach i połączeniach dostosuj listę ugrupowań. Zapamiętane decyzje fabularne liczymy osobno.

**Przykład.** Przy niezadowoleniu liberałów na poziomie co najmniej 8 pada ultimatum. Ustępstwo KO pozwala uniknąć rozłamu. Odrzucenie ultimatum może podnieść niezadowolenie do 10. Wtedy o kierunku odejścia decyduje los Polski 2050. Jeśli przetrwała, liberałowie ją wzmacniają i blokują Trzecią Drogę. Jeśli wcześniej się rozpadła, zakładają Wolnych Demokratów. Progi i punktację można dostroić po rozpisaniu scen.

## Uwagi po próbie wydarzenia

- Paweł wybrał perspektywę „ducha” całej KO. Wzór to [„Niedziela bez partii” w zasadach pisania](02-Zalozenia.md#perspektywa-narratora). Prowadź narrację polityczną w pierwszej osobie liczby mnogiej, z oszczędną ironią i zmiennymi akapitami o skutkach naszych decyzji. Ogranicz dialogi i skupienie na pojedynczych osobach.
- [W sprawach sumienia](../../Mockupy/Podglad/W-sprawach-sumienia.html) pokazuje cztery warianty tekstu w stylu UI „Gabinet”. Pięć odejść w mockupie to stary przykład. Przy powstaniu Chrześcijańskiej Demokracji autor chce **15–25 posłów z KO**. Dobierz liczbę do fabuły i przelicz głosy. 19 było sugestią, nie ustaloną wartością.

## Warsztat

Pisz konkretnie, z perspektywy „my” w KO. Bez retorycznych pytań. Każda strona wierzy w swoje racje. Inspiracje to Dynamic Social Democracy i Germany to Save. Ciemny HTML, Minion Pro, kolorowe nazwy ugrupowań, prawdziwe zdjęcia i zweryfikowane cytaty. Schematy statyczne. Nie generuj grafiki ani audio.

[START.html](../../START.html) prowadzi do materiałów. Kod i narzędzia są w Gra, podglądy w Mockupy. Archiwum pozostaw bez zmian. Nie odtwarzaj synchronizacji czatów, cyklicznych zadań, folderu output ani ZIP-ów. Nie uruchamiaj głośnego dema bez potrzeby. Sprawdź stan roboczy, zachowaj bieżące zmiany i nie publikuj bez polecenia.
