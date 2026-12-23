const shortLabels={KO:'KO',PS:'PiS',KKP:'KKP',KF:'Konf.',UN:'UN',RN:'RN',PP:'PP',ZL:'ZL',CH:'ChD',POt:'P. Otwarta',WD:'WD',PaP:'PaP',RO:'RO',SR:'SR',PdR:'PdR',NN:'NN'};
const expanded={KO:'Koalicja Obywatelska',PS:'Prawo i Sprawiedliwość',PSL:'Polskie Stronnictwo Ludowe',PdR:'Porozumienie dla Rzeczypospolitej'};
const compactInk=k=>ink(k,shortLabels[k]||names(k));
function ink(k,label=names(k)){
 const full=expanded[k]||names(k);
 if(k==='KKP'&&palette[label]==='KKP')label='KKP';
 const title=label===full?'':' title="'+escape(full)+'"';
 return '<span class="partyName"'+title+' style="color:'+parties[k][1]+'">'+escape(label)+'</span>';
}
// Także tytuły, linki i statyczne fragmenty przewodnika. Nie modyfikuj atrybutów.
function highlightNames(root){
 if(!root||!document.createTreeWalker)return;
 const walker=document.createTreeWalker(root,4),todo=[];
 while(walker.nextNode()){
  const node=walker.currentNode;
  if(node.parentElement.closest('.partyName,script,style,.money'))continue;
  reParty.lastIndex=0;
  if(reParty.test(node.data))todo.push(node);
 }
 for(const node of todo){
  const span=document.createElement('span');
  span.innerHTML=paint(node.data);
  node.replaceWith(...span.childNodes);
 }
}
