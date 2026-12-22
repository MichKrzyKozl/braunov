# Braunov

Alternatywna historia Polski z perspektywy Koalicji Obywatelskiej. Kampania jest w trakcie pisania. Na komputerze otwórz [START.html](START.html).

| Folder | Zawartość |
| --- | --- |
| [Gra](Gra/) | Miejsce na kod kampanii. W [Scenariusz](Gra/Scenariusz/00-START.md) są teksty, reguły i plan. [Narzedzia](Gra/Narzedzia/) zawierają generatory i style. |
| [Mockupy](Mockupy/) | [Podgląd](Mockupy/Podglad/00-START.html), demo, projekty interfejsu i zrzuty. |
| Inspiracje | Lokalne materiały odniesienia i screeny. |
| Archiwum | Poprzednie wersje i rozmowy. Zachowujemy je bez zmian. |

## Praca nad scenariuszem

[Przekazanie kolejnemu modelowi](Gra/Scenariusz/00-Przekazanie.md) · [Partie i rozłamy](Gra/Scenariusz/20-Partie.html)

[Dwa porządki · redakcja V](Gra/Scenariusz/21-Rok.html) · [Całość z wariantami](Gra/Scenariusz/21-Rok.html#tekst) · [Zmiany względem IV](Gra/Scenariusz/21-Rok.html#zmiany)

Tekst tur i reguły V są w `Gra/Scenariusz/21-Rok.js`. Przysięgę i widok czytelnika zawiera sąsiedni plik HTML. Do próby służy `node Gra/Narzedzia/sprawdz_21.cjs`.

### Poprzednie wersje

[Do trzynastego grudnia · IV](Gra/Scenariusz/19-Rok.html) · [Trzynastu · III](Gra/Scenariusz/18-Trzynastu.html) · [Redakcja II](Gra/Scenariusz/17-Scenariusz.html) · [Kalendarz II](Gra/Scenariusz/12-Plan-wydarzen.html) · [Postęp](Gra/Scenariusz/03-Postep.md) · [Warsztat](Gra/Scenariusz/04-Warsztat.md)

Zarys IV edytuj w `Gra/Scenariusz/19-Rok.html`. Próbę czerwcowej sukcesji i finału uruchamia `node Gra/Narzedzia/sprawdz_19.cjs`. Otwarcie jest też w `01-Scenariusz.md`. Poprzednia redakcja jest w `Gra/Scenariusz/17-Scenariusz.txt`. Polecenie `node Gra/Narzedzia/zbuduj_17.cjs` odświeża scenariusz w obu wydaniach. Pozostałe strony podglądu aktualizuje się osobno.

Git obejmuje stronę startową, źródła i podgląd. Lokalne demo i wersje UI z osadzonym nagraniem, robocze zrzuty, inspiracje, archiwa oraz paczki ZIP pozostają poza repozytorium.
