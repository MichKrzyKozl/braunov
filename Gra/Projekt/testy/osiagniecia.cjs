const assert=require('node:assert/strict'),fs=require('node:fs');
const {JSDOM}=require('jsdom');
const html=fs.readFileSync(require('../buduj.cjs').output,'utf8');
const open=stored=>new JSDOM(html,{url:'https://test.invalid/#osiagniecia',runScripts:'dangerously',beforeParse(w){
 w.scrollTo=w.HTMLElement.prototype.scrollIntoView=()=>{};
 w.matchMedia=()=>({matches:true});
 if(stored)w.localStorage.setItem('braunov-ix-osiagniecia-1',stored);
}});
const d=open(),w=d.window;
const go=hash=>{w.history.replaceState(null,'','#'+hash);w.render()};
const count=()=>w.document.querySelectorAll('.medal.earned').length;
assert.equal(count(),0);assert.equal(w.document.querySelectorAll('.medal details').length,3);
go('losy');go('osiagniecia');assert.equal(count(),0);
const samples=w.eval(`(()=>{
 let seed=3197;
 const samples=new Map();
 for(let i=0;i<2000&&samples.size<achievements.length;i++){
  const s=begin();let path='';
  while(!s.end){
   const opts=legal(s),list=available(s),o=i===0?opts.find(item=>!price(s,item)):opts[Math.floor((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296*opts.length)];
   path+=list.findIndex(item=>item.key===o.key).toString(36);step(s,o);
   for(const [id,,,check] of achievements)if(!samples.has(id)&&check(s,s.f))samples.set(id,path);
  }
 }
 return [...samples];
})()`);
console.log(samples.map(([id])=>id).join(', '));
assert.equal(samples.length,12);
for(const [id,path] of samples){
 go('gra/'+path);
 go('osiagniecia');
 assert.equal(w.document.querySelector('.awardBar a').hash,'#gra/'+path);
 assert.ok(w.eval('medals').has(id));
}
assert.equal(count(),12);
go('gra');go('osiagniecia');assert.equal(count(),12);
const d2=open(w.localStorage.getItem('braunov-ix-osiagniecia-1'));
assert.equal(d2.window.document.querySelectorAll('.medal.earned').length,12);
d2.window.close();w.close();
console.log('OK · osiągalność, powrót do gry, postęp między kampaniami i po wczytaniu');
