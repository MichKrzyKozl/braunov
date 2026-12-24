const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true,args:['--mute-audio']});
try{const p=await b.newPage({viewport:{width:1440,height:1040},reducedMotion:'reduce'});p.setDefaultTimeout(4000);
 const url=require('node:url').pathToFileURL(require('../buduj.cjs').output).href+'#';
 const errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack.slice(0,320))});p.on('requestfailed',r=>{if(r.resourceType()==='image')errors.push(r.url())});
 const go=async h=>{await p.goto(url+h);await p.waitForFunction(h=>renderedHash===h,h);};
 await go('wybory');await p.waitForTimeout(300);
 assert.equal(await p.locator('svg circle').count(),460);
 for(let i=1;i<=6;i++){await go('prolog'+i);assert.equal((await p.locator('#screen').textContent()).includes('Grzegorz Braun'),i===6)}
 await go('gra');await p.locator('#openGuide').click();await p.keyboard.press('Escape');
 const d=await p.evaluate(()=>demos);
 for(const page of ['reguly','zmiany','tekst','osiagniecia','zrodla','umowa','bosak','losy','otoczenie']){await go(page);assert(await p.locator('#screen').innerText(),page)}
 await go('gra/'+d.paths.kongres);assert.equal(await p.locator('.scene .izbaHorseshoe circle').count(),159);
 await go('gra/'+d.paths.noc);for(let n=0;n<3;n++)await p.locator('button[aria-controls^=part]:visible').first().click();
 await p.locator('.scene a.choice').first().click();await p.waitForFunction(()=>document.querySelector('.scene h1').textContent!=='Noc długich negocjacji');
 await go('gra/'+d.paths['rada29.12']);await p.locator('.advisor').last().click();await p.locator('.briefing .choice').first().click();await p.waitForSelector('.scene:not(.council)');
 for(const w of [1440,375]){
 await p.setViewportSize({width:w,height:1040});
 const issues=await p.evaluate(w=>{
  const missing=[],t=document.createElement('div');
  for(const [id,path] of Object.entries({...demos.paths,...demos.byEnd})){
    const state=readGame(path).s,body=play(path);t.innerHTML=body;
    if(!t.querySelector('.scene')||!t.textContent.includes('Nawrocki')||t.textContent.match(/undefined|NaN|\[object Object\]/)||t.querySelectorAll('.inner i.good').length>1)missing.push([id,t.textContent.slice(0,40)]);
    if(!state.end&&!t.querySelector('.scene a.choice, .scene .skip'))missing.push([id,'no option']);
    for(let a of t.querySelectorAll('.scene a.choice[href^="#gra/"]')){
     const p=a.hash.slice(5);if(!readGame(p)||readGame(p).s.i<=state.i)missing.push([id,'broken link']);
    }
  }return missing;
 },w);assert.deepEqual(issues,[]);console.log('Sprawdzono sceny i finały przy szerokości',w);
 for(let id of ['jasna','noc','kongres','marsz','ostatniaNoc','C5','B6','A1']){
 await go('gra/'+(d.paths[id]??d.byEnd[id]));await p.waitForTimeout(70);
 if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+3))assert.fail('Nadmiar '+id+' '+w);
 
 }
 }
 // Cały prosty przebieg wyłącznie po widocznych odnośnikach.
 await go('gra');
 const live=await p.evaluate(async()=>{
  for(let i=0;i<270;i++){
   const root=document.querySelector('.scene');
   if(root.querySelector('.paths28'))return [i,readGame(location.hash.slice(5)).s.final.total];
   for(const a of root.querySelectorAll('button.choice'))if(a.offsetWidth)a.click();
   const a=root.querySelector('a.skip')||root.querySelector('a.choice');
   if(!a||!a.offsetWidth)throw Error('Brak przejścia '+root.innerText.slice(0,100));
   await new Promise(resolve=>{window.addEventListener('hashchange',()=>resolve(),{once:true});a.click()});
  }
 });
 console.log('Pełna gra w przeglądarce',live);
 assert.equal(live[1],199);
 await p.reload();assert.equal(await p.locator('.paths28 section').count(),8);
 await go('gra/000');await p.waitForURL(/28-Rok-IX/);assert.deepEqual(errors,[]);
 await p.evaluate(()=>localStorage.removeItem('braunov-x-osiagniecia-1'));for(const width of [1440,375]){
 await p.setViewportSize({width,height:960});
 for(const page of ['31-Drogi-X.html','31-Warunki-X.html','32-Raport-X.html']){
  await p.goto(new URL(page,url).href);
  if(page==='31-Drogi-X.html'){
   assert.equal(await p.locator('section svg').count(),5);
   const links=await p.locator('nav a').evaluateAll(as=>as.map(a=>a.href));
   for(const link of links)assert(require('node:fs').existsSync(require('node:url').fileURLToPath(link)),link);
  }
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),page+' rozmiar');
  if(process.env.X_PREVIEW)await p.screenshot({path:process.env.X_PREVIEW+'/'+page+width+'.png'});
  if(page.startsWith('32')&&width===1440){
   const links=await p.locator('a[href*="#pokaz/"]').evaluateAll(els=>els.map(e=>e.href));
   assert.equal(links.length,8);
   for(const href of links){await p.goto(href);await p.waitForFunction(()=>renderedHash===location.hash.slice(1));assert(await p.locator('.scene').count());assert.equal(await p.evaluate(()=>medals.size),0)}
  }
 }
 }
 assert.deepEqual(errors,[]);console.log('Sprawdzono podgląd ośmiu zapisów i trzy strony dokumentacji.');
}finally{await b.close()}})().catch(e=>{console.error(e.message.slice(0,340),e.stack.split('\n').at(-1));process.exitCode=1});


