function front(){
 return panel('<img class="cover" src="fotografie/sejm-chamber.jpg" alt="Sala posiedzeń Sejmu"><div class="lead">'+
 caps('Warszawa　·　Październik 2027')+'<h1>Trzynaście głosów</h1>'+
 para('W ostatnim tygodniu kampanii wszystkie sondaże dawały nam zwycięstwo. Żaden nie dawał większości partiom naszego rządu.')+
 para('Od zamknięcia lokali wyborczych minęły dwie doby. Państwowa Komisja Wyborcza ogłosiła wyniki z ostatniego okręgu.')+
 '<div class="actions">'+link('wybory','Poznajmy wyniki →')+link('tekst','Przejrzyj kalendarz wydarzeń')+'</div>'+
 '<div class="tiny">Rok kampanii　·　Trzy możliwe rządy　·　12 zakończeń</div><div class="archive">'+link('prolog1','Przysięga')+link('gra','Pomiń wstęp')+link('zmiany','Zmiany w IX')+'</div></div>','front');
}
function oath(i){
 const [photo,verse,title,...ps]=opening[i-1];
 const next=i<6?'prolog'+(i+1):'gra';
 return panel(caps('Warszawa　 /　 13 grudnia 2027　 /　 '+i+' z 6')+'<h1>'+paint(title)+'</h1>'+photo.replace(/<figcaption>[\s\S]*?<\/figcaption>/,'')+ps.map(para).join('')+
 (i===6?'<h2>Grzegorz Braun premierem Rzeczypospolitej Polskiej</h2>':'')+
 '<a class="choice" href="#'+next+'">'+(verse||'14 grudnia　·　Wotum zaufania →')+'</a>',i===6?'oath final':'oath');
}
const mood=(n)=>n===null?'<i class="bad">po rozłamie</i>':n<2?'<i class="good">spokojni</i>':n===2?'<i class="warn">zaniepokojeni</i>':n<5?'<i class="bad">niezadowoleni</i>':'<i class="bad">w buncie</i>';
