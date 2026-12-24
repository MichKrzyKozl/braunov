# Trzynaście głosów · Redakcja X

[Graj lokalnie](../Scenariusz/30-Rok-X.html#start) · [Drogi partii](../Scenariusz/31-Drogi-X.html) · [Pięć plansz w PDF](../Scenariusz/31-Drogi-X.pdf) · [Warunki przemian](../Scenariusz/31-Warunki-X.html) · [Raport](../Scenariusz/32-Raport-X.html)

Do grania wystarczy przeglądarka. Wersja X korzysta z fotografii i nagrań w katalogu Scenariusz. Nie przenoś samego pliku HTML bez zasobów. Projekt IX zachowuje własną stronę i zapisy. Wspólne biblioteki i ich licencje pochodzą z ../Projekt/vendor.

## Budowa i próby

W tym katalogu uruchom polecenia w Node.js. Do budowy wystarczą moduły wbudowane. Sprawdzono w Node.js 26.

| Polecenie | Zakres |
| --- | --- |
| `node buduj.cjs` | Składa grę i przykładowe przebiegi. Sprawdza pokrycie kalendarza, odpowiedzi, finałów i odznak. |
| `node testy/proby.cjs 12000` | Sprawdza budżet po każdym ruchu, dostępność odpowiedzi, grupy posłów, sondaże, 144 delegatów i 15 miejsc w prezydium, progi, utratę doradców oraz skutki gospodarcze. |
| `node testy/balans.cjs` | Porównuje cztery pary zapisów, odtwarza adresy, próbuje siedem strategii i trzy stałe kolejności. |
| `node wydanie.cjs` | Buduje grę, wykonuje analizę balansu i odtwarza plansze HTML, warunki przemian i raport z prób. |
| `node plansze.cjs` | Odświeża same drzewka HTML. Skład plansz i opisy są w tym pliku. Po zmianie scenariusza porównaj je z przejściami w 31-Warunki-X.html. |
| `node drukuj.cjs` | Odświeża plansze HTML, sprawdza szerokości napisów i przebieg linii oraz zapisuje pięć stron 31-Drogi-X.pdf. Wymaga playwright-core i Google Chrome. |
| `node testy/widok.cjs` | Opcjonalna próba w wyciszonym Chrome. Wymaga dostępnego pakietu playwright-core i przeglądarki Chrome. Bez zapisu zrzutów, chyba że podano istniejący katalog w X_PREVIEW. |

Test przeglądarkowy przechodzi przez prolog, naradę, wieloczęściowe sceny i cały rok, odświeża finał, sprawdza poprzednie adresy i podglądy, liczy miejsca na wykresach i kontroluje wybrane ekrany w dwóch rozmiarach. Weryfikuje także widoki przykładowe dla każdego etapu i zakończenia. Próby silnika używają powtarzalnej sekwencji odpowiedzi poza grą. Nie wyczerpują wszystkich możliwych sekwencji.

## Gdzie edytować

- `moduly.json` ustala kolejność ładowania. Każdy nowy moduł dopisz do spisu. Nie poprawiaj ręcznie wygenerowanych stron.
- `wydarzenia/2027-12.js` do `2028-12.js` zawierają podstawową kampanię. Uzupełnienia X znajdują się w `wiosna.js`, `lato.js`, `kluby.js`, `jesien.js` i `grudzien.js`. Na końcu tego ostatniego kalendarz jest porządkowany według daty z zachowaniem kolejności rejestracji dla tego samego dnia.
- `silnik/redakcja.js` zawiera funkcje budowy wydarzeń i dodatkowe koszty. Warianty warunkowe zapisuj przez `offer`. Pusty tekst reguły oznacza dostępność. Pozostałe wartości są widocznym uzasadnieniem odmowy. Gdy odmowa nie ma sensu w danym przebiegu, ukryj ofertę przez warunek w `opt`.
- `silnik/partie.js` obsługuje podziały, poręczenia i relacje. `silnik/sejm.js` przechowuje rozłączne grupy posłów. `silnik/wotum.js` rozlicza oba terminy i wybiera epilog. `dane/osiagniecia.js` zawiera warunki osiągnięć. `drzewa.cjs` łączy zarejestrowane zmiany klubu z opisami ich przyczyn. Gdy zmieniasz warunek, zaktualizuj opis.
- `widok/` i `style/` zachowują układ IX. Podział długiej sceny to akapit zaczynający się znakiem zapytania. Nie tworzy kroku zapisu, nie nalicza składki ani punktu osiągnięcia.
- `silnik/przebieg.js` zapisuje trasę w adresie, np. `#gra/x1,wotum:_`. Nie zmieniaj znaczenia istniejących identyfikatorów. Numerów odpowiedzi nie ma w zapisie. Po zmianie kolejności scen lub warunków sprawdź wcześniejsze adresy, przy zmianie niezgodnej zachowaj oddzielne wydanie. Podgląd `#pokaz/` nie przyznaje osiągnięć. Odznaki X mają osobny klucz w pamięci przeglądarki.

