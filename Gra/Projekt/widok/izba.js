// Cztery rzędy podkowy. Delegacje zajmują sąsiednie miejsca we wszystkich rzędach.
function communityDiagram(result){
 const {lists,delegates}=result;
 const seats=[];
 for(const n of [16,20,24,28]){
  const r=n/Math.PI;
  for(let i=0;i<7;i++)seats.push([-r,-i-.5],[r,-i-.5]);
  for(let i=0;i<n;i++){
   const angle=Math.PI*(i+.5)/n;
   seats.push([r*Math.cos(angle),r*Math.sin(angle)]);
  }
 }
 const angle=([x,y])=>Math.atan2(-x,y);
 seats.sort((a,b)=>angle(a)-angle(b));
 const desk=Array.from({length:bureauSize},(_,i)=>[i-(bureauSize-1)/2,-8.3]);
 function dots(field,points){
  const people=lists.flatMap(group=>Array(group[field]).fill(group));
  if(people.length!==points.length)throw Error('Nieprawidłowa liczba miejsc w Izbie');
  return points.map(([x,y],i)=>'<circle class="izbaSeat '+field+'" data-list="'+people[i].id+
   '" cx="'+x.toFixed(3)+'" cy="'+y.toFixed(3)+'" r=".398" fill="'+people[i].color+'"/>').join('');
 }
 return '<svg class="izbaHorseshoe" viewBox="-9.9 -9.9 19.8 19.8" role="img" aria-label="Izba Wspólnot. '+delegates+' delegatów w czterech rzędach podkowy. U góry '+bureauSize+' członków prezydium.">'+
  '<rect x="-7.82" y="-9.07" width="15.64" height="1.54" rx=".25" fill="#0a162b" stroke="#e4c087" stroke-width=".065"/>'+
  dots('delegates',seats)+dots('bureau',desk)+'</svg>';
}
// Skala względem wspólnego środka przesuwa i powiększa każdy punkt po prostej.
function animateHorseshoe(svg){
 d3.select(svg).selectAll('.izbaSeat').transition()
  .duration((_,i)=>1000+(i*137)%800)
  .attrTween('transform',()=>t=>'scale('+t+')');
}
function communityResults(result,compact=false){
 const {lists,org,delegates,ballot,changes,allies,need}=result;
 const byDelegate=ballot==='delegates';
 const rows=lists.map(x=>'<tr tabindex="0" data-list="'+x.id+'"><th scope="row"><i class="swatch" style="background:'+x.color+'"></i>'+x.name+'</th><td>'+x.org+'</td><td>'+x.delegates+'</td><td>'+x.bureau+'</td></tr>').join('');
 const changesText=changes.map(v=>'<p>'+paint(v.why)+' <span class="izbaGain">'+lists.find(x=>x.id===v.to).name+' +'+v.d+'</span></p>').join('');
 const tally=compact?'<p class="tiny">Delegaci / miejsca w prezydium</p>'+lists.map(x=>line('<i class="swatch" style="background:'+x.color+'"></i>'+x.name,x.delegates+' / '+x.bureau)).join(''):'<table class="returns izbaTable '+(byDelegate?'delegated':'equal')+'"><thead><tr><th>Lista</th><th>Organizacje</th><th>Delegaci</th><th>Prezydium</th></tr></thead><tbody>'+rows+
  '</tbody><tfoot><tr><th scope="row">Ogółem</th><td>'+org+'</td><td>'+delegates+'</td><td>'+bureauSize+'</td></tr></tfoot></table>';
 const note=byDelegate?'Każdy z '+delegates+' delegatów dostał kartę do głosowania.':'Każda z '+org+' organizacji dostała jedną kartę, niezależnie od liczby delegatów.';
 const intro='<p class="izbaIntro">'+(compact?'Wybory z 3 maja 2028 r.':'Na Kongres przyjechało '+delegates+' delegatów wybranych przez '+org+' organizacje. Ławy ustawiono w podkowę. U jej wylotu zasiadło piętnastu członków prezydium.')+'</p>';
 const report=details('Jak wybrano prezydium?',para(note+' Każda delegacja głosowała na własną listę. Miejsca podzielono proporcjonalnie metodą największych reszt. Przy równych resztach pierwszeństwo miała lista z większą liczbą delegatów, potem organizacji.')+
  (changesText?'<h3>Skutki naszych decyzji</h3>'+changesText:para('Żadna z naszych interwencji nie zmieniła podziału mandatów.')));
 return '<div class="izbaBoard">'+intro+communityDiagram(result)+tally+
  '<p class="izbaVerdict" title="Miejsca obu list / próg większości">Braun i Bosak w prezydium　<b>'+allies+' / '+need+'</b></p>'+
  (compact?'':report)+'</div>';
}
function bindCommunityCharts(){
 for(const board of screenEl.querySelectorAll('.izbaBoard')){
  const marks=board.querySelectorAll('[data-list]');
  let current;
  function show(id){
   if(current===id)return;
   current=id;
   for(const node of marks)node.classList.toggle('dimList',!!id&&node.dataset.list!==id);
  }
  for(const event of ['pointerover','focusin'])board.addEventListener(event,e=>show(e.target.closest('[data-list]')?.dataset.list));
  for(const event of ['pointerleave','focusout'])board.addEventListener(event,()=>show(null));
 }
}
