// Próba VI korzysta z szablonu V. Nie zmieniaj pliku wynikowego ręcznie.
const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(__dirname,'../Scenariusz');
const read=name=>fs.readFileSync(path.join(dir,name),'utf8').replace(/\r\n/g,'\n');
const trial=JSON.parse(read('25-Kolej.json'));
const notes=read('25-Plan.fragment.html');
let html=read('21-Rok.html');
function change(source,replacement){
 const result=html.replace(source,()=>replacement);
 if(result===html)throw Error('Zmieniony szablon V przy '+source);
 html=result;
}
change('<title>Trzynaście głosów • Braunov V</title>','<title>Trzynaście głosów • Próba VI</title>');
change('Braunov　·　V</a>','Braunov　·　VI</a>');
change('<a href="#prolog1">Przysięga</a>','<button type="button" id="openGuide" aria-haspopup="dialog" aria-controls="guide" title="Jak działa państwo i KO?">Przewodnik</button><a href="#prolog1">Przysięga</a>');
change("event.target.closest('#musicToggle')","event.target.closest('#musicToggle,#openGuide,#guide')");
change('</nav>','</nav>\n'+read('25-Przewodnik.fragment.html'));
change("window.addEventListener('hashchange',render);",read('../Narzedzia/przewodnik_25.js')+"\nwindow.addEventListener('hashchange',render);");
change('Redakcja V　 /　 13 XII','Próba VI　 /　 13 XII');
change('Redakcja V　 /　 Tekst z wariantami','Próba VI　 /　 Tekst z wariantami');
change('Porównaj z IV','Szkielet VI');
change('<a href="19-Rok.html">Redakcja IV</a>','<a href="#kolej">O siedem minut</a>　<a href="21-Rok.html#gra">Redakcja V</a>');
change('</style>',String.raw`
#openGuide,#guide button{border:0;background:none;color:var(--gold);padding:0}
#openGuide:hover,#guide button:hover{color:white}
html:has(#guide[open]){overflow:hidden}
#guide{width:min(94vw,40em);max-height:88vh;max-height:88dvh;padding:0;overflow:hidden;background:var(--navy);color:var(--paper);border:1px solid var(--rule);box-shadow:0 12px 64px #0009;font-size:.95em}
#guide[open]{display:flex;flex-direction:column}
#guide::backdrop{background:#040910c9}
#guide header,.guide-topics{display:flex;align-items:center;justify-content:space-between;gap:.6em;padding:.65em 1.35em}
#guide header{border-bottom:1px solid var(--rule)}
#guide header h2{margin:0;font-size:1.28em}
#guide .dismiss{font-size:.92em;padding:.35em 0}
.guide-topics{background:#081528;justify-content:space-around;border-bottom:1px solid var(--line);padding-block:0;gap:.15em}
#guide .guide-topics button{flex:1;align-self:stretch;border-bottom:2px solid transparent;padding:.67em .1em;line-height:1.2}
#guide .guide-topics button[aria-pressed=true]{color:white;border-color:var(--gold)}
.guide-body{padding:1em 1.45em 1.4em;min-height:0;overflow:auto;overscroll-behavior:contain}
.guide-body:focus-visible{outline:1px solid var(--gold);outline-offset:-2px}
#guide h3{margin:0 0 .65em;font-size:1.32em;font-weight:500}
#guide h4{margin:1em 0 .38em;color:var(--gold);font-variant:small-caps;font-size:1.08em}
#guide ul{padding-left:1.1em;margin:.55em 0}
#guide li+li{margin-top:.4em}
#guide p{margin-block:.55em}
#guide .guide-ko{color:var(--ko)}
#guide .notes{color:var(--paper);font-size:.97em}
#guide table b{color:var(--gold)}
#guide details{margin:.65em 0}
@media(max-width:600px){#guide header,.guide-body{padding:.75em 1em}.guide-topics{padding-inline:.4em;font-size:.9em}#guide table{font-size:.79em}}
button.choice{width:100%;text-align:left}
.passage{margin-top:.64em;scroll-margin-top:1em;outline:none}
.plan dt{color:var(--gold);margin-top:.85em}
.plan dd{margin:0}
.plan table{margin-top:1em;line-height:1.35}
.plan .sub{color:var(--dim);font-size:.92em}
.plan .ko{color:var(--ko)}.plan .psl{color:#6ad87c}.plan .pl{color:#f4d367}
.plan .nl{color:#ff91a9}.plan .r{color:#ffa5df}.plan .nn{color:#33c9e6}.plan .pdr{color:#c3ccd4}
.plan .pis{background:#1a2973;color:white;padding:0 .2em}
@media(max-width:680px){.plan table,.plan tbody,.plan tr,.plan td{display:block}.plan thead{display:none}.plan td{padding:.2em 0;border:none}.plan td:first-child{font-weight:bold;color:var(--gold)}.plan tr{margin:1em 0}}
</style>`);
change('<main id="screen"', '<template id="planVI"><article class="book wide plan">'+notes+'</article></template>\n<main id="screen"');
change(/function changes\(\)[\s\S]*?(?=function sources)/,"function changes(){return document.getElementById('planVI').innerHTML}\n");
change("const hash=location.hash.slice(1)||'start';","const hash=location.hash==='#kolej'?'gra/00-':location.hash.slice(1)||'gra';");
// Włączenie próby tylko w tej kopii przeglądarkowej. Liczba i pozycje decyzji są zachowane.
change("const seq=[...Object.values(scenes)]", "const railwayTrial="+JSON.stringify(trial).replaceAll('<','\\u003c')+";\n"+read('../Narzedzia/sekcje_25.js')+"\nconst seq=[...Object.values(scenes)]");
change("const mid=panel(caps('Tura '", "const prompt=state+eventImpact(s)+test+'<div class=\"block\">'+caps(s.step?'Praca partii':'Stanowisko KO')+options+'</div>';\n const mid=panel(caps('Tura '");
change("+'</h1>'+state+eventImpact(s)+test+'<div class=\"block\">'+caps(s.step?'Praca partii':'Stanowisko KO')+options+'</div>'+","+'</h1>'+(sc.sections&&!s.step?passages(sc,notes,options,eventImpact(s)):prompt)+");
new Function(html.split('<script>')[1].split('</script>')[0]);
fs.writeFileSync(path.join(dir,'25-Szkielet-VI.html'),html);
