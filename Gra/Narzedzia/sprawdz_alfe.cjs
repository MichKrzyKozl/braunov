const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
process.chdir(require('node:path').resolve(__dirname,'../Alfa'));
const h=fs.readFileSync('index.html','utf8'),storage=new Map();
function boot(){
 const el={dataset:{},focus(){},querySelectorAll(){return Array.from(this.innerHTML.matchAll(/data-photo="([^"]+)"/g),m=>({dataset:{photo:m[1]},set src(value){assert(value.startsWith('data:image/jpeg;base64,'))}}))}},btn={setAttribute(){}};
 const ctx={window:{addEventListener(){},scrollTo(){}},location:{hash:''},document:{getElementById:id=>id==='musicToggle'?btn:el,querySelectorAll:()=>[],querySelector:()=>null},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},performance,requestAnimationFrame:()=>1,cancelAnimationFrame(){},Audio:class{constructor(path){assert(fs.existsSync(path))}play(){return Promise.resolve()}pause(){}}};
 const events={},played=[];
 ctx.window.addEventListener=(name,fn)=>events[name]=fn;
 ctx.Audio=class{
  constructor(uri){
   if(uri.startsWith('data:audio/mpeg;base64,')){
    assert(uri.length>2000000);this.paused=true;this.volume=1;return;
   }
   assert(uri.startsWith('data:audio/ogg;base64,'));
   const ogg=Buffer.from(uri.split(',')[1],'base64');
   assert.equal(ogg.toString('ascii',0,4),'OggS');
   assert(ogg[ogg.lastIndexOf('OggS')+5]&4);assert(ogg.includes(Buffer.from('vorbis')));
   this.paused=true;this.volume=1;
  }
  play(){assert.equal(this.loop,!['walka','chor','warszawa','brygada'].includes(this.track));this.paused=false;played.push(this.track);return Promise.resolve()}
  pause(){this.paused=true}
 };
 vm.createContext(ctx);
 assert(!h.includes('<script src='));
 vm.runInContext(h.split('<script>')[1].split('</script>')[0],ctx);
 assert(vm.runInContext("Object.values(media).filter(m=>m.startsWith('data:audio/')).length===12",ctx));
 assert.equal(played.length,0);
 events.click({target:{closest:()=>false}});
 assert.deepEqual(played,[6]);
 btn.onclick();
 assert(vm.runInContext('[...voices.values()].every(a=>a.paused)',ctx));
 btn.onclick();
 assert.deepEqual(played,[6,6]);
 vm.runInContext("for(const n of [2,3,4,9,'ase','chor','warszawa','brygada','walka','marsz','polonez']){cue=n;syncMusic()}",ctx);
 assert.deepEqual(played.slice(-3),['walka','marsz','polonez']);
 for(const [state,expected] of [[{t:12,f:{minister:true}},'walka'],[{t:12,f:{}},4],[{t:23,f:{trzynastu:true}},9],[{t:6},'warszawa'],[{t:18},'chor'],[{t:22,route:'C'},'brygada'],[{t:16,meeting:true,n:{l:null}},'ase'],[{end:'C1'},'polonez'],[{end:'B4'},'marsz']]){
  assert.equal(vm.runInContext('score('+JSON.stringify(state)+')',ctx),expected);
 }
 return hash=>{
  ctx.location.hash='#'+hash;
  vm.runInContext('render()',ctx);
  for(const [,file] of el.innerHTML.matchAll(/src="([^"]+)"/g))assert(fs.existsSync(file),file);
  return el.innerHTML;
 };
}
let page=boot();
assert.match(page('pomoc'),/231/);
assert.match(page('zrodla'),/Ivan Ilić/);
for(let i=1;i<=6;i++)assert.doesNotMatch(page('prolog'+i),/figcaption/);
page('gra');page('gra/0');
const selected=page('gra/00~k');
assert.match(selected,/Narada klubu/);
page=boot();
assert.match(page('start'),/#gra\/00~k"/);
assert.equal(page('gra/00~k'),selected);
const back=selected.match(/href="#(gra\/[^"]+)">← Cofnij/);
assert(back);
assert.equal(back[1],'gra/0');
page(back[1]);
assert.match(boot()('start'),/#gra\/0"/);
page('gra/00~k');
page('gra/00~kk');page('nowa');
assert.match(page('start'),/#gra\/00~k"/);
const opening=page('gra');
assert.match(opening,/↑<\/strong>Relacje · PSL/);
assert.match(opening,/↓<\/strong>Niezadowolenie · Samorządowcy/);
assert.match(page('gra/'+'0'.repeat(10)),/impact event[^]*?↓<\/strong>Gospodarka/);
assert.match(page('gra/'+'0'.repeat(17)+'10000'),/impact event[^]*?↑<\/strong>Niezadowolenie · Liberałowie/);
let hash='gra';
for(let n=0;n<70;n++){
 const content=page(hash);
 const m=content.match(/class="choice(?: hinted)?" href="#(gra\/[^"]+)"/)||content.match(/class="skip" href="#(gra\/[^"]+)"/);
 assert(m,'Brak dalszej decyzji '+hash);
 hash=m[1];
}
assert.match(page(hash),/Wróć do głosowania/);
assert.match(boot()('start'),/Epilog/);
console.log('OK · prolog, źródła, pomoc, zapis narady, błędny adres, 47 decyzji, 23 narady i epilog');
