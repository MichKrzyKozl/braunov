function nextCaption(s){return calendar[s.i].next||({przerwa:'Kogo dopuścimy do pytań? →',liczenie:'Kto ma szansę na 231 głosów? →'})[calendar[s.i].id]}
function decisionRows(s,path,opts){
 return calendar[s.i].options.map(o=>{
  const i=opts.indexOf(o);
  if(i>=0)return paidChoice(s,o,saveStep(path,calendar[s.i],o),paint(resolve(o.label,s)));
  const why=o.rule?.(s.f,s);
  return why?'<div class="choice unavailable locked27" aria-disabled="true">'+paint(resolve(o.label,s))+'<i>'+paint(why)+'</i></div>':'';
 }).join('');
}
