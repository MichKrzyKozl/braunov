government('kolejarze','05.01','Jeden podpis',f=>[
  'Grzegorz Braun przyjął w kancelarii premiera przedstawicieli trzech kolejarskich związków. Porozumieli się w sprawie zaległych wynagrodzeń. Kiedy przyszło do podpisów, premier odesłał ich do Gdańska.',
  'W opinii rządu człowiek, który w maju ma decydować o zamówieniach dla całej kolei, musi już teraz umieć zawrzeć w jej imieniu ugodę. Rudzki zarejestruje tego, kto wygra wybory wśród załóg. Dopiero jego podpis uruchomi pierwszą wypłatę.',
  f.miasta?'Nasze miasta miały wybrać swoich delegatów dopiero w kwietniu. Po spotkaniu z premierem kolejarze proszą, żeby przyspieszyły wybory i przysłały do Gdańska obserwatorów.':'Wstrzymaliśmy się z wydaniem pełnomocnictw miastom. Kolejarze obawiają się teraz, że bojkot wyborów przez którykolwiek związek posłuży za powód do odroczenia wypłat.'
 ]);
decision('kolej','08.01','O siedem minut',railData.sections.flatMap(x=>x.more?[...x.text,'?'+x.more]:x.text),
 [opt('protest',railData.options[0].text,'R+ p- k+',always,(f,s)=>s.note.push('Zarząd wstrzymał ugodę. Załoga nadal czeka na pieniądze.')),
 opt('rata',railData.options[1].text,'PS+ k- p+',always,(f,s)=>s.note.push('Kolejarze dostali pierwszą ratę. Wybory rozstrzygną jedynie o miejscu na Kongresie.'))]);
decision('podwykonawcy','10.01','Kogo obejmie ugoda?','Wraz z kolejarzami pracują ludzie zatrudnieni przez firmy zewnętrzne. Nie należą do kolejowego związku. Razem prowadzi ich sprawy i może przysłać przedstawicieli na komisję.',
 [opt('prosR','Poprośmy Razem o włączenie podwykonawców do sporu.','R+'),opt('samaKolej','Ograniczmy skargę do wyborów na kolei. Nie odroczymy posiedzenia.','R- k-')],f=>f.protest&&good(f,'R'));
decision('wysluchanie','12.01','Warunek załóg','Razem żąda gwarancji, że podwykonawcy będą mogli wskazać winnych wykluczenia nawet po zawarciu ugody. Śledztwo objęłoby również okres naszych rządów.',
 [opt('zalogi','Zagwarantujmy osobne wysłuchanie podwykonawców bez względu na wynik ugody.','p- R+ l+'),opt('bezZal','Odmówmy gwarancji. Przy komisji pozostaną tylko związkowcy.','p++ R--')],f=>f.prosR);
decision('bezZalogi','13.01','Bez pośrednictwa Razem',f=>f.rata?'Wypłacono pierwszą ratę tylko etatowym kolejarzom. Pracownicy prywatnych firm proszą nas o pomoc. Razem nie poprze układu, który ich pominął.':'Komisja zajmie się wyłącznie koleją. Pominięci podwykonawcy proszą o interwencję u inspektora pracy.',
 [opt('inspekcja','Złóżmy zawiadomienie o zaległościach. Związek będzie musiał udostępnić własne rozliczenia.','R+ PS- p-'),opt('etat','Zachowajmy zakres rokowań. Związek udostępni nam dokumenty o głosowaniu nocnej zmiany.','PS+ p+')],f=>!f.zalogi);
decision('gdansk','14.01','Porozumienie Gdańskie','Po sporze na kolei dziewięcioro naszych posłów z Wybrzeża proponuje wspólną zasadę z Razem i trzynastką z PiS. Przed zamknięciem zakładu pracownicy dostaną czternaście dni na własny plan. Sygnatariusze pozostają w swoich klubach.',
 [opt('gdansk','Podpiszmy porozumienie. Zatrzymamy także własne decyzje, jeżeli załoga tego zażąda.','p- l+ R+ PS+'),opt('bezPaktu','Zostawmy zarządowi zgodę na każde odroczenie z osobna.','p+ l-')]);
government('rejestr','16.01','Kto może wybrać delegata?',[
 'Rudzki dopuszcza po jednej organizacji z każdego zawodu. Wśród pielęgniarek wybrał związek pracowników szpitali. Pominął izbę zawodową, która zrzesza także pielęgniarki pracujące w przychodniach.',
 'Dwie organizacje rolnicze i katolicki klub prowadzący szkoły również dostały odmowy. Parafie udostępniły sale wszystkim kandydatom. Teraz kuria prosi nas o ustalenie, czy nauczyciele tych szkół w ogóle mogą głosować.'
]);
decision('skargi','18.01','Wykaz odmów',f=>f.biura?'Wolontariusze Polski 2050 mają dostęp do odrzuconych wniosków z powiatów. Część skarżących boi się utraty pracy.':'Po zamknięciu biur nasza kancelaria ma jedynie skargi, które wpłynęły do Senatu. Polska 2050 zaczyna rozmawiać z ludowcami o korzystaniu z ich lokali.',
 [offer('prosPL','Poprośmy Polskę 2050 o zebranie odmów z całego kraju.','',requireAll([f=>f.biura,'W grudniu wybraliśmy kancelarię zamiast wspólnych biur.'],[f=>good(f,'PL'),'Polska 2050 odmówiła udostępnienia sieci biur. Potrzebne są dobre relacje.'])),opt('jawne','Oprzyjmy sprawę wyłącznie na podpisanych skargach. Autorzy wystąpią publicznie.','l- PL-'),opt('sady','Wnieśmy indywidualne odwołania przez naszych prawników. Akta zostaną w sądach.','NL+ l-',f=>f.kancelaria)]);
decision('ochrona','20.01','Zastrzeżone nazwiska','Polska 2050 wyda nam akta pod warunkiem, że nazwiska pozostaną tajne. Bez nazwisk komisja nie wezwie świadków z urzędu.',
 [opt('akta','Podpiszmy zobowiązanie. Pokażemy mechanizm wykluczenia bez danych świadków.','PL+ l+'),opt('jawne','Zrezygnujmy z akt. Wezwiemy tylko tych, którzy zgodzili się zeznawać.','PL- l-')],f=>f.prosPL);
 decision('zastepca','22.01','Pytanie bez odpowiedzi',f=>[
  f.rotacja?'Polska 2050 poświęciła swój pierwszy dyżur sprawie kolejarzy. Trzykrotnie pytała Rudzkiego, czy może odwołać delegata wybranego przez załogę.':'Przez całe nasze wystąpienie Rudzki tłumaczył, ile wagonów dostaną zakłady. Nie odpowiedział na pytanie o prawo do odwołania wybranego delegata.',
  'W odpowiedzi pisemnej minister dopuszcza zastępstwo „w razie przeszkody”. Na antenie wyjaśnił, że przeszkodą może być również odmowa podpisania porozumienia z rządem. W urzędowym zapisie tej odpowiedzi zabrakło.'
 ],[
  offer('prosNagranie','Poprośmy Polskę 2050 o kopię audycji. Będziemy potrzebowali zgody jej rozmówców.','PL+',requireAll([f=>f.rotacja,'Zachowaliśmy czterdzieści minut. Polska 2050 nie prowadziła audycji.'],[f=>good(f,'PL'),'Polska 2050 udostępni kopię tylko przy dobrych relacjach.'])),
  opt('stenogram','Zlećmy porównanie dostępnych nagrań z protokołami. Prawnicy naszego klubu podpiszą ustalenia.','l-'),
  opt('urzad','Powołajmy się na odpowiedź pisemną. Będziemy mogli ją zaskarżyć, choć brakuje w niej słów ministra.','l+')
 ]);
 decision('wlasciciel','23.01','Warunek redakcji','Wolontariusze zachowali audycję wraz z nazwiskami kolejarzy. Polska 2050 chce, żeby w razie sporu o opublikowanie materiału ostatnie słowo należało do pracowników. Dotyczy to także materiałów obciążających poprzedni rząd.',[
  opt('depozyt','Przekażmy załodze prawo do ogłoszenia nagrania, również wbrew naszemu klubowi.','PL+ p-'),
  opt('urzad','Odmówmy przekazania kontroli. Zostanie nam pismo Rudzkiego.','PL-- p+')
 ],f=>f.prosNagranie);
decision('parafie','24.01','Wybory w szkołach','Nauczyciele szkół wyznaniowych mogą dołączyć do wspólnych wyborów, jeśli zrzekną się odrębnej reprezentacji. Kuria chce zachować osobny głos w sprawach programu.',
 [opt('parafie','Poprzyjmy osobne zebrania w parafiach. Szkoły same wybiorą swoich przedstawicieli.','k- p+'),opt('razemSzkoly','Stańmy po stronie wspólnego głosowania wszystkich nauczycieli.','k++ p- NL+')]);
meeting('29.01');
