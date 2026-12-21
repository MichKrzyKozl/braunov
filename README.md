# Braunov

Polska historia alternatywna opowiadana z perspektywy Koalicji Obywatelskiej. W grudniu 2027 roku Grzegorz Braun zostaje premierem. Pięć klubów ma 218 głosów. Do zmiany rządu brakuje trzynastu.

**Etap prac** · Scenariusz, statyczne prototypy wydarzeń i plan produkcji. Pełny silnik gry jest dopiero w planach. Wydarzenia, wyniki głosowań i rozmowy z przyszłości są fikcyjne.

## Układ folderów

- `Handoff/` zawiera bieżącą wersję projektu. Zacznij od [spisu materiałów](Handoff/00-START.md).
- `Inspiracje/` gromadzi lokalne źródła Dynamica, oryginalny ZIP i zrzuty ekranu w `SCRENY/`.
- `Archiwum/` przechowuje wcześniejsze prototypy, wariant Nowej Lewicy i stare paczki przekazania.
- `output/pdf/` jest katalogiem roboczym generatorów PDF.

GitHub przechowuje z tych folderów tylko `Handoff/`.

## Od czego zacząć

[Pierwszy tydzień · Przysięga](Handoff/Przysiega.html) to klikalna scena otwierająca. Otwórz ją w przeglądarce z katalogiem `fotografie` obok pliku HTML.

| Materiał | Treść |
|---|---|
| [Plan produkcji](Handoff/11-Plan-produkcji.md) | 120 zadań, 16 kart pierwszego prototypu, warunki i testy |
| [Pierwszy tydzień](Handoff/01-Scenariusz.md) | Otwarcie kampanii i dwanaście możliwych epilogów |
| [Założenia](Handoff/02-Zalozenia.md) | Punkt widzenia, frakcje i zasady pisania scen |
| [Stan prac](Handoff/03-Postep.md) | Rozstrzygnięcia, otwarte wątki i podział mandatów |
| [Przekazanie projektu](Handoff/00-START.md) | Spis rozdziałów i wskazówki dla kolejnych autorów |

## Czytanie w przeglądarce

Pobierz repozytorium przez **Code → Download ZIP** i rozpakuj je w całości. Otwórz `Handoff/Pierwszy-tydzien.html`, a następnie rozdziały HTML od 07 do 10. Ciemny plan z nawigacją znajdziesz w `Handoff/11-Plan-produkcji.html`. Pliki działają lokalnie bez serwera. Zachowaj katalog `fotografie` obok plików HTML.

Bez pobierania możesz otworzyć na GitHubie [prolog w PDF](Handoff/Pierwszy-tydzien-KO.pdf) i [Dwa czwarte czerwca](Handoff/07-Dwa-czwarte-czerwca.pdf).

## Edycja

Źródłem planu jest plik Markdown. Po zmianach uruchom w katalogu repozytorium `python Handoff/zbuduj_11.py`. Skrypt składa plan HTML i sprawdza rachunek 64 układów decyzji. Szczegóły pozostałych generatorów opisuje [warsztat](Handoff/04-Warsztat.md).

Fotografie i cytaty mają odrębne źródła oraz warunki wykorzystania. Odsyłacze znajdują się przy scenach i w [metrykach fotografii](Handoff/07-Dwa-czwarte-czerwca.json). Repozytorium nie obejmuje źródeł gier stanowiących inspirację.
