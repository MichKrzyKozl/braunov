// VIII dziedziczy reguły i układ VII. Budowa nie zapisuje nic w poprzednich wydaniach.
const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(__dirname,'../Scenariusz');
const read=f=>fs.readFileSync(path.resolve(dir,f),'utf8').replaceAll('\r','');
function edit(str,from,to){
 if(!str.includes(from))throw Error('Zmienił się szablon: '+from);
 return str.replace(from,()=>to);
}
const previous=require('./zbuduj_26.cjs');
const changes=[
 ["(f.cech||f.zjazd))}","(f.cech||f.zjazd||f.tylkoRzad))}"],
 ["const air=!!(f.samodzielna","const air=!!(f.wspolneRadio||f.wydanieSpecjalne||f.samodzielna"],
 ["f.obrona=!!(f.sprzeciw","f.obrona=!!(f.pierwszyCzwartek||f.wydanieSpecjalne||f.sprzeciw"],
 ["return [intro,fate,...","return [intro,fate,f.czwartek,..."]
];
const game=changes.reduce((s,[from,to])=>edit(s,from,to),previous)+'\n'+read('27-Kampania.js');
module.exports=game;
if(require.main===module){
 const vii=read('26-Rok-VII.html');
 if(!vii.includes(previous))throw Error('Najpierw przebuduj VII.');
 const demos=require('./proby_26.cjs')(game,3000);
 if(demos.summary.missing.length||demos.summary.missed.length||demos.summary.ends.length!==12)throw Error(JSON.stringify(demos.summary));
 const from=vii.indexOf(previous),after=vii.indexOf('const opening=',from+previous.length);
 const old=vii.slice(after);
 let ui=old.slice(0,old.indexOf('function changes(){'))+read('../Narzedzia/widok_27.js')+'\n'+old.slice(old.indexOf('function render(){'));
 ui=ui.replace(/\bVII\b/g,'VIII');
 for(const [a,b] of [
  ["body=info+sections(paragraphs(s),tail);","body=info+illustration(s)+sections(paragraphs(s),tail);"],
  ["opts.map((o,i)=>paidChoice(s,o,path+i.toString(36),paint(resolve(o.label,s)))).join('')","decisionRows(s,path,opts)"],
  ["else tail+=choice(path+'0',","else tail+=choice(path+'0',nextCaption(s)||"],
  ["<h2>Zdjęcia</h2>'+","<h2>Zdjęcia</h2>'+photoCredits()+"],
  ["poufnej rozmowy lub pośrednika z Siedlec","poufnej rozmowy, pośrednika z Siedlec albo pełnego raportu załogi"],
  ["Bosak potrzebuje materiałów Senatu, legitymacji cechów lub delegatów oraz odwołania ministra lub kontroli mandatów.","Bosak potrzebuje materiałów Senatu oraz odwołania ministra lub kontroli mandatów. Wpływ na delegatów daje mu zwycięstwo w cechu, głosowanie delegatami albo przejęcie marcowego wysłuchania."],
  ["'<h2>Wewnątrz KO</h2>'","'<h2>Godzina opozycji</h2>'+para('Po ustępstwie z marca delegaci mogą wrócić do nas z podpisami. Sierpniowa odmowa sprostowania może odebrać wszystkie trzynaście głosów. Umowa z października otwiera dodatkową drogę, pod warunkiem wzajemności i pozostania związkowców w PiS.')+'<h2>Wewnątrz KO</h2>'"],
  ["'latoB','veto'","'latoB','lipiecB','veto'"],
  ["hash==='kolej'?play","hash==='bosak'?play(demos.goals.przesluchanieBosaka):hash==='umowa'?play(pair27.start):hash==='kolej'?play"]
 ])ui=edit(ui,a,b);
 const top=vii.slice(0,from).replaceAll('VII','VIII').replace('</style>',read('../Narzedzia/widok_27.css')+'\n</style>')
 .replace('<a href="25-Szkielet-VI.html#gra">Próba VI</a>','<a href="26-Rok-VII.html#gra">Redakcja VII</a>');
 fs.writeFileSync(path.resolve(dir,'27-Rok-VIII.html'),top+game+'\nconst demos='+JSON.stringify(demos)+';\n'+ui);
 console.log('VIII',demos.summary.scenes,'wydarzeń i etapów,',demos.summary.choices,'odpowiedzi.');
}
