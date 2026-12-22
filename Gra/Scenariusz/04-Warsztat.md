# Warsztat i źródła

## Edycja

[Zarys IV](19-Rok.html) edytujemy bezpośrednio w HTML. Po zmianach zaktualizuj próbę warunków i wykonaj `node Gra/Narzedzia/sprawdz_19.cjs`. Przy zmianach otwarcia zachowaj zgodność z 01-Scenariusz.md. Kalendarz 12, dokumenty 07–18 i ich generatory dotyczą poprzednich wersji.

Teksty i pliki wynikowe są w `Gra/Scenariusz`. Skrypty i style generatorów są w `Gra/Narzedzia`. Wykonuj polecenia z katalogu głównego.

- [Przysięga](Przysiega.html) jest źródłem otwarcia. Dalszy tekst i finały są w [scenariuszu](01-Scenariusz.md). Dawny generator `zbuduj.py` obsługuje wyłącznie archiwalną wersję.
- Ze źródła [rozdziału 07](07-Dwa-czwarte-czerwca.json) korzysta `zbuduj_07.py`. Metryki zdjęć pozostają w JSON. Zachowaj katalog `fotografie` przy HTML.
- Po zmianie [planu produkcji](11-Plan-produkcji.md) uruchom w katalogu głównym `python Gra/Narzedzia/zbuduj_11.py`. Generator sprawdza rachunek 64 układów pierwszej próby.
- Rozdziały 08–10 i 12–15 edytuj bezpośrednio w HTML. Paletę przechowuje `barwy.py`. Po zmianie nazw sprawdź ich kontekst oraz odsyłacze do kart.
- Demo do wysłania powstaje w katalogu głównym przez `node Gra/Narzedzia/warianty.mjs "plik.mp3" "Mockupy/demo" --demo`. Skrypt korzysta z szablonu sceny, `warianty.css`, zdjęć i dostarczonego nagrania. Pliki źródłowe zostają bez zmian.
- Przeglądarka korzysta z lokalnego Minion Pro lub kroju zastępczego. Pisząc scenę z cytatem, zachowaj źródło i odróżnij tekst archiwalny od fikcji.

## Cytaty i kontekst

Treść roty premiera pochodzi od użytkownika i jest zgodna z [art. 151 Konstytucji RP](https://www.senat.gov.pl/o-senacie/wybrane-akty-prawne/konstytucja/). Zastosowano wersję dla Prezesa Rady Ministrów, bez wtrącenia dotyczącego innych urzędów, z fakultatywnym ostatnim zdaniem. Wielokropki wyznaczają cięcia montażowe. Razem tworzą pełną rotę.

Każda z dodatkowych scen używa jednego autentycznego fragmentu. Reszta dialogów, okoliczności i zestawienie z późniejszymi wydarzeniami są fikcją. Odsyłacze prowadzą do tekstów i opracowań. Nie zawieramy tu licencji na nagrania.

1. [Donald Tusk, 4 czerwca 2023, zapis przemówienia w OKO.press](https://oko.press/marsz-4-czerwca-warszawa-tusk-opozycja). Własne zaplecze KO puszcza nagranie przeciw ustępstwom lidera.
2. [Lech Kaczyński, Tbilisi, 12 sierpnia 2008, archiwum Prezydenta RP](https://www.prezydent.pl/archiwalne-aktualnosci/aktualnosci-rok-2008/wizyta-prezydenta-rp-w-gruzji%2C26753%2Carchive). Pamięć o polityce wschodniej rozdziela dwie części prawicy.
3. [Jan Olszewski, Sejm, noc z 4 na 5 czerwca 1992, wystawa IPN](https://ipn.gov.pl/download/1/1197795/WystawaJanOlszewskimniejsza.pdf#page=13). Dwa telewizory, ta sama sala sejmowa, inne zagrożenie.
4. [Tadeusz Mazowiecki, 24 sierpnia 1989, materiał ZPE](https://zpe.gov.pl/watek/LP77FEC3BV/0/a/powstanie-iii-rp/D4CN47XJE). Odpowiedzialność za własne decyzje nowej ekipy. W tekście przemówienia jest „linia”, w obiegu potocznym często pojawia się „kreska”.


## Redakcja II

Sceny edytuj w 17-Scenariusz.txt. Znaczniki i komenda są w zbuduj_17.cjs. Uruchom `node Gra/Narzedzia/zbuduj_17.cjs` z folderu projektu. Generator czyta kalendarz i epilogi. Wykrywa odwróconą kolejność kart i powrotów. Do odświeżenia porównania używa kopii Archiwum/Przed-redakcja-II. Bez tej kopii pozostawia porównanie bez zmian. Przy dodawaniu scen zaktualizuj też odsyłacze kalendarza.
