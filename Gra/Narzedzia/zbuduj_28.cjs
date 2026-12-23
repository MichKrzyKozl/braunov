const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(__dirname,'../Scenariusz');
const read=f=>fs.readFileSync(path.resolve(dir,f),'utf8').replaceAll('\r','');
const base=require('./zbuduj_27.cjs');
function edit(s,a,b){
 if(!s.includes(a))throw Error('Brak w źródle: '+a);
 return s.replace(a,()=>b);
}
function section(s,start,end,part){
 const a=s.indexOf(start),b=s.indexOf(end,a+start.length);
 if(a<0||b<0)throw Error('Brak sekcji '+start);
 return s.slice(0,a)+part+'\n'+s.slice(b);
}
const game=edit(edit(base,'start:4,limit:6','start:4,limit:Infinity'),'s.club[u]=to;',`
    ((s.roads??={})[u]??=[]).push([calendar[s.i].day,to]);
    s.club[u]=to;` )+'\n'+read('28-Kampania.js');
module.exports=game;
if(require.main===module){
 const demos=require('./proby_26.cjs')(game,3000);
 const {summary:t}=demos;
 console.log(t.scenes,t.choices,t.minimum,t.maximum,t.average,t.ends.length,t.missing,t.missed,Object.keys(demos.goals).slice(-9));
 if(t.missed.length||t.missing.length||t.ends.length!==12)throw Error('Niepełny zestaw przebiegów');
 const viii=read('27-Rok-VIII.html'),idx=viii.indexOf(base);
 if(idx<0)throw Error('Przebuduj VIII');
 let top=viii.slice(0,idx).replaceAll('VIII','IX').replace('<a href="26-Rok-VII.html#gra">Redakcja VII','<a href="27-Rok-VIII.html#gra">Redakcja VIII')
 .replace('Rozpoczynamy z 4 punktami na 6. Co cztery stanowiska partii dostajemy 1 punkt ze składek.','Na początku budżet wynosi 4. Po każdych czterech stanowiskach partii wzrasta o 1.')
 .replace('<p class="notes"><b>Fikcja kampanii.</b>', '<h4>Projekt Brauna w świecie gry</h4><p>Prezydent zwołuje Kongres Narodu na jeden dzień. Braun chce zatrzymać jego delegatów i utworzyć z nich stałą Izbę Wspólnot. Organizacje wybierają delegatów, ale o tym, która organizacja reprezentuje cały zawód, rozstrzyga minister Rudzki.</p><p>W przyszłej konstytucji premiera Izba zastąpiłaby Senat. Do tego czasu jej siła opiera się na obietnicy ministrów. Gdy prezydium Izby odrzuci projekt rządu, premier zdejmie go z porządku obrad. Można w ten sposób wstrzymać zamówienia jeszcze przed skierowaniem ustawy do Sejmu. Projekty poselskie pozostają poza tym układem.</p><p class="notes"><b>Fikcja kampanii.</b>')
 .replace('Kongres Narodu i Izba Wspólnot to projekty polityczne w świecie gry. Rząd może uzależnić własne decyzje od ich opinii. Sama umowa koalicyjna nie daje im uprawnień Senatu.', 'W scenariuszu Senat pozostaje drugą izbą parlamentu. Kongres i Izba Wspólnot nie mają jego uprawnień.')
 .replace('</style>',read('../Narzedzia/widok_28.css')+'\n</style>');
 top=top.replace(/\.national\{[^}]*\}/g,'').replace(/\.plan \.pis\{[^}]*\}/g,'');
 let ui=viii.slice(viii.indexOf('const opening=',idx+base.length)).replace(/\bVIII\b/g,'IX');
 ui=section(ui,'function ink(','const paint=',read('../Narzedzia/kolory_28.js'));
 ui=section(ui,'function aside(s)','function voteHtml(v)',read('../Narzedzia/panele_28.js'));
 ui=section(ui,'function wallet(','function paidChoice(',`function wallet(s){
 const left=untilIncome(s),due=left===1?'po następnym stanowisku':'za '+left+' stanowiska';
 const history=s.records.slice().reverse().map(r=>line(r.day+' · '+r.reason,(r.amount>0?'+':'')+r.amount)).join('');
 return '<details class="money"><summary>Budżet partii: '+s.cash+'</summary><div class="tiny">'+
 (s.end||calendar[s.i].id==='final'?'Koniec rozliczeń':'Składki +1 · '+due)+history+line('Na początku',finances.start)+'</div></details>';
}`);
 ui=section(ui,'function illustration(s)','function nextCaption(s)',read('../Narzedzia/widok_28.js'));
 ui=section(ui,'function voteHtml(v)','function forecastHtml(v)','');
 ui=section(ui,'function changes(){','function render(){',`function changes(){
 return bookPage('Otoczenie premiera',para('Kto może zatrzymać zamówienia rządu? Dlaczego prezydent wysłał drugi formularz? Odpowiedzi przyniosą pierwsze cztery dni po przysiędze.')+
 '<p>'+link('prolog1','Rozpocznij od przysięgi →')+'　'+demoLink('izba','Izba Wspólnot')+'</p>'+
 '<h2>Trzy rządy</h2>'+para('Po prawej widać otoczenie premiera. Po lewej możesz przełączać się między partią i relacjami a sondażami i składem Sejmu.')+
 '<p>'+demoLink('lipiecA','Braun')+'　'+demoLink('lipiecB','Bosak')+'　'+demoLink('lipiecC','Wolski i Nawrocki')+'</p>'+
 '<h2>Po głosowaniu</h2>'+para('Losy partii pokazują, dokąd przeszli posłowie każdego z ośmiu klubów. W budżecie można gromadzić składki bez górnej granicy.')+
 '<p>'+link('losy','Zobacz losy partii w przykładowym finale →')+'</p>'+compare27());
}`);
 ui=section(ui,' const info=(mismatch',' let tail=s.votes',` const info=mismatch;`);
 ui=section(ui,"if(ev.type==='decision')tail+=","   decisionRows",`if(ev.type==='decision')tail+='<div class="block">'+(legal(s).length===1?caps('Jedyne możliwe stanowisko'):'')+`);
 ui=section(ui,"function nextCaption(s)","function whyBlocked",`function nextCaption(s){return calendar[s.i].next||({przerwa:'Kogo dopuścimy do pytań? →',liczenie:'Kto ma szansę na 231 głosów? →'})[calendar[s.i].id]}`);
 for(const [a,b] of [
 [" syncMusic();\n document.querySelectorAll('nav a')"," highlightNames(screenEl);highlightNames(document.getElementById('guide'));\n syncMusic();\n document.querySelectorAll('nav a')"],
 ["Projekt Brauna. Delegaci organizacji mają kontrolować rządowe propozycje przed Sejmem.","Braun chce zastąpić nią Senat. Na razie rząd sam wycofuje projekty, które odrzucą delegaci. Więcej w zakładce Ustrój RP."],
 ["hash==='bosak'?play", "hash==='losy'?play(demos.byEnd.C1):hash==='otoczenie'?play(''):hash==='bosak'?play"],
 ["if(!same)window.scrollTo(0,0);","if(!same)window.scrollTo(0,0);\n if(hash==='losy')screenEl.querySelector?.('.paths28')?.scrollIntoView();\n if(hash==='otoczenie')screenEl.querySelector?.('.cabinet')?.scrollIntoView();"],
 ["const reParty=",read('../Narzedzia/odmiany_28.js')+'\nconst reParty='],
 ["'+cost+' pkt","−'+cost+' z budżetu"],["'+(cost-s.cash)+' pkt w budżecie partii.","'+(cost-s.cash)+' w budżecie partii."],
 ["price(s,o)+' pkt'","price(s,o)+' z budżetu'"],
 ["Na początku mamy 4 z 6 punktów. Po każdym czwartym stanowisku otrzymujemy 1 punkt ze składek.","Początkowy budżet wynosi 4. Co cztery stanowiska otrzymujemy 1 ze składek. Saldo można rozwinąć, żeby zobaczyć historię."],
 ["closest('button[aria-controls]')","closest('button.choice[aria-controls]')"],
 ["s.votes.map(voteHtml)","s.votes.map(v=>voteHtml(v,s))"],
 ["+details('Głosy posłów i warunki',forecastHtml(s.final))+", "+details('Głosy posłów i warunki',forecastHtml(s.final))+paths28(s)+"],
 ["'+escape(name)+'</span>'","'+paint(name)+'</span>'"],
 ["'+escape(resolve(o.label,s))+'<i>'+escape(why)","'+paint(resolve(o.label,s))+'<i>'+paint(why)"],
 ["'+o.label+'</b><small>'+desc","'+paint(o.label)+'</b><small>'+paint(desc)"],
 ["'+escape(why)+","'+paint(why)+"],
 ["+escape(text))","+paint(text))"],
 ["+escape(t||'Wynik głosowania')","+paint(t||'Wynik głosowania')"],
 ["'+title+'</h1>'+photo","'+paint(title)+'</h1>'+photo"],
 ["+photoCredits()+","+photoCredits()+extraCredits()+"],

 ["const tag=ev.type==='decision'&&s.f.ro?'Ruch Obywatelski':ev.tag;","const tag=paint(ev.type==='decision'&&s.f.ro?'Ruch Obywatelski':ev.tag);"],

 ])ui=edit(ui,a,b);
 fs.writeFileSync(path.join(dir,'28-Rok-IX.html'),top+game+'\nconst demos='+JSON.stringify(demos)+';\n'+ui);
}
