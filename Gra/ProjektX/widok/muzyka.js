let cue=0,playing=null,enabled=true,activated=false;
const toggle=document.getElementById('musicToggle');
try{enabled=localStorage.getItem('braunov-music')!=='off'}catch{}
window.addEventListener('click',event=>{
 if(event.target.closest('#musicToggle,#openGuide,#guide,button[aria-controls]'))return;
 activated=true;
 if(enabled&&!playing)syncMusic();
},true);
function fade(a,target){
 cancelAnimationFrame(a.frame);
 const start=performance.now(),from=a.volume;
 function step(now){
  const t=Math.min(1,Math.max(0,(now-start)/1100));
  a.volume=from+(target-from)*t;
  if(t<1)a.frame=requestAnimationFrame(step);
  else if(!target)a.pause();
 }
 a.frame=requestAnimationFrame(step);
}
const voices=new Map();

const glossary={
 'wotum zaufania':'Sejm potwierdza, że popiera powołany rząd.',
 'pełnomocnictwa':'Prawo do działania lub składania podpisów w cudzym imieniu.',
 'wotum nieufności':'Głosowanie nad odwołaniem ministra albo zastąpieniem rządu innym.',
 'Rada Ministrów':'Premier i ministrowie. Rząd prowadzi politykę państwa.',
 'Kongres Narodu':'W świecie gry jednodniowy zjazd zwołany przez prezydenta 3 maja.',
 'Izba Wspólnot':'Braun chce zastąpić nią Senat. Na razie rząd sam wycofuje projekty, które odrzucą delegaci. Więcej w zakładce Ustrój RP.',
 'Cech':'Lokalne zrzeszenie rzemieślników.',
 'ratyfikacji':'Ostateczne zatwierdzenie wynegocjowanej umowy.',
 'rejestr':'Wykaz organizacji dopuszczonych przez ministra do wyboru delegatów.',
 'amnestia':'Zbiorowe zwolnienie z odpowiedzialności. W tej historii obejmuje urzędników rejestru.',
 'kolegium':'W projekcie Bosaka przedstawiciele klubów rozstrzygają o dostępie do debaty.'
};
const termPattern=new RegExp('(?<![\\p{L}])('+Object.keys(glossary).join('|')+')(?![\\p{L}])','giu');
function prose(t){
 return '<p>'+paint(t).replace(termPattern,m=>'<abbr tabindex="0" title="'+glossary[Object.keys(glossary).find(k=>k.toLowerCase()===m.toLowerCase())]+'">'+m+'</abbr>')+'</p>';
}
// W X odtwarzacz i wykaz źródeł korzystają wyłącznie z tej listy.
const soundtrack={
 piechota:{file:'szara-piechota.mp3',name:'Szara Piechota',source:'Wersja instrumentalna · Zespół Szkół w Chojnicach',url:'https://zs-chojnice.pl/download/szara-piechota-instrumental/'},
 backroom:{file:'Backroom_Deal.ogg',name:'Backroom Deal',source:'The New Order Official Soundtrack · materiały Dynamic Social Democracy',loop:true},
 nation:{file:'Nation_building.mp3',name:'Nation Building',source:'The New Order Official Soundtrack · materiały Dynamic Social Democracy',loop:true},
 warszawa:{file:'warszawa.ogg',name:'Warszawianka 1905',source:'Jan Stern',url:'https://commons.wikimedia.org/wiki/File:Jan_Stern_-_Warszawianka_1905.ogg'},
 brygada:{file:'brygada.ogg',name:'My, Pierwsza Brygada',source:'Eugeniusz Mossakowski i chór Wacława Lachmana',url:'https://commons.wikimedia.org/wiki/File:Eugeniusz_Mossakowski,_Chór_Waclawa_Lechmana_-_My_Pierwsza_Brygada.ogg'}
};
function musicCredits(){
 return '<h2>Muzyka</h2>'+Object.values(soundtrack).map(t=>'<p>'+(t.url?'<a href="'+t.url+'">'+t.name+'</a>':'<b>'+t.name+'</b>')+' · '+t.source+'</p>').join('');
}
let renderedHash='';
function syncMusic(){
 toggle.textContent=enabled&&activated?'Wycisz muzykę':'Włącz muzykę';
 toggle.setAttribute('aria-pressed',String(enabled&&activated));
 const n=enabled&&activated&&soundtrack[cue]?cue:0;
 if((playing?.track||0)===n)return;
 if(playing)fade(playing,0);
 playing=null;
 if(!n)return;
 const t=soundtrack[n];
 if(!voices.has(n)){
  const a=new Audio('muzyka/'+t.file);
  a.track=n;
  a.loop=!!t.loop;
  voices.set(n,a);
 }
 const a=playing=voices.get(n);
 if(a.paused){a.volume=0;a.currentTime=0}
 a.play().catch(err=>{
  if(playing!==a||err.name==='AbortError')return;
  playing=null;enabled=false;
  syncMusic();
  if(err.name!=='NotAllowedError')toggle.textContent='Błąd muzyki · ponów';
 });
 fade(a,t.loop?.48:.32);
}
toggle.onclick=()=>{
 enabled=!activated||!enabled;
 activated=true;
 try{localStorage.setItem('braunov-music',enabled?'on':'off')}catch{}
 syncMusic();
};
// Dłuższe bloki muzyczne. Narady dziedziczą temat bieżącego rozdziału.
const themes=[
 ['miasta','nation'],['kolej','backroom'],['mor','nation'],
 ['dowod','backroom'],['kongres','nation'],['gwarancja','backroom'],
 ['latoA','nation'],['centrum','backroom'],['raty','nation'],['kopie','backroom'],
 ['prawica','nation'],['archiwa','backroom'],['prezydentMiasta','nation'],['termin','backroom']
];
const themesByScene={};
let currentTheme='backroom';
for(const ev of calendar){
 currentTheme=themes.find(([id])=>id===ev.id)?.[1]??currentTheme;
 themesByScene[ev.id]=currentTheme;
}
function score(s){
 const id=calendar[s.i].id;
 if(s.end)return s.f.win?'nation':s.f.C?'brygada':s.f.B?'piechota':'backroom';
 if(id.endsWith('Wynik')||id==='razem'&&s.f.rozpadZL)return 'backroom';
 if(id==='przemysl')return s.f.postoj?'backroom':'nation';
 if(id==='rozrachunek')return s.f.odbicie?'nation':'backroom';
 if(id==='noc'||id==='ostatniaNoc'||id==='jasna')return 'backroom';
 if(id==='marsz')return 'warszawa';
 if(s.f.B&&['radomB','podpisB','zjazdB','audycjaB','ostatniaB'].includes(id))return 'piechota';
 if(s.f.C&&['radomC','podpisC','sieciC','ostatniaC'].includes(id))return 'brygada';
 if(id==='minister')return s.f.minister?'nation':'backroom';
 if(id==='sukcesja')return {A:'backroom',B:'piechota',C:'brygada'}[s.route];
 if(s.f.B&&['lewica','rada30.06','latoB','lipiecB','veto','mentzen','cenaB'].includes(id))return 'piechota';
 if(id==='lewica'&&(s.f.zl||s.f.pp))return 'warszawa';
 if(s.g<=-2&&['kraj','kryzys','krytycy','rada23.09'].includes(id))return 'backroom';
 return themesByScene[id];
}
