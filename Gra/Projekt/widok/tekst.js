const screenEl=document.getElementById('screen');
const escape=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const palette=Object.fromEntries(Object.entries(parties).map(([k,v])=>[v[0],k]));
Object.assign(palette,{'Koalicja Obywatelska':'KO','Koalicji Obywatelskiej':'KO','Prawa i Sprawiedliwości':'PS','Konfederacji Korony Polskiej':'KKP','Konfederację Korony Polskiej':'KKP','Konfederacji':'KF','Rozwoju Plus':'RP','Nowej Lewicy':'NL','Polski 2050':'PL','Polskę 2050':'PL','Zjednoczonej Lewicy':'ZL','Ruchu Obywatelskiego':'RO','Unii Narodowej':'UN','Ruchu Narodowego':'RN','Porozumienie dla Rzeczypospolitej':'PdR','Porozumienia dla Rzeczypospolitej':'PdR','Blok Prezydencki':'PdR'});
Object.assign(palette,{SLD:'NL',KKP:'KKP','Trzecia Droga':'PL','Trzeciej Drogi':'PL','Nową Nadzieją':'NN','Nowej Nadziei':'NN','Nową Lewicą':'NL','Partii Postępu':'PaP','Polski Otwartej':'POt','Unię Narodową':'UN','Zjednoczoną Lewicę':'ZL','Rozwoju Plus':'RP','Ruch Narodowy':'RN'});
Object.assign(palette,{
 'Prawo i Sprawiedliwość':'PS','Prawu i Sprawiedliwości':'PS','Prawem i Sprawiedliwością':'PS',
 'Koalicję Obywatelską':'KO','Koalicją Obywatelską':'KO','Konfederacją Korony Polskiej':'KKP','Konfederacją':'KF','Konfederację':'KF',
 'Ruchowi Narodowemu':'RN','Ruchem Narodowym':'RN','Nową Nadzieję':'NN','Nową Lewicę':'NL','Nowej Lewicy':'NL',
 'Polsce 2050':'PL','Polską 2050':'PL','Polską Otwartą':'POt','Unią Narodową':'UN','Zjednoczoną Lewicą':'ZL',
 'Trzecią Drogę':'PL','Trzecią Drogą':'PL','Polski Pracującej':'PP','Polskę Pracującą':'PP','Polską Pracującą':'PP',
 'Partię Postępu':'PaP','Partią Postępu':'PaP','Chrześcijańskiej Demokracji':'CH','Chrześcijańską Demokrację':'CH',
 'Samorządnej Rzeczypospolitej':'SR','Samorządną Rzeczpospolitą':'SR','Wolnych Demokratów':'WD','Wolnymi Demokratami':'WD',
 'Ruchem Obywatelskim':'RO','Rozwojem Plus':'RP','Porozumieniu dla Rzeczypospolitej':'PdR','Polskie Stronnictwo Ludowe':'PSL'
});

const reParty=new RegExp('(?<![\\p{L}\\d])('+Object.keys(palette).sort((a,b)=>b.length-a.length).join('|')+')(?![\\p{L}\\d])','gu');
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
  if(node.parentElement.closest('.partyName,script,style,svg,.money'))continue;
  reParty.lastIndex=0;
  if(reParty.test(node.data))todo.push(node);
 }
 for(const node of todo){
  const span=document.createElement('span');
  span.innerHTML=paint(node.data);
  node.replaceWith(...span.childNodes);
 }
}

const paint=t=>escape(t).replace(reParty,m=>ink(palette[m],m));
const para=t=>'<p>'+paint(t)+'</p>';
const line=(a,b)=>'<div class="line"><span>'+a+'</span><span>'+b+'</span></div>';
const link=(url,str)=>'<a href="#'+url+'">'+str+'</a>';
const caps=t=>'<div class="kicker">'+t+'</div>';
const panel=(str,cl='wide')=>'<section class="panel '+cl+'">'+str+'</section>';
const chapter=(id,sub,title,txt)=>'<section id="part-'+id+'" class="chapter">'+caps(sub)+'<h2>'+paint(title)+'</h2>'+txt+'</section>';
const details=(summary,txt)=>'<details><summary>'+summary+'</summary>'+txt+'</details>';

screenEl.addEventListener('click',event=>{
 const button=event.target.closest('button.choice[aria-controls]');
 if(!button)return;
 const paragraph=document.getElementById(button.getAttribute('aria-controls'));
 if(!paragraph||!paragraph.hidden)return;
 button.remove();
 paragraph.hidden=false;
 paragraph.focus({preventScroll:true});
 const box=paragraph.getBoundingClientRect();
 if(box.bottom>window.innerHeight||box.top<0)
  paragraph.scrollIntoView({block:box.height>window.innerHeight*.8?'start':'nearest'});
});
