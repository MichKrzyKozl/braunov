function paths28(s){
 const f=s.f;
 const td=f.td?'Oba kluby utrzymały federację Trzeciej Drogi.':f.bylaTD?'Trzecia Droga powstała w lipcu, lecz federacja nie przetrwała roku.':'Do odnowienia Trzeciej Drogi nie doszło.';
 const verdict={
  KO:(f.trzask?'Trzaskowski zastąpił Tuska. ':f.ro?'Komitety przekształciły KO w Ruch Obywatelski. ':f.kola?'Tusk pozostał przewodniczącym pod kontrolą kół. ':'Tusk otrzymał mandat do zawarcia umowy. ')+(f.win?'Kandydatka naszego klubu utworzyła rząd.':'Pozostaliśmy w opozycji.'),
  PS:party(s,'prez')==='PdR'?'Okręgi przystały na wspólny klub z Pałacem.':(f.rp?'Morawiecki wyprowadził dziewięciu posłów. ':'Morawiecki pozostał w PiS. ')+(s.final.votes.find(v=>v.id==='trz').yes?'Trzynastu związkowców poparło naszą kandydatkę.':f.dyscyplina?'Sierpniowa odmowa zakończyła rozmowy z trzynastoma posłami.':'Związkowcy nie poparli zmiany rządu.'),
  KF:(f.pozna?'Mentzen wycofał Nową Nadzieję po sporze o tajność odmów. ':party(s,'men')==='NN'?'Rozłam po Kongresie oddzielił narodowców od Nowej Nadziei. ':'Bosak i Mentzen utrzymali wspólny klub. ')+(f.B?'Bosak zastąpił Brauna 27 czerwca.':party(s,'bos')==='PdR'?'Narodowcy przyjęli ofertę Nawrockiego.':party(s,'bos')==='RN'?'Po upadku Unii Narodowej Ruch Narodowy odzyskał samodzielność.':''),
  KKP:(f.A?'Braun utrzymał urząd w czerwcu. ':'Braun utracił urząd w czerwcu. ')+(f.braunGora?'Odebrał Bosakowi przywództwo w Unii Narodowej.':f.unia?'W Unii Narodowej utrzymał się sojusz z Bosakiem.':f.C?'Katoliccy związkowcy założyli PdR.':'Konfederacja Korony Polskiej zachowała swój klub.'),
  NL:f.rozpadZL?'Po amnestii Razem wycofało posłów ze Zjednoczonej Lewicy.':f.zl?'Zjednoczona Lewica utrzymała wspólny klub.':f.post?'Z progresywistami z KO utworzono Partię Postępu.':'Nowa Lewica zachowała własny klub.',
  R:f.pp?'Razem i Rozwój Plus zawarły porozumienie o kontroli załóg nad zamówieniami.':f.rozpadZL?'Razem odzyskało samodzielność. '+(f.prosRaz?'Poparcie uzależniło od mandatu na sto dni.':'Nie zawarliśmy kolejnej umowy.'):f.zl?'Załogi zachowały reprezentację we wspólnym klubie lewicy.':'Razem zachowało niezależność od obu partnerów.',
  PSL:td+(f.pslP?' PSL podpisało z Pałacem umowę o wspólnych listach, zachowując własny klub.':f.lud?' W czerwcu ludowcy poparli porozumienie z '+(f.lud==='B'?'Bosakiem.':'Wolskim.'):' Ludowcy nie podpisali czerwcowej umowy.'),
  PL:td+' '+(f.upadek?'Po utracie biur i anteny klub został rozwiązany.':f.otwarta?'Liberałowie z KO pomogli utworzyć Polskę Otwartą.':party(s,'pl')==='PdR'?'Biura przeszły pod opiekę Pałacu.':'Polska 2050 utrzymała własną reprezentację.')
 };
 const origins=['KO','PS','KF','KKP','NL','R','PSL','PL'];
 const sections=origins.map(k=>{
  const groups=new Map();
  for(const [u,[n,first]] of Object.entries(units)){
   if(first!==k)continue;
   const steps=s.roads?.[u]||[],id=JSON.stringify(steps);
   if(!groups.has(id))groups.set(id,{steps,n:0});
   groups.get(id).n+=n;
  }
  const lines=[...groups.values()].sort((a,b)=>b.n-a.n).map(({steps,n})=>
   '<div class="flow"><b>'+n+'</b>　'+ink(k)+(steps.length?steps.map(([day,to])=>' → <small>'+day+'</small> '+ink(to)).join(''):' · bez zmiany klubu')+'</div>').join('');
  return '<section data-origin="'+k+'"><h3>'+ink(k,k==='KO'?'Koalicja Obywatelska':names(k))+'</h3>'+para(verdict[k])+lines+'</section>';
 }).join('');
 return '<div class="paths28">'+caps('Losy partii')+'<p class="tiny">Według przynależności w dniu wotum zaufania. Liczby oznaczają mandaty.</p>'+sections+'</div>';
}
