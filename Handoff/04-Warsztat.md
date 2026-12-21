# Warsztat i źródła

## Pliki i budowa

Edytuj UTF-8 w `01-Scenariusz.md` oraz `05-Sceny-archiwalne.md`. Nie zmieniaj ręcznie wynikowej wersji HTML. W skryptach roboczych nagłówki zaczynające się od dwóch krzyżyków rozdzielają strony lub epilogi, a pionowe kreski oddzielają pola. W pierwszym pliku trzy części zawierają po trzy momenty, potem jest dwanaście epilogów. Drugi plik ma cztery sceny z cytatem i odsyłaczem przy każdym z nich. Skrypt jest skrojony pod ten układ. Przy zmianie liczby części zmień także paginację, odnośniki i asercje.

- Do czytania nie trzeba niczego instalować. HTML działa lokalnie i nie odtwarza dźwięku. Używa Minion Pro, jeśli przeglądarka widzi ten krój, w przeciwnym razie Georgii lub systemowego kroju szeryfowego. W PDF osadzono podzbiór Minion Pro Regular.
- Z folderu `Handoff` uruchom `python zbuduj.py` dla samego HTML. Python 3.12 sprawdzony, do HTML wystarcza standardowa biblioteka.
- Dla PDF potrzebne są reportlab, pymupdf 1.26.7, fonttools 4.69.1 i lokalny MinionPro-Regular.otf. Polecenie `python zbuduj.py --font "ścieżka/do/MinionPro-Regular.otf"` tworzy też HTML. Skrypt domyślnie zapisuje PDF w `../output/pdf/Pierwszy-tydzien-KO.pdf`. Po zmianach odśwież kopię PDF w tym folderze i spakowane archiwum. Na komputerze autora plik fontu był w `C:/Program Files/Adobe/Adobe Media Encoder 2027/pdfl/Fonts/`. Nie dołączono luźnego pliku OTF.
- Sprawdzaj tekst, polskie znaki, zakładki, źródła i render stron po zmianach. Widok druku ma 11 stron. Na stronach 1–3 jest otwarcie, na 4–7 sceny, na 8–11 finały. Kolory tła, tekstu i akcentu to odpowiednio `#12191f`, `#f2eada` i `#ffb475`.

## Cytaty i kontekst

Treść roty premiera pochodzi od użytkownika i jest zgodna z [art. 151 Konstytucji RP](https://www.senat.gov.pl/o-senacie/wybrane-akty-prawne/konstytucja/). Zastosowano wersję dla Prezesa Rady Ministrów, bez wtrącenia dotyczącego innych urzędów, z fakultatywnym ostatnim zdaniem. Wielokropki wyznaczają cięcia montażowe. Razem tworzą pełną rotę.

Każda z dodatkowych scen używa jednego autentycznego fragmentu. Reszta dialogów, okoliczności i zestawienie z późniejszymi wydarzeniami są fikcją. Odsyłacze prowadzą do tekstów i opracowań. Nie zawieramy tu licencji na nagrania.

1. [Donald Tusk, 4 czerwca 2023, zapis przemówienia w OKO.press](https://oko.press/marsz-4-czerwca-warszawa-tusk-opozycja). Własne zaplecze KO puszcza nagranie przeciw ustępstwom lidera.
2. [Lech Kaczyński, Tbilisi, 12 sierpnia 2008, archiwum Prezydenta RP](https://www.prezydent.pl/archiwalne-aktualnosci/aktualnosci-rok-2008/wizyta-prezydenta-rp-w-gruzji%2C26753%2Carchive). Pamięć o polityce wschodniej rozdziela dwie części prawicy.
3. [Jan Olszewski, Sejm, noc z 4 na 5 czerwca 1992, wystawa IPN](https://ipn.gov.pl/download/1/1197795/WystawaJanOlszewskimniejsza.pdf#page=13). Dwa telewizory, ta sama sala sejmowa, inne zagrożenie.
4. [Tadeusz Mazowiecki, 24 sierpnia 1989, materiał ZPE](https://zpe.gov.pl/watek/LP77FEC3BV/0/a/powstanie-iii-rp/D4CN47XJE). Odpowiedzialność za własne decyzje nowej ekipy. W tekście przemówienia jest „linia”, w obiegu potocznym często pojawia się „kreska”.

## Kierunek dźwiękowy do rozważenia

[Andrzej Korzyński, Wielki układ](https://korzynski.bandcamp.com/album/wielki-uk-ad-1976) oraz [Hania Rani, Music for Film and Theatre](https://haniarani.bandcamp.com/album/music-for-film-and-theatre) to poprzednio znalezione punkty odniesienia. „Czołówka” pasuje do liczenia mandatów, „Ghosts” do oczekiwania na rotę, „Waiting” do oczekiwania na odzew z Pałacu. Cisza pod słowami przysięgi, archiwalnym głosem i rozmową telefoniczną. Dobór pozostaje propozycją. Żadnej muzyki nie wbudowano.
