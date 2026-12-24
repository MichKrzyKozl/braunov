const bookPage=(title,body)=>'<article class="book wide plan">'+caps('Trzynaście głosów　 /　 X')+'<h1>'+title+'</h1>'+body+'</article>';
const demoLink=(key,t)=>demos.paths[key]!=null?link('pokaz/'+demos.paths[key],t):'';
function manuscript(){
 let month='';
 return bookPage('Kalendarz wydarzeń',para('Szkielet całego roku. Otwórz wydarzenie z przykładowym przebiegiem. Poszczególne drogi wzajemnie się wykluczają.')+
 calendar.map(ev=>{
  const m=ev.day.slice(-2)+year(ev.day);
  let head=m!==month?'<h2>'+date(readGame(demos.paths[ev.id]).s)+'</h2>':'';month=m;
  const s=readGame(demos.paths[ev.id]).s;
  const t=resolve(ev.title,s);
  const variants=demos.variants[ev.id]||{};
  return head+details(ev.day+'　·　'+paint(t||'Wynik głosowania'),paragraphs(s).map(p=>p.startsWith('?')?'<h3>'+paint(p.slice(1))+'</h3>':para(p)).join('')+
   (ev.options||[]).map(o=>'<p>• '+paint(resolve(o.label,variants[o.key]!=null?readGame(variants[o.key]).s:s))+(price(s,o)?' · '+price(s,o)+' z budżetu':'')+(variants[o.key]!=null?'　'+link('pokaz/'+variants[o.key],'Przykład →'):'')+'</p>').join('')+
   '<p>'+demoLink(ev.id,'Otwórz w grze →')+'</p>');
 }).join('')+'<h2>Zakończenia</h2>'+Object.keys(demos.byEnd).sort().map(k=>'<p>'+link('pokaz/'+demos.byEnd[k],k+'　'+endings[k[0]][+k[1]-1])+'</p>').join(''));
}
function rulesPage(){
 return bookPage('Warunki i drogi partii',para('Uwaga na szczegóły fabuły. Kliknięcie nazwy otworzy przykładowy przebieg.')+
 '<p><a href="31-Drogi-X.html">Drzewka ugrupowań i warunki →</a></p><h2>Mandat na sto dni czy pełna kadencja</h2>'+para('Trzecia Droga może uzgodnić wspólny termin. Polska Pracująca chce ochrony zamówień, a związkowcy katoliccy dopuszczają tylko sto dni. Wieczorem 12 grudnia porównujemy podpisy obu grup. Spadek poparcia dla klubu Brauna poniżej 6,5% po wrześniowej decyzji banku otwiera rozmowy z czternastoma posłami. Sondaż sam w sobie nie przenosi żadnego mandatu.')+'<h2>Budżet partii</h2>'+para('Początkowy budżet wynosi 4. Co cztery stanowiska otrzymujemy 1 ze składek. Saldo można rozwinąć, żeby zobaczyć historię. Liczy się również wymuszona odpowiedź. Przeczytanie komunikatu, odsłonięcie akapitu i narada nie przyspieszą wpływu. Koszt odejmujemy przed wpłatą. Wydatki państwa i gmin rozliczane są osobno.')+
 '<h2>Współpraca</h2>'+para('Relacje mają sześć poziomów od wrogich do dobrych. Prośby do partnerów korzystają z tych samych ocen co lewa kolumna. Potrzebny jest także konkretny wspólny interes. Po ujawnieniu świadków Polska 2050 odmówi pomocy nawet przy późniejszej poprawie relacji.')+
 '<h2>Władza</h2>'+para('4 czerwca do 218 głosów dochodzi dwunastu posłów PiS. Ostatni potrzebuje poufnej rozmowy, pośrednika z Siedlec albo pełnego raportu załogi i gwarancji dla załóg. 27 czerwca obaj pretendenci potrzebują 190 głosów prawicy bez partii Brauna, 20 ludowców i 21 innych posłów. Dziewięciu Morawieckiego po rozłamie wymaga gwarancji zamówień.')+
 para('Bosak potrzebuje materiałów Senatu oraz odwołania ministra lub kontroli mandatów. Wpływ na delegatów daje mu zwycięstwo w cechu, głosowanie delegatami albo przejęcie marcowego wysłuchania. Wolski wymaga ugód Pałacu i jego anteny. PSL może podpisać tylko jeden projekt. Przy dwóch ofertach rozstrzyga forma gwarancji i nasze stanowisko.')+
 '<h2>Godzina opozycji</h2>'+para('Po ustępstwie z marca delegaci mogą wrócić do nas z podpisami. Sierpniowa odmowa sprostowania może odebrać wszystkie trzynaście głosów. Umowa z października otwiera dodatkową drogę, pod warunkiem wzajemności i pozostania związkowców w PiS.')+'<h2>Wewnątrz KO</h2>'+para('Ultimatum pojawia się przy niezadowoleniu co najmniej na poziomie „niezadowoleni” albo po złamaniu obietnicy w danej sprawie. Ugoda dotyczy tylko tego konfliktu. Po rozłamie posłowie i część poparcia przechodzą do nowego klubu.')+
 Object.keys(frakcje).map(k=>'<p>'+frakcje[k]+'　'+demoLink('spor'+k+1,'Pierwszy spór')+'　'+demoLink('spor'+k+2,'Drugi spór')+'　'+demoLink('spor'+k+3,'Złamana umowa')+'</p>').join('')+
 para('Samodzielność regionów wymaga dwóch z trzech decyzji. Liczą się pełnomocnictwa miast, rola koła w sprawie burmistrza i czerwcowe nominacje regionalne. Po odejściu samorządowców odpadają przywództwo Trzaskowskiego i Ruch Obywatelski.')+
 '<h2>Wybrane przebiegi</h2>'+Object.entries({otwarta:'Polska Otwarta',td:'Trzecia Droga',pp:'Polska Pracująca',rozpad39:'Rozpad lewicy z 39 mandatami',rozpad54:'Rozpad lewicy z 54 mandatami',trzask:'Trzaskowski na czele KO',ro:'Ruch Obywatelski',pozna:'Jesienny rozpad Konfederacji',braunGora:'Braun odzyskuje Unię','C-RN':'Narodowcy w PdR','C-PS':'PiS w PdR'}).map(([k,t])=>demos.goals[k]?'<p>'+link('pokaz/'+previousPath(demos.goals[k]),t+' · stan przed finałem')+'</p>':'').join(''));
}
