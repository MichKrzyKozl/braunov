// Uruchamiaj po budowie. jsdom jest potrzebny tylko do tego testu.
const {JSDOM,VirtualConsole}=require('jsdom');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {output}=require('../buduj.cjs');
const errors=[],log=new VirtualConsole();
log.on('jsdomError',e=>errors.push(e.detail||e));
const dom=new JSDOM(fs.readFileSync(output,'utf8'),{
 url:'https://test.invalid/#wybory',virtualConsole:log,runScripts:'dangerously',pretendToBeVisual:true,
 beforeParse(w){
  w.scrollTo=()=>{};
  w.localStorage.setItem('braunov-music','off');
  w.matchMedia=()=>({matches:false});
  w.HTMLElement.prototype.scrollIntoView=()=>{};
 }
});
const w=dom.window,doc=w.document,one=q=>doc.querySelector(q),all=q=>[...doc.querySelectorAll(q)];
function check(){if(errors.length)throw errors[0]}
function go(hash){
 w.history.replaceState(null,'',hash);
 w.dispatchEvent(new w.Event('hashchange'));check();
 assert.ok(!one('#screen').textContent.includes('Niepełny zapis'));
}
function save(name){
 const page=fs.readFileSync(path.join(path.dirname(output),'Zapisy','IX',name+'.html'),'utf8');
 go(page.match(/#gra\/[0-9a-z]+/)[0]);
 assert.equal(all('#view-polls .seat').length,460);
}
async function test(){
 check();
 const dots=all('.electionNight .seat');
 assert.equal(dots.length,460);
 assert.equal(all('.seat.KO').length,145);
 const atStart=d=>['cx','cy','r'].every(k=>d.getAttribute(k)==='0');
 assert.ok(dots.every(atStart));
 assert.equal(w.eval('election2027.reduce((a,[,n])=>a+n,0)'),10000);
 await new Promise(resolve=>w.setTimeout(resolve,350));check();
 assert.ok(dots.every(d=>+d.getAttribute('r')>0));
 await new Promise(resolve=>w.setTimeout(resolve,1700));check();
 assert.equal(new Set(dots.map(d=>d.getAttribute('cx')+','+d.getAttribute('cy'))).size,460);
 const ko=one('tr[data-list="KO"]');ko.focus();
 assert.equal(all('.mutedSeat').length,315);ko.blur();
 assert.equal(all('.mutedSeat').length,0);
 w.matchMedia=()=>({matches:true});
 go('#start');assert.ok(one('.front a[href="#wybory"]'));
 go('#wybory');assert.ok(all('.seat').every(d=>+d.getAttribute('r')>0));
 go(one('.night a').hash);
 for(let i=1;i<=6;i++){assert.ok(one('.oath'));go(one('.oath a.choice').hash)}
 assert.ok(one('#view-polls'));
 save('01-Nawrocki-czerwiec');
 assert.match(one('.scene .kicker').textContent,/21 czerwca/i);
 save('02-Nawrocki-wrzesien');
 assert.match(one('.scene h1').textContent,/Zjazd PdR/);
 assert.equal(all('.scene .seat.PdR').length,167);
 assert.deepEqual(all('.scene .sublist td:first-of-type').map(el=>+el.textContent),[134,26,7]);
 assert.ok(one('.cabinet img[src*="jan-wolski"]'));
 go('#gra/'+w.eval('demos.paths.minister'));
 assert.ok([230,231].includes(all('.scene .seat.yes').length));
 const ends=Object.entries(w.eval('demos.byEnd'));
 assert.equal(ends.length,12);
 for(const [end,code] of ends){
  go('#gra/'+code);
  const n=w.readGame(code).s.final.total;
  assert.equal(all('.scene .seat.yes').length,n,end);
  assert.equal(all('.scene .seat.other').length,460-n,end);
  assert.ok(one('.scene a[href="#wybory"]'));
 }
 check();
 console.log('OK · 460 miejsc, animacja, klawiatura, ograniczenie ruchu, prolog, dwa zapisy, PdR, minister i 12 finałów');
}
test().catch(error=>{console.error(error.stack);process.exitCode=1}).finally(()=>w.close());
