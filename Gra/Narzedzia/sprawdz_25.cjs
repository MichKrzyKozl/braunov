const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const read=name=>fs.readFileSync(path.resolve(__dirname,'../Scenariusz',name),'utf8').replaceAll('\r','');
const v=read('21-Rok.html'),vi=read('25-Szkielet-VI.html');
assert(vi.includes(v.split('<style>')[1].split('</style>')[0]));
assert.match(vi,/<nav [^>]+>.*id="openGuide".*<\/nav>/);
assert.match(vi,/<dialog id="guide"[\s\S]+<form method="dialog">/);
function load(h,hash){
 const callbacks={},screen={focus(){},dataset:{},addEventListener:(k,cb)=>callbacks[k]=cb};
 const blocks={screen,musicToggle:{setAttribute(){}},planVI:{innerHTML:h.match(/<template id="planVI">([\s\S]*?)<\/template>/)?.[1]}};
 const events={},body={scrollTop:0},listeners={};
 const topics=Array.from(h.matchAll(/<button type="button" aria-controls="(guide-\w+)" aria-pressed="(\w+)"/g),([,id,pressed])=>{
  const section=h.match(new RegExp('<section id="'+id+'"[^>]*>'))[0];
  blocks[id]={hidden:section.includes(' hidden')};
  return {id,pressed,addEventListener(type,fn){this[type]=fn},getAttribute:()=>id,
   setAttribute(name,value){assert.equal(name,'aria-pressed');this.pressed=value}};
 });
 blocks.openGuide={addEventListener(type,fn){this[type]=fn},focus(){this.focused=true}};
 blocks.guide={open:false,querySelectorAll:()=>topics,querySelector:()=>body,
  showModal(){this.open=true},close(){this.open=false;events.close()},
  addEventListener(type,fn){events[type]=fn},getBoundingClientRect:()=>({top:5,bottom:400,left:5,right:500})};
 const context=vm.createContext({
  window:{addEventListener(type,fn){listeners[type]=fn},scrollTo(){},innerHeight:900},location:{hash},
  document:{getElementById:id=>blocks[id],querySelectorAll:()=>[],querySelector:()=>null}
 });
 vm.runInContext(read('21-Rok.js'),context);
 vm.runInContext(h.split('<script>')[1].split('</script>')[0],context);
 const visit=url=>{context.location.hash=url;vm.runInContext('render()',context);return screen.innerHTML};
 function reveal(id){
  let removed=false;
  const el=blocks[id]={hidden:true,focus(){},getBoundingClientRect:()=>({top:200,bottom:400})};
  callbacks.click({target:{closest:()=>({remove(){removed=true},getAttribute:()=>id})}});
  assert(removed&&!el.hidden);
 }
 return {visit,reveal,screen,context,events,body,blocks,topics,listeners};
}
const original=load(v,'#gra'),trial=load(vi,'');
assert.equal(trial.screen.innerHTML,original.screen.innerHTML);
assert.match(trial.screen.innerHTML,/242 głosów za/);
for(const url of ['#gra/0','#gra/00~','#gra/00~k','#prolog1','#zrodla','#start','#tekst','#reguly','#zmiany']){
 const content=trial.visit(url);
 assert(content.length>120,url);
 if(url==='#zmiany')assert.match(content,/Cena trzynastego głosu/);
}
const rail=trial.visit('#kolej');
assert.match(rail,/O siedem minut/);
assert.equal(rail.match(/panel side/g).length,2);
for(const id of ['part-1','part-2']){
 assert(rail.includes('aria-controls="'+id+'"'));
 assert(rail.includes('id="'+id+'" hidden'));
 trial.reveal(id);
}
const {events,body,blocks,topics}=trial;
assert.deepEqual(topics.map(t=>t.id),['guide-ko','guide-vote','guide-state']);
blocks.openGuide.click();
for(const id of ['openGuide','guide']){
 trial.listeners.click({target:{closest:selector=>selector.split(',').includes('#'+id)}});
 assert.equal(vm.runInContext('activated',trial.context),false);
}
assert(blocks.guide.open);
assert.deepEqual(topics.map(t=>blocks[t.id].hidden),[false,true,true]);
for(const topic of topics){
 body.scrollTop=500;
 topic.click();
 assert.equal(body.scrollTop,0);
 for(const t of topics){
  assert.equal(blocks[t.id].hidden,t!==topic);
  assert.equal(t.pressed,String(t===topic));
  assert.equal(t.autofocus,t===topic);
 }
}
events.click({target:blocks.guide,clientX:25,clientY:45});
assert(blocks.guide.open);
events.click({target:blocks.guide,clientX:0,clientY:0});
assert(!blocks.guide.open && blocks.openGuide.focused);
assert.equal(trial.screen.innerHTML,rail);
assert(!blocks['part-1'].hidden && !blocks['part-2'].hidden);
assert.equal(trial.context.location.hash,'#kolej');
assert.equal(rail,trial.visit('#gra/00-'));
for(const [i,reply] of ['Załoga odkłada','Przewodniczący podpisał'].entries()){
 assert(rail.includes('href="#gra/00-'+i+'"'));
 assert(trial.visit('#gra/00-'+i).includes(reply));
 assert.equal(vm.runInContext('readGame("00-'+i+'").s.g',trial.context),0);
}
let url='#gra';
for(let n=0;n<70;n++){
 const content=trial.visit(url);
 const action=content.match(/class="choice(?: hinted)?" href="(#gra\/[^"]+)"/)||content.match(/class="skip" href="(#gra\/[^"]+)"/);
 assert(action,url);
 url=action[1];
}
assert.match(trial.visit(url),/Wróć do głosowania/);
console.log('OK · CSS z V, ekran startowy, nawigacja, przewodnik bez zmiany sceny i muzyki, obie sekcje i wybory, przejście do epilogu.');
