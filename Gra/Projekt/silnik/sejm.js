function fresh(){
  return {t:1,step:0,meeting:false,ready:{},peace:{},deals:{},f:{},n:{l:1,p:1,s:1,k:1},g:0,club:{},poll:{KO:287,PS:264,KF:110,KKP:101,NL:65,PSL:59,PL:52,R:51,inni:11},log:[],votes:[],route:'',history:[]};
}
// Rozłączne grupy posłów. Dziewięcioro znad morza nie należy do żadnej grupy odchodzącej.
const party=(s,u)=>s.club[u]||units[u][1];
function seats(s){
  const out={};
  for(const [u,[n]] of Object.entries(units)){const k=party(s,u);out[k]=(out[k]||0)+n}
  return out;
}
function move(s,ids,to){
  for(const u of ids.split(' ')){
    const from=party(s,u);
    if(from===to)continue;
    const n=seats(s)[from],p=Math.round((s.poll[from]||0)*units[u][0]/n);
    s.poll[from]-=p;
    s.poll[to]=(s.poll[to]||0)+p;
    
    ((s.roads??={})[u]??=[]).push([calendar[s.i].day,to]);
    s.club[u]=to;
  }
}
function gain(s,from,to,amount=6){
  if(from===to)return;
  const n=Math.min(s.poll[from]||0,amount);
  s.poll[from]-=n;
  s.poll[to]=(s.poll[to]||0)+n;
}

function vote(s,label,rows){
  const total=Object.values(rows).reduce((a,b)=>a+b,0);
  s.votes.push({label,rows,total});
  return total;
}
