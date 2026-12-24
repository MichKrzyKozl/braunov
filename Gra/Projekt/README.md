# Braunov · Trzynaście głosów · IX

[Zagraj](../Scenariusz/28-Rok-IX.html#start) · [Wyniki 2027](../Scenariusz/28-Rok-IX.html#wybory) · [Zjazd PdR](../Scenariusz/Zapisy/IX/02-Nawrocki-wrzesien.html)

Zmieniaj pliki w tym katalogu. Po zapisie uruchom z głównego folderu repozytorium

```sh
node Gra/Projekt/buduj.cjs
node Gra/Narzedzia/sprawdz_26.cjs --ix
```

Budowa korzysta z Node.js oraz wspólnego generatora przebiegów `Gra/Narzedzia/proby_26.cjs`. Osadza kod, style i biblioteki w `Gra/Scenariusz/28-Rok-IX.html`. Zdjęcia i muzykę gra czyta jak dotąd z plików obok strony. Poprzednie wydania HTML można pominąć przy budowie. Polecenie `node Gra/Narzedzia/zbuduj_28.cjs` uruchamia ten sam proces.

## Co edytować

| Zmiana | Plik |
| --- | --- |
| Wyniki wyborów, porządek ław, pochodzenie posłów bloku | [dane/wybory.js](dane/wybory.js) |
| Kolory i liczebność grup posłów | [dane/partie.js](dane/partie.js) |
| Tekst sceny i odpowiedzi | [wydarzenia](wydarzenia/), osobny plik dla każdego miesiąca |
| Warunki i skutki | [silnik](silnik/), w tym budżet, partie, przebieg i głosowania |
| Przysięga, panele, portrety, źródła i muzyka | [widok](widok/) |
| Diagram i tabele | [widok/wybory.js](widok/wybory.js) oraz [style/wybory.css](style/wybory.css) |
| Przyciski u góry i przewodnik | [szablon.html](szablon.html) |
| Adresy ekranów | [widok/nawigacja.js](widok/nawigacja.js) |
| Kolejność dołączania plików | [moduly.json](moduly.json) |

## Jak dopisać wydarzenie

Wstaw scenę we właściwym miejscu miesiąca. Identyfikator ma być unikalny. Wzory wywołań są w [kalendarzu](silnik/kalendarz.js). Komunikat `news` może mieć jedną kontynuację. W `decision` podaj listę odpowiedzi `opt`. Warunek dostępności opcji odczytuje fakty i stan gry. Zmiany wprowadzaj przy wejściu w scenę lub wykonaniu odpowiedzi. Samo rysowanie ekranu powinno być powtarzalne.

Adres `#gra/…` zapisuje kolejne numery odpowiedzi. Zmiana kolejności scen lub odpowiedzi może zmienić znaczenie starych zapisów. Po takiej zmianie sprawdź oba przykłady Nawrockiego. Początek z wyborami leży poza kalendarzem, więc zachowuje zgodność z IX.

## Izba Wspólnot

[Podział miejsc](silnik/izba.js) wynika z wyborów w 72 organizacjach i regulaminu z 22 kwietnia. Scena kongres z 3 maja zapisuje wynik w s.izba. W zakładce sondaży pozostaje historyczny skład z dnia wyborów. [Podkowa](widok/izba.js) pokazuje 144 delegatów i wyróżnia 15 wybranych spośród nich członków prezydium. Do większości potrzeba 8 miejsc.

## Wykresy

Dane procentowe są w setnych częściach procentu. Mandaty wynikają z grup posłów. Wykres otwarcia czyta stan początkowy, wrześniowy i boczny czytają stan bieżący, a wykresy wotum liczbę głosów za. Próg 231 dotyczy wniosków o odwołanie ministra i rządu. Ekran wyniku głosowania łączy pozostałych posłów w jedną grupę.

W katalogu [vendor](vendor/) są D3 i d3-parliament z lokalnej kopii Dynamic Social Democracy oraz teksty licencji. W bibliotece parlamentu usunięto wypisywanie danych do konsoli. Czasy przelotu kropek nie wpływają na przebieg gry.

Dodatkowy test ekranu wymaga `jsdom@26.1.0` dostępnego dla Node.js. Do uruchomienia gry ani jej budowy ten pakiet nie jest potrzebny.

```sh
node Gra/Projekt/testy/wykres.cjs
```

