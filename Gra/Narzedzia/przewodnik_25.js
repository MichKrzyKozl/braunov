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
