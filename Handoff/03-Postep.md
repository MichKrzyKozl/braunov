# Stan prac | Braunov

**Redakcja II** · [Niedziela bez partii](17-Scenariusz.html) · [Porównanie wersji](17-Zmiany.html)

[Plan kampanii](12-Plan-wydarzen.html) obejmuje sześć aktów, 106 kart, w tym 38 kart decyzji KO, cztery warianty przebiegu, dwanaście przemian ugrupowań i dwanaście epilogów. [Pięć propozycji wielkich scen](15-Wielkie-sceny.html) wpleciono w istniejące karty C03, L03, E05, F01 i F13.

Rozpisano 43 sceny. Pozostałe karty są skrótami, epilogi zachowano. Wybory organizacji w P21 nie dają mandatów. W każdej scenie po Z04, K15 lub L10 sprawdzaj rzeczywistego premiera. Gdy Bosak obejmuje prezydenturę, partyjne zadania wykonuje jego zastępca. Nie korzystaj z obu ról naraz.

## Co działa

- [Sceny partii](16-Sceny-partii.html) i [dane do scenariusza](16-Sceny-partii.json) obejmują 30 fragmentów 24 kart w torze B. Identyfikator z literą oznacza część karty, bez nowej tury. Kolumny oddzielają organizacje. Trzecia Droga ma dwa kluby, Polska Otwarta zachowuje tożsamość Polski 2050, a do utworzenia Zjednoczonej Lewicy potrzeba obu uchwał J02.

- [Drogi partii](16-Drogi-partii.html) to oddzielna próba na wariancie B. Uzupełnienia w kalendarzu są oznaczone jako propozycje. Nie zmieniaj składu klubów przy samej wymianie władz. Przy wdrażaniu sprawdzaj rzeczywisty wynik lokalny zamiast uproszczeń próby.

- [Demo](Przysiega.html) pokazuje przysięgę 13 grudnia 2027. Wotum zaufania następuje 14 grudnia, telefon do Tuska 23 grudnia.
- [Próba kryzysu](12-Plan-wydarzen.html#bony) obejmuje 32 kombinacje. Osiem partii, trzy grupy wierzycieli, robocze przepływy poparcia. Dotyczy wariantu A przed uwzględnieniem rozłamów.
- [Próba przemian](12-Plan-wydarzen.html#proba) obejmuje 128 kombinacji. J01–J03 dotyczą lewicy, W01–W03 Polski 2050, W04 wspólnej kandydatury.
- Próby działają osobno. Kalendarz filtruje sceny. Nie ma jeszcze silnika całej kampanii ani systemu odblokowującego osiągnięcia.

## Następne prace

1. Zaimplementować napisane odpowiedzi K04, powrót w K16 oraz zamiennik M03. Pierwszy wycinek K01–K16 ma sześć decyzji i 64 układy. Nie dodawać do niego pełnej symulacji wyborów.
2. Określić podział poparcia po rozłamach, wyniki wyborów, trzy okręgi senackie i kandydatów w 2030. Wciąż otwarte są tożsamość osoby, która ujawniła listy prawicy, oraz źródło głosu w Pałacu.
3. Dla każdej przemiany sprawdzić wynik po zmianie jednej decyzji KO. Media i Kościół zmieniają przebieg konkretnych sporów. Stałe znaczenie mają poparcie i gospodarka. Brakująca reguła wymaga dopisania, nigdy losowania.
4. Sprawdzić osiągalność [odznak](14-Osiagniecia.html), zwłaszcza A15, A16 i A23. Zachować środek transportu protokołu, głosowanie imienne i wyniki sprzed weryfikacji.

## Jak czytać plan

A oznacza pozostanie Brauna, B rząd Kosiniaka bez skrócenia kadencji, C wybory zimą, D wybory latem. Po wyborach liczymy nowy skład izb. W HTML pole `data-r` wskazuje warianty, gwiazdka oznacza wspólne miejsce na scenę warunkową. `data-p` odpowiada numerom z [warunków przemian](13-Warunki-powstania.html).

## Sejm na starcie

| Strona | Mandaty |
|---|---:|
| KO | 145 |
| Nowa Lewica | 25 |
| PSL | 20 |
| Polska 2050 | 14 |
| Razem | 14 |
| PiS | 134 |
| Konfederacja | 56 |
| Korona | 52 |

Łącznie 460. Podział fikcyjny, zachowany dla ciągłości. KO wygrywa, ale pięć klubów ma tylko 218. W trzecim kroku 111 z PiS, 56 z Konfederacji i 52 z Korony głosuje za Braunem. Wynik to 219 za, 218 przeciw, 23 z PiS wstrzymuje się. Powołanie i przysięga poprzedzają głosowanie nad wotum.

Dwa zegary napędzają otwarcie. Pięć klubów, Korona i Konfederacja mogą razem zebrać 326 głosów przy wymaganych 307 za skróceniem kadencji. Za zmianą premiera w konstruktywnym wotum nieufności potrzeba 231 głosów. Kaczyński oferuje brakujących trzynastu, lecz nie gwarantuje poparcia reszty opozycji dla wskazanego kandydata. Trzeba uzgodnić konkretną osobę. Głosowanie nad wnioskiem jest możliwe dopiero po upływie siedmiu dni od zgłoszenia. Nie zamieniaj telefonu w natychmiastową zmianę rządu. Źródłem procedur są [art. 98, 151, 155 i 158 Konstytucji](https://www.senat.gov.pl/o-senacie/wybrane-akty-prawne/konstytucja/).

[Rachunki późniejszych głosowań](12-Plan-wydarzen.html#liczenie) · [Zobowiązania frakcji](12-Plan-wydarzen.html#klub) · [Spory bez osobnych statystyk](12-Plan-wydarzen.html#nurty)
