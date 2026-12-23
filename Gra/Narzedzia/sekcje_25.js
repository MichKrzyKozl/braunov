// Fragment ładowany w szablonie V po utworzeniu scen i funkcji formatujących.
const rail=scenes['02'];
rail.sections=railwayTrial.sections;
rail.text=rail.sections.flatMap(section=>section.text.map(text=>({text,when:''})));
rail.steps[0].options.forEach((option,i)=>{
 Object.assign(option,railwayTrial.options[i]);
 // Porozumienie w jednym zakładzie nie wpływa na koniunkturę kraju.
 option.changes=option.changes.filter(change=>change!=='G+');
});

function passages(sc,notes,options,impactHtml){
 const last=sc.sections.length-1;
 let body='';
 for(let i=last;i>=0;i--){
  const section=sc.sections[i];
  const action=i===last
   ?impactHtml+'<div class="block">'+caps('Stanowisko KO')+options+'</div>'
   :'<button type="button" class="choice" aria-controls="part-'+(i+1)+'">'+paint(section.more)+'</button>';
  const content=section.text.map(para).join('')+action+body;
  body=i?'<div class="passage" id="part-'+i+'" hidden tabindex="-1">'+content+'</div>':content;
 }
 return notes+body;
}

// Odczytanie akapitu nie uruchamia render(), nie zmienia zapisu ani muzyki.
screenEl.addEventListener('click',event=>{
 const button=event.target.closest('button[aria-controls]');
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
