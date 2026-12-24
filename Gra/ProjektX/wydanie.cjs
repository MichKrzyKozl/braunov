const fs=require('node:fs'),path=require('node:path');
const project=require('./buduj.cjs'),diagrams=require('./drzewa.cjs');
const {game}=project.assemble();
const {calendar,achievements,endings,readGame,resolve}=Function(game+';return {calendar,achievements,endings,readGame,resolve}')();
const dir=path.dirname(project.output);
const css=`
:root{color-scheme:dark;--text:#f6efe3;--dim:#bfcce0;--gold:#e4c087;--rule:#927f61;--line:#acbbcf38}
*{box-sizing:border-box}body{margin:0;background:#0a1426;color:var(--text);font:clamp(17px,1.35vw,20px)/1.44 'Minion Pro',Georgia,serif}
main{width:min(97%,57em);margin:1em auto 4em;padding:1.55em 2.25em;background:#101e38;border:1px solid var(--rule)}
nav,h1,h2,h3{font-variant:small-caps;font-weight:500;line-height:1.15;letter-spacing:.035em}
nav{display:flex;justify-content:space-between;align-items:center;gap:.8em;flex-wrap:wrap;border-bottom:1px solid var(--rule);padding-bottom:.8em}
h1{font-size:clamp(33px,4vw,47px);margin:.55em 0 .4em}
h2{font-size:1.4em;margin:1.15em 0 .65em;color:var(--gold)}h3{font-size:1.1em;margin:1.1em 0 .34em}
section{margin:1.4em 0;border-top:1px solid var(--rule)}p{margin:.65em 0}
a{color:var(--gold);text-underline-offset:.18em}a:hover{color:white}small{color:var(--dim);display:block}
aside{border-left:2px solid var(--gold);padding:.5em 1em;margin:1.2em 0;background:#172844}
table{width:100%;border-collapse:collapse;font-size:.95em;font-variant-numeric:tabular-nums}td,th{padding:.52em .45em;border-bottom:1px solid var(--line);text-align:right}
th,td:first-child{color:var(--gold);font-weight:400}td:first-child,th:first-child{text-align:left}
.grid,.moves{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1em;margin:1em 0}
.moves{font-size:.9em}.moves>div{border-top:1px solid var(--line);padding-top:.6em}.moves p{margin:.2em 0;color:var(--dim)}
.node{text-align:center;background:color-mix(in srgb,var(--party) 11%,#0a1426);border:1px solid var(--party);padding:.47em .42em;max-width:18em;margin:auto;line-height:1.22}
.node+.node{margin-top:.55em}.node small{font-size:.88em;margin-top:.25em}
.stem,.question:after,.branch:before{display:block;width:1px;background:#a5afc0;height:1.2em;margin:auto;content:''}
.question{text-align:center;position:relative}.question span{display:inline-grid;place-items:center;min-height:4.7em;position:relative;padding:.9em 2.8em;font-size:.94em;color:#ffe1b3;isolation:isolate}
.question span:before,.question span:after{content:'';position:absolute;inset:0;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);background:var(--gold);z-index:-1}
.question span:after{inset:1.5px 3px;background:#3c3128}
.branches{display:flex;align-items:flex-start;justify-content:center;margin:0 auto 1.3em}
.branch{flex:1 1 0;position:relative;padding:0 .36em}.branch:after{content:'';position:absolute;height:1px;background:#a5afc0;left:0;right:0;top:0}
.branch:first-child:after{left:50%}.branch:last-child:after{right:50%}
.reason{text-align:center;font-size:.86em;line-height:1.18;color:var(--dim)}
.reason:after{display:block;content:'▾';color:var(--gold);font-size:1.1em;margin:.22em 0}
@media(max-width:820px){.grid{grid-template-columns:1fr}main{padding:1em}.branches{font-size:.94em}}
@media(max-width:620px){main{margin:.25em auto}.moves{grid-template-columns:1fr}.branches{display:grid;border-left:1px solid var(--rule);gap:.8em;padding-left:.55em}.branch{display:grid;grid-template-columns:2fr 3fr;gap:.3em;align-items:center}.branch:before,.branch:after{display:none}.branch .node{width:100%;grid-column:2}.reason:after{content:'→';display:inline;margin-left:.4em}.reason{text-align:left}.question span{font-size:.85em}table{font-size:.8em}td,th{padding:.4em .15em;overflow-wrap:anywhere}.table{overflow:auto}}
@media print{section,.node,.branches,table{break-inside:avoid}nav{display:none}body,main{background:#101e38;print-color-adjust:exact}main{width:100%;padding:0}}
`;
function page(file,title,body){
 const html='<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+title+' · Trzynaście głosów</title><style>'+css+'</style></head><body><main><nav><strong>Braunov　·　X</strong><a href="30-Rok-X.html#start">Rozegraj</a><a href="31-Drogi-X.html">Drogi partii</a><a href="32-Raport-X.html">Porównanie z IX</a></nav><h1>'+title+'</h1>'+body+'</main></body></html>';
 fs.writeFileSync(path.join(dir,file),html);
}
function report({runs,pairs,edges,awards}){
 require('./plansze.cjs')();
 page('31-Warunki-X.html','Warunki przemian partii','<p>Październik 2027 – grudzień 2028. Prostokąty oznaczają kluby i porozumienia, romby oznaczają moment rozstrzygnięcia. Część zmian następuje bez naszego głosowania. Liczby przy partiach oznaczają posłów.</p><aside>Strzałki pod drzewkami pokazują rzeczywiste przejścia między klubami w próbach gry. Wspólna lista nie zmienia składu Sejmu.</aside>'+diagrams(edges));
 const [t]=runs,fmt=(n,d=0)=>n.toLocaleString('pl-PL',{minimumFractionDigits:d,maximumFractionDigits:d});
 const table=(head,rows)=>'<div class="table"><table><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 const preview=(path,label)=>'<a href="30-Rok-X.html#pokaz/'+path+'">'+label+'</a>';
 const couple=(key,what,left,right)=>[what,preview(pairs[key][0],left),preview(pairs[key][1],right)];
 const titles=['Mieszana','Bez narad','Liberałowie','Progresywiści','Konserwatyści','Samorządowcy','Bez wydatków'];
 const answers=calendar.reduce((n,e)=>n+(e.options||[]).length,0);
 const totalEnds=Object.values(endings).flat().length;
 const count=type=>calendar.filter(e=>e.type===type).length;
 const sums=runs.slice(0,7).reduce((a,r)=>a+r.n,0);
 page('32-Raport-X.html','Co zmienia redakcja X','<p>Jedna decyzja o ważności wyborów w Siedlcach może zmienić premiera. W czerwcu doświadczamy skutków własnego precedensu. Dopiero w grudniu możemy postawić na czele rządu kandydatkę KO.</p>'+
 table(['Zakres','IX','X'],[['Etapy wszystkich dróg',158,calendar.length],['W tym miejsca na decyzję',106,count('decision')],['Komunikaty i wyniki',39,count('news')],['Narady',12,count('meeting')],['Odpowiedzi fabularne',238,answers],['Decyzje z wyborem w jednej grze, średnio','65,7',fmt(t.choices/t.n,1)],['Zakończenia',12,totalEnds],['Osiągnięcia',12,awards]])+
 '<small>IX według poprzedniej próby 3000 gier. X według próby mieszanej 20 000 gier. Nie wliczamy prologu, narad, przejść między akapitami ani sytuacji z jedną dostępną odpowiedzią do liczby decyzji z wyborem. W X zakres wyniósł '+t.min+'–'+t.max+'.</small>'+
 '<h2>Cztery próby jednej decyzji</h2><p>Każdy wynik otwiera stan gry po danej decyzji. Obie kolumny w wierszu mają te same pozostałe odpowiedzi do pokazanego momentu. Podgląd nie przyznaje osiągnięć.</p>'+
 table(['Zmieniona decyzja','Pierwszy wynik','Drugi wynik'],[
 couple('siedlce','3 II · wybory w cechu','27 delegatów, Bosak','18 delegatów, Braun'),
 couple('izba','22 IV · sposób liczenia','6 z potrzebnych 8','8 z potrzebnych 8'),
 couple('minister','17 V · gwarancja dla załogi','230 · Rudzki zostaje','231 · odwołany'),
 couple('final','29 X · deklaracja trzynastu','218 · porażka','231 · zwycięstwo')])+
 '<h2>Jak zmienia się rok</h2><p>W styczniu rząd wykorzystuje spisy pracowników do wyboru organizacji. Sytuacja na kolei wraca przy ogólnopolskich zaliczkach, a pomoc parafii prowadzi do sporu o mandaty na Jasnej Górze. Marcowe warunki konkursu decydują o sierpniowym sporze o Europę.</p>'+
 '<p>W czerwcu widać kolejne podpisy pod dwoma wnioskami. Później jedna skarga z Radomia pokazuje odmienną politykę trzech rządów. Braun chce kontrolować reprezentację zakładów, Bosak dobór rozmówców, a Wolski zawiera ugody w imieniu Pałacu. Sejmiki mogą się zbuntować. Prawo do wystąpienia wraca na marszu 11 listopada.</p>'+
 '<p>Każda frakcja ma teraz trzeci, warunkowy spór po złamaniu konkretnego porozumienia. Odchodzą także doradca i poręczenie. Po rozłamie wciąż można negocjować z dawnym partnerem. Na zjeździe można pozostawić Tuska, wybrać Trzaskowskiego lub zmienić całą partię w federację.</p>'+
 '<h2>Badanie balansu</h2><p>W '+fmt(t.n)+' grach mieszanych po czerwcu premierem został Bosak w '+fmt(t.B)+' przypadkach i Wolski w '+fmt(t.C)+'. Braun utrzymał urząd w '+fmt(t.A)+' przypadkach. Sto dni dało więcej głosów w '+fmt(t.more)+' próbach, pełna kadencja w '+fmt(t.less)+', remis padł w '+fmt(t.equal)+'. W badaniu IX skrócenie mandatu nigdy nie odbierało głosów.</p>'+
 table(['Większość w grudniu','Próby'],[['Tylko sto dni',fmt(t.onlyShort)],['Tylko pełna kadencja',fmt(t.onlyLong)],['Oba terminy',fmt(t.both)],['Żaden termin',fmt(t.neither)]])+
 '<p>Łącznie '+fmt(sums)+' symulacji w siedmiu grupach. Program testowy wybiera dozwolone odpowiedzi powtarzalną sekwencją. Strategie frakcyjne chronią wskazaną grupę, wybierają jej poręczenie i unikają jej odejścia. Remisy rozstrzyga ta sama metoda co w próbie mieszanej. Pozostałe warunki, w tym reakcje innych partii, wylicza gra.</p>'+
 table(['Próba','Gry','Wygrane','Rozłamy¹','Wydatki²'],runs.slice(0,7).map((r,i)=>[titles[i],fmt(r.n),r.wins,fmt(r.split),fmt(r.spent/r.n,1)]))+
 '<small>¹ Gry z przynajmniej jednym odejściem z KO.　² Średnia wydanych punktów. Odznaki uzyskane w różnych przebiegach obejmują wszystkie '+achievements.length+' warunki.</small>'+
 '<h3>Stała odpowiedź i brak narad</h3>'+table(['Strategia','IX','X · 100 dni','X · kadencja'],runs.slice(7).map((r,i)=>[['Pierwsza','Ostatnia','Pierwsza darmowa'][i],[277,125,268][i],r.short,r.long]))+
 '<small>IX podaje wynik faktycznie wybranej odpowiedzi. W X porównujemy oba możliwe terminy po tych samych wcześniejszych decyzjach.</small>'+
 '<h2>Ocena i otwarte sprawy</h2><aside>Największe ryzyko to surowość rozłamów. W próbie mieszanej w '+fmt(100*t.split/t.n,1)+'% gier odeszła przynajmniej jedna frakcja. Algorytm często odrzuca gotową ugodę. Wynik nie mierzy trudności dla ludzi.</aside>'+
 '<p>Po porównaniu progów zwykłe ultimatum wymaga czterech punktów niezadowolenia. Złamana obietnica może przyspieszyć rozłam. Przy wpływie jednej składki co pięć stanowisk częściej brakowało środków, więc pozostały cztery punkty na start i jedna składka co cztery stanowiska.</p>'+
 '<p>Najpierw warto dać grę osobie, która nie zna reguł. Po Siedlcach powinna umieć wyjaśnić interes Bosaka, po rozłamie podać liczbę utraconych głosów, a przed finałem wskazać partnera wymagającego innego terminu. Takiego testu z graczem jeszcze nie przeprowadzono. Część scen pozostaje krótka. Nadal otwarty jest balans strategii faworyzującej liberałów.</p>'+
 '<p>Generator odtwarza przykłady wszystkich etapów, opcji i finałów. Zbiór prób nie obejmuje każdej możliwej kombinacji. Zapisy X przechowują wersję, scenę i klucz odpowiedzi. Starsze numeryczne odnośniki do IX prowadzą do <a href="28-Rok-IX.html#start">osobnej wersji gry</a>.</p>');
}
module.exports=report;
if(require.main===module){
 project.build();
 report(require('./testy/balans.cjs').audit());
}
