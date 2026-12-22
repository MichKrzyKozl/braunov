// Uruchom z katalogu projektu. Źródło scen w 17-Scenariusz.txt.
// # akt, @ karta, ? wariant lub warunek, ! decyzja, ~ powrót skutku.
const fs=require('node:fs'),path=require('node:path')
process.chdir(path.join(__dirname,'..','..'))
const read=f=>fs.readFileSync(f,'utf8'), write=(f,v)=>fs.writeFileSync(f,v)
const actors={ko:'KO|Koalicja Obywatelska',pis:'PiS',korona:'Korona|Korony|Koroną|Koronie',psl:'PSL',sld:'SLD',pl2050:'Polska 2050|Polska Otwarta|Polski 2050|Polskę 2050',lewica:'Nowa Lewica|Nowej Lewicy',razem:'Razem',td:'Trzecia Droga|Trzecią Drogę',nar:'Unia Narodowa|Unii Narodowej',zl:'Zjednoczona Lewica|Zjednoczoną Lewicę|Zjednoczonej Lewicy',konf:'Konfederacja|Konfederacji',wd:'Wolni Demokraci|Wolnych Demokratów',palac:'Blokiem Prezydenckim|Blok Prezydencki',obyw:'Ruch Obywatelski|Ruchu Obywatelskiego',rp:'Rozwój Plus|Rozwoju Plus',postep:'Partia Postępu'}
const names=new Map(Object.entries(actors).flatMap(([k,v])=>v.split('|').map(p=>[p,k])))
const re=new RegExp('(?<![\\p{L}\\d])('+[...names.keys()].join('|')+')(?![\\p{L}\\d])','gu')
const fmt=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replace(re,m=>'<b class="partia '+names.get(m)+'">'+m+'</b>')
const clean=s=>s.replace(/<[^>]*>/g,'').trim()
const book=read('Gra/Scenariusz/17-Scenariusz.txt').trim().split(/\r?\n/)
const acts=[],story=new Map();let act,scene
for(let line of book){
if(!line.trim())continue
const [a,b,c]=line.slice(1).split('|')
switch(line[0]){
case '#':act={id:a,title:b,date:c,scenes:[]};acts.push(act);break
case '@':if(story.has(a))throw Error(a);scene={id:a,title:b,parts:[],act};story.set(a,scene);act.scenes.push(scene);break
case '?':case '!':case '~':if(!b)throw Error(line);scene.parts.push([line[0],a,b]);break
default:scene.parts.push(['p',line])
}}
const decisions=[...story.values()].filter(s=>s.parts.some(p=>p[0]==='!'))
const endings=read('Gra/Scenariusz/01-Scenariusz.md').split('# Epilogi').at(-1).split(/^## /m).slice(1)
if(endings.length!==12)throw Error('Epilogi')
const diffs=[
['K04','Obietnica na piśmie','Wcześniej zapisano temat spotkania. Teraz gracz wybiera słowa, które zobaczy w witrynie. K14 decyduje, czy osoba z drugiego końca telefonu zna warunki umowy. Dwie obietnice razy dwa terminy publikacji.'],
['K16','Po wyłączeniu tablicy','Pierwszy telefon zależy od większości. Przy drugim słychać konsekwencje K04 i K14. Po wyborach zimowych wraca świadek w M03, bez fikcyjnego powtórzenia głosowania.'],
['M02','Braun wyznacza własny termin','Z majowej sali wychodzi organizacja zdolna przeprowadzić społeczne głosowanie. Odbierając Braunowi rząd, nie odbieramy mu tej organizacji. Siedlce wciąż przesądzają o jego relacji z Bosakiem.'],
['L03','Marsz, nad którym tracimy kontrolę','Wynik sporu o nocną zmianę decyduje, czy kobieta przemawia ze sceny, czy tłum odwraca się do nas plecami. Wyłącznie uznany mandat pozwala jej później zwołać wspólne zebranie.'],
['E05','Sukces przeciwnika zostaje sukcesem','Po spłacie bonów przychodzi prawdziwe zamówienie. Jeżeli Braun już nie rządzi, inny premier przecina wstęgę, a robotnicy sami wpuszczają Brauna. Nie naliczamy drugi raz poparcia za tę samą spłatę.'],
['J02','Dwie uchwały, dwie ceny','Dawne SLD oddaje nominacje załogom. Razem godzi się na odpowiedzialność za rząd. Druga strona tej samej kartki wróci przy F15.'],
['P21','Z gminnego studia do całego kraju','Trzy dotychczasowe stanowiska rozstrzygamy podczas głosowania Brauna. Od KO zależy, czy kraj usłyszy Nawrockiego, zobaczy puste karty czy pozna nazwiska. Tylko pierwsza droga może dać Pałacowi drugie poręczenie.'],
['P26','Koperty na galerii','Listopadowe głosowanie dostaje twarze. Każdy senator widzi nazwisko człowieka, który chce go zastąpić. Żaden mandat jeszcze nie wygasł.'],
['F02','Córka senatora','Obrona Senatu oznacza odmówienie głosu części ludzi, których kiedyś sami zaprosiliśmy do polityki. Wysłuchania mogą ocalić Unię Narodową i pozbawić Brauna przewodnictwa.'],
['F10','Pięć minut dla przeciwnika','Braun jest gotowy na oba nasze ruchy. Może zachęcić do głosowania przeciw Senatowi albo zjednoczyć rozbitą prawicę wokół zakazu.'],
['F13','Dwa orędzia','Sprzeczne polecenia pojawiają się dopiero po rzeczywistym sporze o wynik. W pozostałych przebiegach scena nie wystąpi. Pierwsze komisje do ponownego sprawdzenia to te, które wygrywamy.'],
['F17','Powrót do drzwi z grudnia','Wiec przeciwników zamyka konflikt o dostęp do głosu. Nie otwieramy kampanii o programie powyborczym KO.']
]
const style=`*{box-sizing:border-box}body{background:#10151e;color:#efeada;margin:0;font:clamp(19px,1.5vw,23px)/1.52 "Minion Pro",Georgia,serif}main{width:min(94%,820px);margin:0 auto 6em}a{color:#f6cb90;text-underline-offset:.2em}nav,small,summary,.tag{font:600 14px/1.6 system-ui;letter-spacing:.035em}nav{display:flex;flex-wrap:wrap;gap:12px 24px;padding:20px 0;border-bottom:1px solid #49515d}header{padding:3rem 0 1.5rem}small,.tag{color:#e2b880}h1,h2,h3{font-weight:500;line-height:1.04;margin:.3em 0}h1{font-size:clamp(44px,7vw,80px)}h2{font-size:clamp(35px,5vw,57px)}h3{font-size:1.55em}p{margin:.75em 0}section{border-top:2px solid #aa8557;padding:2rem 0 0;margin-top:3rem}article{padding:1.65rem 0;border-bottom:1px solid #394150}article:target,section:target{border-top:3px solid #ffc889}aside,details{margin:.65em 0;padding:.6em 1em;background:#1a222f;border-left:2px solid #798aa3;font-size:.92em}details{color:#c6d1de}summary{cursor:pointer;color:#d4deeb}.choice{border-color:#f8bc73;background:#27231f}.choice strong{color:#ffd39e}aside p{margin:.3em 0}.partia{font-weight:600}.partia.razem{color:#ed91d5}.partia.konf{color:#a7b5ff}.toc{list-style:none;padding:0}.toc li{padding:.37em 0;border-bottom:1px solid #394150}.toc small{display:inline-block;width:3em}.split{display:grid;grid-template-columns:1fr 1fr;gap:20px}.split>div{background:#191f2a;padding:20px;font-size:.91em}.split>div+div{background:#1c2830}.split p{margin:.4em 0}.wide{width:min(94%,1110px)}.dim{color:#b7c3d4;font-size:.88em}article a{overflow-wrap:anywhere}@media(max-width:720px){.split{grid-template-columns:1fr}}@media print{body{background:white;color:black}nav{display:none}section{break-before:page}}`

for(const dir of ['Gra/Scenariusz','Mockupy/Podglad']){
const home=dir==='Gra/Scenariusz', plan=home?'12-Plan-wydarzen.html':'02-Kampania.html', start=home?'../../START.html':'00-START.html',f=dir+'/'+plan,cal=read(f)
const colors=cal.match(/\.partia\.[\w-]+\{[^}]+\}/g).join('')
let map=new Map(),chapter=''
for(let m of cal.matchAll(/<section class="chapter" id="akt([IV]+)"|<details class="event" id="(\w+)"[^>]*data-r="([^"]*)"[^>]*>(.*?)<\/details>/gs)){
if(m[1]){chapter=m[1];continue}
let [, ,id,tor,html]=m
let title=clean(html.split('class="name">')[1].split('</summary>')[0])
let copy=html.split('<div class="copy">')[1].replace(/<p class="party-scenes">.*?<\/p>/g,'').split('</p>')[0].replace(/^<p>/,'')
map.set(id,{id,tor,title,copy,chapter})
}
if(map.size!==106)throw Error(map.size)
let prev=-1
for(let [id,s] of story){
const pos=[...map.keys()].indexOf(id)
if(pos<=prev||map.get(id).chapter!==s.act.id)throw Error(id+' / '+map.get(id)?.chapter+' vs '+s.act.id)
prev=pos
for(let [type,back] of s.parts)if(type==='~'&&[...map.keys()].indexOf(back)<=pos)throw Error(id+'->'+back)
}
const route=r=>({ABD:'bez zimowych wyborów',BD:'po zmianie premiera',CD:'po wcześniejszych wyborach',C:'zimowe wybory',D:'letnie wybory',A:'Braun pozostaje',B:'rząd Kosiniaka'}[r]||'')
const href=id=>'<a href="'+plan+'#'+id+'">'+id+'</a>'
const part=([type,a,b])=>type==='p'?'<p>'+fmt(a)+'</p>':type==='~'?'<details><summary>Skutek i powrót w '+a+'</summary><p>'+fmt(b)+' '+href(a)+'</p></details>':'<aside class="'+(type==='!'?'choice':'branch')+'">'+(type==='!'?'<strong>'+fmt(a)+'</strong>':'<span class="tag">'+fmt(a)+'</span>')+'<p>'+fmt(b)+'</p></aside>'
const page=(title,body,wide=false)=>'<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Braunov · '+title+'</title><style>'+style+colors+'</style></head><body><main class="'+(wide?'wide':'')+'"><nav><a href="'+start+'">Braunov</a><a href="17-Scenariusz.html">Scenariusz II</a><a href="17-Zmiany.html">Porównanie</a><a href="'+plan+'">Kalendarz</a><a href="Przysiega.html">Przysięga</a></nav>'+body+'</main></body></html>'
let body='<header><small>BRAUNOV　 /　 REDAKCJA II　 ·　 2027–2032</small><h1>Niedziela bez partii</h1><p>Wygraliśmy wybory. Do większości brakuje nam trzynastu głosów. Premier właśnie zaproponował, żeby Polacy zagłosowali jeszcze raz.</p><p><a href="Przysiega.html">Rozpocznij od przysięgi →</a></p><p class="dim">Scenariusz do czytania. Historia alternatywna, dialogi fikcyjne. Złote pola pokazują odpowiedzi KO, niebieskoszare pokazują warianty. W jednej rozgrywce pojawiają się tylko pasujące ujęcia. Skróty między scenami zachowują kolejność kalendarza.</p></header><ul class="toc">'+acts.map(a=>'<li><small>'+a.id+'</small><a href="#akt'+a.id+'">'+a.title+'</a></li>').join('')+'<li><small>✦</small><a href="#koniec">Dwanaście epilogów</a></li></ul>'
for(let a of acts){
body+='<section id="akt'+a.id+'"><small>AKT '+a.id+'　 /　 '+a.date+'</small><h2>'+a.title+'</h2>'
let pending=[]
function flush(){
if(!pending.length)return
body+='<details><summary>'+pending.map(t=>t.id).join(' · ')+'　 /　 Skrót wydarzeń</summary>'+pending.map(t=>'<p><b>'+href(t.id)+'　'+t.title+'</b> '+route(t.tor)+'</p><p>'+t.copy+'</p>').join('')+'</details>'
pending=[]
}
for(let t of map.values()){
if(t.chapter!==a.id)continue
let s=story.get(t.id);if(!s){pending.push(t);continue}
flush()
let r=t.id==='L01'?'A, B, C i D · ujęcia alternatywne L01 / L02 / L09':route(t.tor)
body+='<article id="'+t.id+'"><small>'+href(t.id)+(r?'　·　'+r:'')+'</small><h3>'+s.title+'</h3>'+s.parts.map(part).join('')+'</article>'
}
flush();body+='<small><a href="#top">Wróć do spisu</a></small></section>'
}
body+='<section id="koniec"><small>EPILOGI　 /　 F19</small><h2>Ostatni rząd</h2><p><a href="'+plan+'#koniec">Warunki wyboru jednego finału</a></p>'+endings.map((e,j)=>{const [title,...pars]=e.trim().split(/\r?\n/).filter(Boolean);return '<details id="ep'+(j+1)+'"><summary>'+title.replaceAll('|',' · ')+'</summary>'+pars.map(x=>'<p>'+fmt(x)+'</p>').join('')+'</details>'}).join('')+'</section>'
write(dir+'/17-Scenariusz.html',page('Niedziela bez partii',body.replace('<header>','<header id="top">')))
const oldFile='Archiwum/Przed-redakcja-II/'+(home?'Handoff/':'Podglad/')+plan
const old=fs.existsSync(oldFile)?read(oldFile):null
if(old){
let compare='<header><small>BRAUNOV　 /　 WERSJE I I II</small><h1>Co się zmieniło?</h1><p>'+story.size+' sceny w sześciu aktach. Pozostałe '+(106-story.size)+' karty są dostępne w skrócie. Nadal 38 kart decyzji KO, cztery przebiegi i dwanaście zakończeń.</p><p>Największa zmiana zaczyna się 3 maja. Braun może stracić gabinet, zachowując organizację zdolną urządzić własne głosowanie. W 2030 roku wprowadza zwycięzców na galerię, zanim ktokolwiek zmienił konstytucję.</p><p class="dim">Po lewej pełny dawny opis z kalendarza, po prawej fragment nowej wersji. Pod każdą parą znajduje się skutek dla kampanii. Źródłem lewej kolumny jest kopia sprzed redakcji II.</p></header>'
for(let [id,title,note] of diffs){
let s=story.get(id),copy=old.split('<details class="event" id="'+id+'"')[1].split('<div class="copy">')[1].replace(/<p class="party-scenes">.*?<\/p>/g,'').split('</p>')[0].replace(/^<p>/,'')
let chosen={K04:[0,3,4],K16:[3,4,7],M02:[0,1,2],L03:[0,2,3,4],E05:[0,2],J02:[0,1,4,6],P21:[1,4,5],P26:[0,1,2],F02:[0,1,2],F10:[0,2,3],F13:[0,1,2,3],F17:[0,1]}[id]
compare+='<article id="'+id+'"><small>'+id+'</small><h3>'+title+'</h3><div class="split"><div><small>I　 /　 KALENDARZ</small><p>'+copy+'</p></div><div><small>II　 /　 SCENARIUSZ</small>'+chosen.map(k=>part(s.parts[k])).join('')+'</div></div><p>'+fmt(note)+'</p><a href="17-Scenariusz.html#'+id+'">Cała scena →</a></article>'
}
write(dir+'/17-Zmiany.html',page('Porównanie',compare,true))
}
console.log(dir,story.size,acts.length,decisions.length)
}
