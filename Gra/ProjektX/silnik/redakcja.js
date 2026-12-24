// Reguła zwraca przyczynę odmowy albo pusty tekst. Tę samą funkcję czyta widok.
function offer(key,label,effects,rule,apply){
 return {...opt(key,label,effects,(f,s)=>!rule(f,s),apply),rule};
}
function requireAll(...conditions){
 return (f,s)=>conditions.find(([test])=>!test(f,s))?.[1]||'';
}
function episode(id,day,title,body,options,when=always,enter=null){
 decision(id,day,title,body,options.map(o=>Array.isArray(o)?opt(...o):o),when,enter);
}
const isA=f=>f.A,isB=f=>f.B,isC=f=>f.C;
const chiefUnit=f=>f.A?'bra':f.B?'bos':'kat';
const published=s=>s.izba.allies<s.izba.need;
const amend=(id,fn)=>{const e=scene(id),old=e.body;e.body=(f,s)=>fn(f,s,resolve(old,s))};
const electionName=s=>s.izba.lists.find(l=>l.id==='narodowi').delegates;
const promised=(s,k)=>!!s.f['ugoda'+k]||guaranteed(s,k);
Object.assign(expenses,{
 dyzury:[1,'Nocne dyżury w powiatach'],apelKurii:[1,'Dojazd delegatów szkół'],bilans:[2,'Kontrola zaliczek'],
 tlumacze:[1,'Obsługa skarg dostawców'],kopiaIzby:[1,'Odpisy uchwał'],objazd:[2,'Zjazdy poza siedzibami PiS'],
 glosCechow:[1,'Transmisja cechów'],mikrofon:[2,'Pasmo stowarzyszeń'],interwencja:[2,'Pomoc prawna sejmików'],
 dlaWszystkich:[1,'Porady dla gmin'],porownanie:[1,'Badanie załączników'],marszWlasny:[2,'Obsługa pochodu'],
 rezolucja:[1,'Głosowania w radach zakładowych'],kontrakt:[2,'Wyliczenie kosztów zobowiązań'],potwierdzTrz:[1,'Rozesłanie uchwały'],regionalnyDruk:[1,'Druk umów w powiatach']
});
