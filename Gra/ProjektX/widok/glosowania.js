function mandates(n){return n+' <small class="share">'+(100*n/460).toFixed(1).replace('.0','').replace('.',',')+'%</small>'}
function voteHtml(v,s){
 const tags={'Grupa Morawieckiego':'mor','Narodowcy Bosaka':'bos','Posłowie Mentzena':'men','Działacze Izby i związkowcy':'izb','Katoliccy związkowcy':'kat','Związkowcy z PiS':'trz','PiS bez dziewięciu':'prez'};
 function row(k,n){
  if(k==='Kluby dawnej opozycji'){
   const sums={};
   for(const [u,[count,start]] of Object.entries(units))if(['KO','PL','PSL','R','NL'].includes(start)){
    const c=party(s,u);sums[c]=(sums[c]||0)+count;
   }
   return Object.entries(sums).map(([c,m])=>line(ink(c),m)).join('');
  }
  const u=tags[k];
  // Głosowanie poprzedza utworzenie PdR. Siedmiu głosuje jeszcze w dotychczasowym klubie.
  const key=u==='kat'&&s.f.C?party(s,'bra'):u?party(s,u):null;
  return line(key?ink(key,k):paint(k),n);
 }
 return '<div class="block">'+caps(v.label)+'<h2>'+v.total+' głosów za</h2>'+details('Kto poparł',Object.entries(v.rows).filter(([,n])=>n>0).map(([k,n])=>row(k,n)).join(''))+'</div>';
}
