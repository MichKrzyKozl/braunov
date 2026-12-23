function render(){
 const hash=location.hash.slice(1)||'gra';
 if(hash===renderedHash)return;
 const same=hash.includes('~')&&hash.split('~')[0]===renderedHash.split('~')[0];
 renderedHash=hash;
 const pro=hash.match(/^prolog([1-6])$/);
 cue=hash==='start'||pro?'backroom':0;
 screenEl.innerHTML=pro?oath(+pro[1]):hash==='tekst'?manuscript():hash==='reguly'?rulesPage():hash==='zmiany'?changes():hash==='zrodla'?sources():hash==='losy'?play(demos.byEnd.C1):hash==='otoczenie'?play(''):hash==='bosak'?play(demos.goals.przesluchanieBosaka):hash==='umowa'?play(pair27.start):hash==='kolej'?play(demos.paths.kolej):/^gra(\/[0-9a-z]*(~[lkps])?)?$/.test(hash)?play(hash.slice(4)):front();
 highlightNames(screenEl);highlightNames(document.getElementById('guide'));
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
