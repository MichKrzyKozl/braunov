// Funkcje warunku, tekstu i reakcji otrzymują (fakty, stan). Bez losowania.
const calendar=[], always=()=>true;
const resolve=(x,s)=>typeof x==='function'?x(s.f,s):x;
const opt=(key,label,effects='',when=always,apply=null)=>({key,label,effects,when,apply});
function decision(id,day,title,body,options,when=always,enter=null){
 calendar.push({id,day,title,body,options,when,enter,type:'decision',tag:'Koalicja Obywatelska'});
}
function news(id,day,tag,title,body,enter=null,when=always){
 calendar.push({id,day,tag,title,body,enter,when,type:'news'});
}
const government=(id,day,...args)=>news(id,day,'Rada Ministrów',...args);
const congress=(id,day,...args)=>news(id,day,'Życie polityczne',...args);
function meeting(day){
 calendar.push({type:'meeting',day,id:'rada'+day,title:'Narada klubu',tag:'Praca partii',
  when:(f,s)=>Object.keys(advisors).some(k=>retained(s,k)),enter:(f,s)=>s.round++});
}
function scene(id){
 const ev=calendar.find(e=>e.id===id);
 if(!ev)throw Error('Nie ma wydarzenia '+id);
 return ev;
}
function afterEnter(id,apply){
 const ev=scene(id),old=ev.enter;
 ev.enter=(f,s)=>{old?.(f,s);apply(f,s)};
}
function replyAfter(key,text){replies[key]=text}
