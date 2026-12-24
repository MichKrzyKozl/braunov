// Wektorowy wydruk pięciu plansz. Wymaga playwright-core i Google Chrome.
const {chromium}=require('playwright-core');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const base=path.resolve(__dirname,'../Scenariusz/31-Drogi-X');
async function print(){
 require('./plansze.cjs')();
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--mute-audio']});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:2280}});
  await page.emulateMedia({media:'print'});
  await page.goto(pathToFileURL(base+'.html').href);
  const warnings=await page.evaluate(async()=>{
   await document.fonts.ready;
   const warnings=[];
   for(const [i,svg] of [...document.querySelectorAll('svg')].entries()){
    const boxes=[...svg.querySelectorAll('[data-id]')].map(g=>({id:g.dataset.id,r:g.firstChild.getBBox(),q:g.firstChild.tagName==='polygon'}));
    for(const text of svg.querySelectorAll('[data-width]')){
     const length=text.getComputedTextLength(),max=+text.dataset.width;
     if(length>max)warnings.push([i+1,text.parentElement.dataset.id,text.textContent,Math.ceil(length),max]);
    }
    const areas=boxes.filter(b=>!b.q);
    for(const label of svg.querySelectorAll('.caption')){
     const t=label.getBBox();
     for(const {id,r} of areas)if(t.x<r.x+r.width&&t.x+t.width>r.x&&t.y<r.y+r.height&&t.y+t.height>r.y)warnings.push([i+1,'etykieta',label.textContent,id]);
    }
    for(const link of svg.querySelectorAll('[data-edge]')){
     const pts=Array.from(link.points);
     for(let j=1;j<pts.length;j++){
      const a=pts[j-1],b=pts[j];
      for(const {id,r,q} of boxes){
       const dx=Math.abs(r.x+r.width/2-Math.max(Math.min(a.x,b.x),Math.min(r.x+r.width/2,Math.max(a.x,b.x))))*2/r.width;
       const dy=Math.abs(r.y+r.height/2-Math.max(Math.min(a.y,b.y),Math.min(r.y+r.height/2,Math.max(a.y,b.y))))*2/r.height;
       if((q?dx+dy:Math.max(dx,dy))<.999)warnings.push([i+1,'linia',link.dataset.edge,id]);
      }
     }
    }
   }
   return warnings;
  });
  for(const w of warnings)console.warn(w.join(' '));
  await page.pdf({path:base+'.pdf',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:false});
  if(warnings.length)process.exitCode=1;
  else console.log('Plansze mieszczą się w ramkach. Linie omijają pola.');
 }finally{await browser.close()}
}
print().catch(e=>{console.error(e);process.exitCode=1});
