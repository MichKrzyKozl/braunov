const pages={
 start:front,osiagniecia:achievementPage,wybory:electionResults,tekst:manuscript,reguly:rulesPage,zmiany:changes,zrodla:sources,
 losy:()=>play(demos.byEnd.C1),otoczenie:()=>play(''),bosak:()=>play(demos.goals.przesluchanieBosaka),
 umowa:()=>play(pair27.start),kolej:()=>play(demos.paths.kolej)
};
function render(){
 const hash=location.hash.slice(1)||'start';
 if(hash===renderedHash)return;
 const same=hash.includes('~')&&hash.split('~')[0]===renderedHash.split('~')[0];
 renderedHash=hash;
 const pro=hash.match(/^prolog([1-6])$/);
 cue=hash==='start'||hash==='wybory'||pro?'backroom':0;
 if(pro)screenEl.innerHTML=oath(+pro[1]);
 else if(/^gra\/[0-9a-z]+(~[lkps])?$/.test(hash)){location.replace('28-Rok-IX.html#'+hash);return}
 else if(/^pokaz\/(?:x1(?:,[A-Za-z0-9_.-]+:[A-Za-z0-9_-]+)+)?(?:~[lkps])?$/.test(hash))screenEl.innerHTML=play(hash.slice(6));
 else if(/^gra(?:\/(?:x1(?:,[A-Za-z0-9_.-]+:[A-Za-z0-9_-]+)+)?(?:~[lkps])?)?$/.test(hash))screenEl.innerHTML=play(hash.slice(4));
 else screenEl.innerHTML=Object.hasOwn(pages,hash)?pages[hash]():front();
 if(['losy','bosak','umowa','kolej','otoczenie'].includes(hash)||hash.startsWith('pokaz/')){
  for(const a of screenEl.querySelectorAll('a[href^="#gra/"]'))a.hash='#pokaz/'+a.hash.slice(5);
  screenEl.querySelector('.scene')?.insertAdjacentHTML('afterbegin','<div class="tiny">Podgląd przebiegu · bez odznak　<a href="#wybory">Nowa gra</a></div>');
 }
 highlightNames(screenEl);highlightNames(document.getElementById('guide'));
 mountChambers();
 syncMusic();
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('current',a.hash==='#'+hash.split('/')[0]));
 screenEl.focus({preventScroll:true});
 if(!same)window.scrollTo(0,0);
 if(hash==='losy')screenEl.querySelector?.('.paths28')?.scrollIntoView();
 if(hash==='otoczenie')screenEl.querySelector?.('.cabinet')?.scrollIntoView();
}

// Okno żyje poza #screen. Zmiana tematu nie przerywa sceny ani nie tworzy zapisu.
{
 const guide=document.getElementById('guide');
 const opener=document.getElementById('openGuide');
 const topics=guide.querySelectorAll('.guide-topics button');
 const body=guide.querySelector('.guide-body');
 opener.addEventListener('click',()=>guide.showModal());
 guide.addEventListener('close',()=>opener.focus({preventScroll:true}));
 guide.addEventListener('click',event=>{
  if(event.target!==guide)return;
  const box=guide.getBoundingClientRect();
  if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)guide.close();
 });
 for(const topic of topics){
  topic.addEventListener('click',()=>{
   for(const button of topics){
    const active=button===topic;
    button.autofocus=active;
    button.setAttribute('aria-pressed',String(active));
    document.getElementById(button.getAttribute('aria-controls')).hidden=!active;
   }
   body.scrollTop=0;
  });
 }
}

window.addEventListener('hashchange',render);
render();
