// Budowa samodzielnego wydania. Uruchom node Gra/Narzedzia/alfa.cjs
const fs=require('node:fs'), path=require('node:path');
const src=path.resolve(__dirname,'../Scenariusz'), out=path.resolve(__dirname,'../Alfa');
let html=fs.readFileSync(path.join(src,'21-Rok.html'),'utf8').replace(/\r\n/g,'\n');
function replace(a,b){
 const next=html.replace(a,()=>b);
 if(next===html)throw Error('Zmienił się szablon V przy '+a);
 html=next;
}
replace(/<title>.*<\/title>/,'<title>Trzynaście głosów · Alfa 0.1</title>');
replace(/<nav .*?<button id="musicToggle"/,'<nav aria-label="Menu"><a href="#start">Trzynaście głosów</a><a href="#pomoc">Jak grać</a><button id="musicToggle"');
replace(/<footer>.*<\/footer>/,'<footer>Historia alternatywna　·　Alfa 0.1　·　<a href="#zrodla">Źródła</a></footer>');
replace(/function front\(\)[\s\S]*?(?=function oath)/,fs.readFileSync(path.join(__dirname,'menu-alfa.js'),'utf8')+'\n');
replace(/const rules=\[[\s\S]*?(?=function sources)/,'');
replace("link('gra','Nowa próba')","link('start','Menu główne')");
replace("link('finaly','Pozostałe zakończenia')+",'');
replace("+'　 /　 '+s.end",""); 
replace("Adres strony zawiera dotychczasowe wybory. Dodaj go do zakładek, żeby tu wrócić.","Zachowaj tę stronę w zakładkach, jeśli chcesz wrócić do tej decyzji.");
replace(/ const book=\/\^[\s\S]*?(?= screenEl.focus)/,String.raw` const pro=hash.match(/^prolog([1-6])$/);
 const sameMeeting=hash.includes('~')&&document.querySelector('.council')&&screenEl.dataset.meeting===hash.split('~')[0];
 screenEl.dataset.meeting=hash.includes('~')?hash.split('~')[0]:'';
 const save=decodeSave(hash);
 cue=pro?(hash==='prolog6'?'marsz':2):6;
 if(save){
  const stored=remember(hash);
  screenEl.innerHTML=(pro?oath(+pro[1]):play(hash.slice(4)))+
   (stored?'':'<p role="status">Zapis w przeglądarce jest niedostępny. Zachowaj stronę w zakładkach.</p>');
 }else if(hash==='pomoc')screenEl.innerHTML=help();
 else if(hash==='zrodla')screenEl.innerHTML=sources();
 else if(hash==='nowa')screenEl.innerHTML=confirmNew();
 else if(hash==='start')screenEl.innerHTML=front();
 else screenEl.innerHTML=panel('<h1>Nie można otworzyć tego zapisu</h1>'+link('start','Wróć do menu'),'scene wide');
 syncMusic();
`);
replace(/ const indexLink=document\.querySelector[\s\S]*?(?=\n\}\nwindow.addEventListener)/,'');
replace("if(!cue && renderedHash==='start')cue=6;","if(!cue && renderedHash==='start')cue=6;\n if(!enabled)voices.forEach(a=>{cancelAnimationFrame(a.frame);a.pause()});");
replace("if(playing)fade(playing,0);","if(playing && enabled)fade(playing,0);");
replace('</style>', '.intro h2{margin-top:1.2em}.intro p{max-width:62ch}.lead .tiny{text-align:center}nav button{white-space:nowrap} @media(max-width:520px){nav{gap:.65em;font-size:.78em}.front .lead{padding:1em}.actions a{flex-basis:100%}} </style>');
replace(/<noscript>.*<\/noscript>/,'<noscript>Włącz JavaScript, aby rozpocząć grę.</noscript>');
replace(/^const chapter=.*$/m,'');
replace(/const seq=\[[\s\S]*?(?=const saveKey=)/,'');
const game=require(path.join(src,'21-Rok.js'));
const assets=['21-Rok.js',...new Set(html.match(/fotografie\/[\w-]+\.jpg/g)),...Object.values(game.advisors).map(a=>'fotografie/'+a.photo+'.jpg'),...[2,3,4,6,9].map(n=>'muzyka/op28-'+n+'.ogg')];
const engine=fs.readFileSync(path.join(src,assets.shift()),'utf8').replace(/^\/\/.*$|^if\(typeof module.*$/gm,'');
replace(/<script src="21-Rok.js"><\/script>\s*<script>/,'<script>\n'+engine+'\n');
assets.push('muzyka/marsz.ogg','muzyka/polonez.ogg','muzyka/fortepian.mp3','muzyka/ase.ogg','muzyka/chor.ogg','muzyka/warszawa.ogg','muzyka/brygada.ogg');
const media=Object.fromEntries(assets.map(name=>[name,'data:'+(name.endsWith('.jpg')?'image/jpeg':name.endsWith('.mp3')?'audio/mpeg':'audio/ogg')+';base64,'+fs.readFileSync(path.join(src,name)).toString('base64')]));
replace("new Audio(file)","new Audio(media[file])");
replace('let renderedHash=',"const media="+JSON.stringify(media)+";\nlet renderedHash=");
html=html.replaceAll('<img src=', '<img data-photo=').replaceAll('class="cover" src=', 'class="cover" data-photo=');
replace(' syncMusic();\n screenEl.focus',' for(const img of screenEl.querySelectorAll("[data-photo]"))img.src=media[img.dataset.photo];\n syncMusic();\n screenEl.focus');
replace('url(fotografie/sejm-chamber.jpg)','url('+media['fotografie/sejm-chamber.jpg']+')');
new Function(html.split('<script>')[1].split('</script>')[0]);
fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(path.join(out,'index.html'),html);
console.log('Alfa 0.1 · index.html');
