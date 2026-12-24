// Budowa lokalna. Żadna poprzednia strona gry nie jest źródłem.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replaceAll('\r','');
const output=path.resolve(__dirname,'../Scenariusz/30-Rok-X.html');
const load=files=>files.map(f=>read(f)).join('\n');
function assemble(){
 const manifest=JSON.parse(read('moduly.json'));
 const files=[...manifest.game,...manifest.view,...manifest.styles,...manifest.libraries];
 if(files.length!==new Set(files).size)throw Error('Moduł wpisano dwa razy do moduly.json');
 for(const folder of ['silnik','wydarzenia','dane','style','widok']){
  for(const name of fs.readdirSync(path.join(__dirname,folder))){
   const file=folder+'/'+name;
   if(/\.(js|css)$/.test(name)&&!files.includes(file))throw Error('Dopisz do moduly.json plik '+file);
  }
 }
 for(const file of [...manifest.game,...manifest.view])new vm.Script(read(file),{filename:file});
 const game=load(manifest.game);
 return {manifest,game};
}
function build(){
 const {manifest,game}=assemble();
 // Pomyłki w danych wyborczych wykrywamy przed nadpisaniem gry.
 const {lists,count,clubs,order}=vm.runInNewContext(game+'\n;({lists:election2027,count:chamberSize,clubs:seats(fresh()),order:seatOrder})');
 const ids=lists.map(([id])=>id);
 if(count!==460||Object.values(clubs).reduce((a,b)=>a+b,0)!==count)throw Error('Sprawdź podział 460 mandatów');
 if(ids.length!==new Set(ids).size||lists.some(([,n])=>!Number.isInteger(n)||n<0)||lists.reduce((a,[,n])=>a+n,0)!==10000)
  throw Error('Sprawdź komitety i sumę 100% w dane/wybory.js');
 for(const [id,n] of Object.entries(clubs))if(n&&(!ids.includes(id)||!order.includes(id)))throw Error('Brak listy lub miejsca na wykresie dla '+id);
 const demos=require('./testy/proby.cjs')(game,12000);
 const t=demos.summary;
 if(t.awardsMissing.length||!demos.goals.decydujace13||!demos.goals.przesluchanieBosaka||t.missed.length||t.missing.length||t.ends.length!==18)
  throw Error('Sprawdź przebiegi przed publikacją '+JSON.stringify(t));
 const body=["'use strict';",game,'const demos='+JSON.stringify(demos)+';',load(manifest.view)].join('\n');
 new vm.Script(body,{filename:'gra.js'});
 const lib=manifest.libraries.map(file=>{
  const code=read(file);
  if(/<\/script/i.test(code))throw Error('Nie można osadzić '+file);
  return '<script data-lib="'+path.basename(file)+'">\n'+code+'\n</script>';
 }).join('\n');
 const notices=manifest.licenses.map(read).join('\n\n');
 const vars={STYLE:load(manifest.styles),GAME:body,LIB:'<!--\n'+notices+'\n-->\n'+lib};
 const page=read('szablon.html').replace(/\{\{(\w+)\}\}/g,(_,key)=>{
  if(!Object.hasOwn(vars,key))throw Error('Brak sekcji '+key);
  const text=vars[key];delete vars[key];return text;
 });
 if(Object.keys(vars).length)throw Error('Brak miejsca w szablonie na '+Object.keys(vars));
 // Zachowaj ostatni działający HTML w razie błędu podczas zapisu.
 fs.writeFileSync(output+'.tmp',page);
 fs.renameSync(output+'.tmp',output);
 console.log('X · '+t.scenes+' etapów · '+t.choices+' odpowiedzi · '+t.ends.length+' zakończeń');
}
module.exports={build,assemble,output};
if(require.main===module)build();
