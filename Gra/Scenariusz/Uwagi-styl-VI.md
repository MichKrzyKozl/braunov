# Uwagi stylistyczne Pawła (test 22 XII 2026)

**Uzupełnienie po teście alfy 23 XII.** W [sekcji „Styl po teście alfy”](24-Wnioski-po-alfie.md) zebrano powtarzające się uwagi i przykłady redakcji. Stosować je też do osobnych wydarzeń rządowych. Podać, co gabinet zdecydował, kogo to dotyczy i jaki skutek gracze widzą w kraju. Oddzielać zapowiedź od wejścia decyzji w życie.

Źródło: ocena próbnego mockupu `Mockupy/Podglad/Dwa-podpisy.html` oraz drzewka `Mockupy/Podglad/Drzewko-PL2050-PSL.html`.

## Co poprawić w stylu pisania

1. **Bez zbędnego dramatyzmu i inscenizacji rekwizytami.**
   - Źle: „W sekretariacie komisji położono rano czerwony druk odwołania od decyzji naszego klubu. Pod wnioskiem widnieje podpis Grzegorza Brauna.”
   - Lepiej: „Otrzymaliśmy wniosek podpisany przez Grzegorza Brauna.”
   - Źle: „Przez dwadzieścia minut sekretarka sprawdzała w regulaminie, czy jedna partia może zaskarżyć własnego szefa rządu bez skreślania go z listy.”
   - Lepiej: wprost napisać, co to oznacza — że jest to konflikt wewnątrz klubu.
   - Źle: „Dziś obaj przynieśli własne egzemplarze tamtego orzeczenia.”

2. **Bez niedopowiedzeń zmuszających gracza do domyślania się.**
   - Źle: „Nawet bez naszej zgody mogą zaświadczyć, kto faktycznie blokuje odwołania na szczeblu powiatowym.”
   - Gracz czytający całą kampanię nie powinien zgadywać, o kogo i o jaką blokadę chodzi. Zawsze podać wprost: kto podejmuje decyzję, co blokuje, dlaczego i jaki jest skutek.

3. **Bez języka meta w prozie (uwaga po teście `Amnestia-proba.html`).**
   - Źle: „Brak kompromisu oznacza utratę doradczyni Barbary Nowackiej i przejście tej grupy do Nowej Lewicy albo Zjednoczonej Lewicy.” — brzmi jak opis mechaniki/tooltipu i niepotrzebnie podaje alternatywę „albo/albo”, gdy skład klubów jest już znany.
   - Lepiej: w prozie opisywać wyłącznie sytuację w świecie gry (kto odejdzie, do którego konkretnego istniejącego klubu, co mówi dana postać jako polityk, bez nazywania jej w tekście „doradcą frakcji”). Pojęcia techniczne typu „utrata doradcy”, flagi i zestawienia efektów należą wyłącznie do ramek UI ze skutkami decyzji, nie do akapitów narracji.

4. **Dobry wzorzec z pierwszej próby.**
   - Drugi akapit z `Dwa-podpisy.html` oceniony dobrze: konkretny, rzeczowy, bez ozdobników, od razu wyjaśnia regułę i interesy obu stron.

## Zasady robocze do kolejnych prób

- W długim wydarzeniu podziel materiał według sensu. Najpierw decyzja władzy, potem przyczyna interwencji KO i reakcja innych partii. Pytanie na przycisku (np. „Jak zareagowali posłowie PiS?”) odsłania dalszy tekst w tym samym miejscu. W prozie wciąż unikaj pytań retorycznych. [Przykład w szkielecie VI](25-Szkielet-VI.html#kolej).

- Każde zdanie ma wnosić fakt polityczny, stanowisko strony albo konkretny koszt decyzji.
- Ograniczać scenki rodzajowe, kolory druków, zegary, gesty i opisy czasu reakcji urzędników.
- W akapitach warunkowych wprost wskazywać związek z wcześniejszą decyzją (kto, w którym miesiącu, co to zmienia dziś).
- Zachować perspektywę zbiorowego „my” w KO, brak pytań retorycznych i równą powagę racji każdej strony.

## Status drzewek Polska 2050 i PSL

- `Mockupy/Podglad/Drzewko-PL2050-PSL.html` zaakceptowane roboczo jako mapa stanu V.
- Do osobnej oceny fabularnej: sprawczość Polski 2050 przy braku wsparcia KO, spójność wyjątku `duet && weto` przed `!zyje`, brak wewnętrznego podziału PSL oraz jawność skutku flagi `ujawniamy` przed grudniowym głosowaniem.
