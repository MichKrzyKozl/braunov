// Kompilacja osobnej strony. Starsze wydania pozostają bez zmian.
const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(__dirname,'../Scenariusz');
const read=name=>fs.readFileSync(path.join(dir,name),'utf8').replaceAll('\r','');
const v=read('21-Rok.js'),vi=read('25-Szkielet-VI.html');
function part(str,a,b){
 const start=str.indexOf(a),end=str.indexOf(b,start+1);
 if(start<0||end<0)throw Error('Zmieniono wzorzec '+a+' → '+b);
 return str.slice(start,end);
}
const old=(a,b)=>part(v,a,b),base=(a,b)=>part(vi,a,b);
const game=[old('const parties=','const scenes='),old('function fresh()','function shift('),old('function vote(','function at('),
 old('const advisors=','function duties('),
 'const railData='+read('25-Kolej.json')+';',
 read('26-Silnik.js'),read('26-Kampania.js')].join('\n');
module.exports=game;
if(require.main===module){
 const shell=vi.slice(0,vi.indexOf('<template id="planVI">'))+base('<main id="screen"','<script src="21-Rok.js">');
 const ui=[
 base('const opening=','const railwayTrial=').replace('const reParty=',"Object.assign(palette,{SLD:'NL',KKP:'KKP','Trzecia Droga':'PL','Trzeciej Drogi':'PL','Nową Nadzieją':'NN','Nowej Nadziei':'NN','Nową Lewicą':'NL','Partii Postępu':'PaP','Polski Otwartej':'POt','Unię Narodową':'UN','Zjednoczoną Lewicę':'ZL','Rozwoju Plus':'RP','Ruch Narodowy':'RN'});\nconst reParty="),
 base("screenEl.addEventListener('click'",'const seq='),
 base('function front()', 'const date=s=>').replace('Próba VI','Redakcja VII').replace('Czytaj wszystkie warianty','Przejrzyj kalendarz wydarzeń').replace('24 tury　·　47 decyzji i 23 narady','Rok kampanii　·　Trzy możliwe rządy').replace("link('gra/00~','Pierwsza narada')+link('zmiany','Szkielet VI')","link('zmiany','Zmiany w VII')").replace("'UN','KKP'","'UN','N','KKP'"),
 base('function impact(', 'function eventImpact('),
 base('function choice(','function closing(')
 .replace("'<h2>Nastroje frakcji</h2>'","wallet(s)+'<h2>Nastroje frakcji</h2>'")
 .replace('const pm=s.route', "const pm=f.win?'Małgorzata Kidawa-Błońska ('+ink(mine)+')':s.route")
 .replace("f.stol?'Opozycja przy stole Pałacu'", "f.win?'Większość parlamentarna':f.stol&&!f.ujawniamy?'Opozycja przy stole Pałacu'")
 .replace('Donald Tusk\'+(f.ro?', "'+(f.trzask?'Rafał Trzaskowski':'Donald Tusk')+(f.ro?"),
 base('function historyLinks(','function council('),
 base('function sources()', 'const preludes=').replace(/<p><a href="https:\/\/www.ipn.gov.pl.*?<h2>Doradcy/,'<h2>Doradcy').replace('Jan Wolski i wydarzenia','Adam Rudzki, Jan Wolski i wydarzenia'),
 base('let cue=','function syncMusic()').replace('#musicToggle,#openGuide,#guide','#musicToggle,#openGuide,#guide,button[aria-controls]'),
 read('../Narzedzia/widok_26.js'),
 vi.slice(vi.indexOf('// Okno żyje poza #screen.'))
 ].join('\n');
 const result=shell.replace('Próba VI','Redakcja VII').replace('Braunov　·　VI','Braunov　·　VII').replace(' Plik 21-Rok.js powinien być obok tego dokumentu.','').replace('<a href="#kolej">O siedem minut</a>','<a href="25-Szkielet-VI.html#gra">Próba VI</a>')
 .replace('<h4>Cztery frakcje w grze</h4>','<h4>Budżet partii w grze</h4><p>Rozpoczynamy z 4 punktami na 6. Co cztery stanowiska partii dostajemy 1 punkt ze składek. Płacimy za pracę w terenie, obsługę prawną i wystąpienia doradców. Komunikaty i narady nie przyspieszają wpłaty. W lewej kolumnie znajdziesz historię wydatków.</p><h4>Cztery frakcje w grze</h4>')
 .replace('</style>',`abbr[title]{text-decoration:underline dotted var(--gold);text-underline-offset:.14em;cursor:help}
.scene .choice:hover span[style]{text-shadow:0 0 2px #101e3a}.guide-body{overflow-wrap:anywhere}
.scene .choice .fee{display:block;color:var(--gold);font-size:.83em;font-style:italic;margin-top:.25em}
.scene a.choice:hover .fee{color:#544220}
.scene .choice.unavailable,.scene .choice.unavailable:hover{cursor:not-allowed;background:#0002;border-color:var(--line);color:var(--dim)}
.scene .unavailable i{color:#ffb6a0;margin-top:.25em}
.scene .choice.unavailable .fee{color:inherit}
.unavailable span[style]{filter:grayscale(.8)}
</style>`);
 const demos=require('./proby_26.cjs')(game,2000);
 if(demos.summary.missing.length||demos.summary.missed.length||demos.summary.ends.length!==12)throw Error('Niekompletny kalendarz '+JSON.stringify(demos.summary));
 fs.writeFileSync(path.join(dir,'26-Rok-VII.html'),result+"<script>\n'use strict';\n"+game+'\nconst demos='+JSON.stringify(demos)+';\n'+ui,'utf8');
}
