const trophyKey='braunov-ix-osiagniecia-1';
const medals=new Set(),recentMedals=new Set();
let returnToGame='',medalsLocal=true;
function loadMedals(){
 try{
  const ids=JSON.parse(window.localStorage.getItem(trophyKey)||'[]');
  for(const [id] of achievements)if(ids.includes(id))medals.add(id);
 }catch{medalsLocal=false}
}
loadMedals();
function awardNotice(){
 const badge=document.getElementById('newAwards');
 if(badge)badge.textContent=recentMedals.size?' +'+recentMedals.size:'';
}
function readCampaign(saved){
 // Skróty podglądu takie jak #losy nie przyznają odznak.
 if(!/^gra(?:\/|$)/.test(renderedHash))return readGame(saved);
 const found=new Set();
 const result=readGame(saved,s=>{
  for(const [id,,,earned] of achievements){
   if(!medals.has(id)&&!found.has(id)&&earned(s,s.f))found.add(id);
  }
 });
 if(!result)return null;
 returnToGame=renderedHash;
 if(found.size){
  loadMedals();
  for(const id of found)if(!medals.has(id)){
   medals.add(id);recentMedals.add(id);
  }
  try{window.localStorage.setItem(trophyKey,JSON.stringify([...medals]))}catch{medalsLocal=false}
 }
 awardNotice();
 return result;
}
function achievementPage(){
 loadMedals();
 const total=achievements.length;
 const items=achievements.map(([id,title,condition,,secret],i)=>{
  const done=medals.has(id),fresh=recentMedals.has(id);
  const state=fresh?'Nowe':done?'Zdobyte':secret?'Ukryte':'Do zdobycia';
  const info=secret&&!done?'<details><summary>Odsłoń warunek</summary>'+para(condition)+'</details>':para(condition);
  return '<li class="medal'+(done?' earned':'')+'"><div class="medalHead"><span>'+String(i+1).padStart(2,'0')+'</span><span>'+state+'</span></div>'+
   '<h3>'+paint(title)+'</h3>'+info+'</li>';
 }).join('');
 recentMedals.clear();awardNotice();
 const back=returnToGame?link(returnToGame,'← Wróć do gry'):link('start','Rozpocznij grę →');
 return '<article class="book wide awards">'+caps('Trzynaście głosów　·　IX')+'<h1>Osiągnięcia</h1>'+
  '<div class="awardBar">'+back+'<b>Zdobyte　'+medals.size+' / '+total+'</b></div>'+
  '<p class="tiny">'+(medalsLocal?'Odznaki zostają w tej przeglądarce między rozgrywkami. Warunki każdej z nich spełnij w jednej kampanii.':'Zapis w przeglądarce jest niedostępny. Odznaki zostaną do zamknięcia lub odświeżenia strony.')+'</p>'+
  '<ol class="medals">'+items+'</ol></article>';
}
