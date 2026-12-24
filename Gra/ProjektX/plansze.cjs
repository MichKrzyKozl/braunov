// Statyczne plansze redakcji X. Współrzędne w siatce wydruku 1440 × 2280.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {assemble,output}=require('./buduj.cjs');
const {game}=assemble();
const {scene,units}=Function(game+';return {scene,units}')();
const date=id=>scene(id).day.split('.').map((x,i)=>i?['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][+x]:+x).join(' ');
const n=u=>units[u][0];
const ink={KO:'#efa564',PS:'#91bde5',KF:'#bcbdf1',KKP:'#efbb4e',PL:'#f8de69',PSL:'#88d38b',NL:'#f28989',R:'#d7a4cd',ZL:'#f2b98e',UN:'#f0cf84',RP:'#9fd5dc',CH:'#ebdebf',PaP:'#ffabc7',PP:'#e5b3d6',SR:'#91dcca',WD:'#9bdbef',POt:'#a6dcf3',NN:'#68d2ea',RN:'#68bd88',PdR:'#bdc7cd',RO:'#f7b578',N:'#3b4144'};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const serif='Minion Pro, Georgia, serif';
function sheet(page,title,color,footer){
 const back=[],nodes=[],lines=[],captions=[],index=new Map(),num='0'+page;
 function txt(x,y,t,z=17,fill='#efeee9',weight=400,other=''){
  return '<text x="'+x+'" y="'+y+'" font-size="'+z+'" fill="'+fill+'" font-weight="'+weight+'" '+other+'>'+esc(t)+'</text>';
 }
 function band(x,y,w,h,k,title){
  const c=ink[k];back.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" fill-opacity=".034" stroke="'+c+'" stroke-width="1.2"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="37" fill="'+c+'" fill-opacity=".12"/>'+txt(x+w/2,y+25,title,17,c,700,'letter-spacing="1.4"'));
 }
 function put(id,x,y,k,t,sub,w,kind){
  const q=kind==='gate',note=kind==='note',h=q?118:note?112:70;
  assert(!index.has(id)&&ink[k]&&x>=w/2&&x+w/2<1440,id);
  const c=ink[k],dark=kind==='ev'||note,fg=dark||k==='N'?'#f5f2ea':'#111';
  const fill=q?'#f2efe7':dark?'#202020':c;
  const shape=q?'<polygon points="'+[x+','+(y-h/2),(x+w/2)+','+y,x+','+(y+h/2),(x-w/2)+','+y].join(' ')+'"':'<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'"';
  const all=[t,...(Array.isArray(sub)?sub:sub?[sub]:[])];
  const text=all.map((s,i)=>{
   const off=(i-(all.length-1)/2)*(note?21:23);
   const max=q?Math.floor(w*(1-(Math.abs(off)+10)/59)-12):w-20;
   return txt(x,y+off+6,s,note||q?(i?16:17):i?17:19,dark&&!i&&k!=='N'?c:fg,i?400:700,'data-width="'+max+'"');
  }).join('');
  index.set(id,{x,y,w,h,q,ports:{t:[x,y-h/2],b:[x,y+h/2],l:[x-w/2,y],r:[x+w/2,y]}});
  nodes.push('<g data-id="'+id+'">'+shape+' fill="'+fill+'" stroke="'+(k==='N'?'#9ca8af':dark?c:'#f0ede6')+'" stroke-width="'+(dark?1.8:1.3)+'"/>'+text+'</g>');
 }
 const box=(id,x,y,k,t,d,w=296)=>put(id,x,y,k,t,d,w,'box');
 const event=(id,x,y,k,t,d,w=296)=>put(id,x,y,k,t,d,w,'ev');
 const note=(id,x,y,k,t,d,w=356)=>put(id,x,y,k,t,d,w,'note');
 const gate=(id,x,y,t,d,w=320)=>put(id,x,y,'KO',t,d,w,'gate');
 const edges=[];
 function line(...args){edges.push(args)}
 function draw(a,b,caption='',opts={}){
  const [aa,sa='b']=a.split('.'),[bb,sb='t']=b.split('.');
  const from=index.get(aa).ports[sa],to=index.get(bb).ports[sb];
  let via=opts.via;
  if(!via){
   if(from[0]===to[0]||from[1]===to[1])via=[];
   else if('lr'.includes(sa)&&'tb'.includes(sb))via=[[to[0],from[1]]];
   else if('tb'.includes(sa)&&'lr'.includes(sb))via=[[from[0],to[1]]];
   else if('lr'.includes(sa)){const x=opts.x??(from[0]+to[0])/2;via=[[x,from[1]],[x,to[1]]]}
   else{const y=opts.y??(from[1]+to[1])/2;via=[[from[0],y],[to[0],y]]}
  }
  const points=[from,...via,to].filter((p,i,l)=>!i||String(l[i-1])!==String(p));
  const parts=points.slice(1).map(([x,y],i)=>{
   const [u,v]=points[i];assert(x===u||y===v,'Skos '+a+' → '+b);
   return {x:(x+u)/2,y:(y+v)/2,len:Math.abs(u-x)+Math.abs(v-y),hor:y===v};
  });
  const seg=parts.filter(s=>s.hor).sort((a,b)=>b.len-a.len)[0]||parts[0];
  lines.push('<polyline data-edge="'+a+' '+b+'" points="'+points.map(p=>p.join(',')).join(' ')+'" marker-end="url(#arr'+page+')" />');
  if(caption){
   const [x,y]=opts.at||[seg.x,seg.y];
   captions.push(txt(x,y+5,caption,16,'#f3f1ea',500,'class="caption" stroke="#191919" stroke-width="6" paint-order="stroke" stroke-linejoin="round"'));
  }
 }
 function end(){
  for(const args of edges)draw(...args);
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 2280" width="1440" height="2280" role="img" aria-label="'+esc(title)+'" font-family="Arial,sans-serif" text-anchor="middle"><title>'+esc(title)+'</title>'+
   '<defs><marker id="arr'+page+'" markerWidth="7" markerHeight="7" refX="6.6" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 L1.6 3.5 Z" fill="#e1e1e1"/></marker></defs>'+
   '<rect width="1440" height="2280" fill="#191919"/>'+txt(48,53,'BRAUNOV   /   REDAKCJA X',15,'#c9c7c1',600,'text-anchor="start" letter-spacing="2"')+
   txt(720,55,title.toUpperCase(),32,'#f3f1ea',600,'font-family="'+serif+'" letter-spacing="2"')+txt(1392,53,num+'    /    05',16,ink[color],600,'text-anchor="end" letter-spacing="2"')+
   '<path d="M648 77 H792" stroke="'+ink[color]+'" stroke-width="2"/>'+back.join('\n')+
   '<g fill="none" stroke="#d6d6d6" stroke-width="1.65">'+lines.join('\n')+'</g>'+nodes.join('\n')+captions.join('\n')+
   '<path d="M48 2205 H1392" stroke="#898782"/>'+txt(720,2241,footer,16,'#d1d0ca',400,'data-width="1330"')+'</svg>';
 }
 return {box,event,note,gate,line,band,end};
}
function ko(){
 const {box:b,event:e,note:h,gate:q,line:l,end}=sheet(1,'Koalicja Obywatelska','KO','Dziewięcioro z Wybrzeża może odmówić poparcia bez zmiany klubu. Odchodząca frakcja zabiera doradcę i jego poręczenie.');
 b('start',720,141,'KO','Koalicja Obywatelska','Donald Tusk  ·  145 posłów',310);
 h('uwagi',245,179,'KO','Cztery odrębne spory',['Każdy termin może zakończyć się','odejściem. Po ugodzie frakcja może','wrócić z kolejnym żądaniem.'],390);
 h('tryb',1195,179,'KO','Warunki ultimatum',['Wysokie niezadowolenie lub','złamana umowa. Trzeci termin','wymaga konkretnego naruszenia.'],390);
 e('klub',720,263,'KO','Narady klubu','Poręczenia i zobowiązania',330);
 l('start','klub');
 const rows=[
 ['l','lib','Liberałowie','Odwołanie pełnomocników','Wgląd w upoważnienia','Utajnienie ksiąg','WD','Wolni Demokraci','lub Polska Otwarta','Sieć Polski 2050','Biura, zaufanie i poufność'],
 ['k','ch','Konserwatyści','Program szkół wyznaniowych','Mandat Teresy Wójcik','Zmiana delegatki','CH','Chrześcijańska Demokracja','20 posłów','Możliwe wejście do PdR','Zjazd Pałacu · 12 IX'],
 ['p','prog','Progresywiści','Skład komisji','Wysłuchanie po amnestii','Skargi na miasta KO','PaP','Partia Postępu','lub Zjednoczona Lewica','Partnerzy progresywistów','Zależą od decyzji Razem'],
 ['s','sam','Samorządowcy','Weto rad gmin','Wynik prawyborów','Odsunięcie pełnomocnika','SR','Samorządna Rzeczpospolita','16 posłów','Możliwa lista z PdR','Klub pozostaje odrębny']
 ];
 rows.forEach(([k,u,t,a,c,d,col,who,what,last,sub],i)=>{
  const x=[192,544,896,1248][i];
  b(k,x,395,'KO',t,n(u)+' posłów',302);l('klub',k,'',{y:337});
  [a,c,d].forEach((issue,j)=>{const id='spor'+k+(j+1);e(id,x,510+111*j,'KO',date(id)+'  ·  '+(j===2?'Złamana umowa':'Spór '+(j+1)),issue,302);l(j?'spor'+k+j:k,id)});
  q('q'+k,x,880,'Odrzucone','ultimatum?',304);
  l('spor'+k+3,'q'+k);
  b('out'+k,x,1030,col,who,what,310);
  l('q'+k,'out'+k,'Tak');
  e('end'+k,x,1145,col,last,sub,308);l('out'+k,'end'+k);
  const xx=x-168;
  l('q'+k+'.l','stay.t','Nie',{via:[[xx,880],[xx,1232],[720,1232]],at:[xx,962]});
 });
 b('stay',720,1305,'KO','Pozostali członkowie KO','Wspólny zjazd krajowy',330);
 h('regional',260,1420,'KO','Siła regionów',['Liczą się dwa z trzech uprawnień.','Mandat miast, rola koła w Siedlcach','i czerwcowy wybór pełnomocników.'],390);
 h('sam',1180,1420,'SR','Po odejściu samorządowców',['Trzaskowski nie kandyduje.','Nie można już przekształcić','całej KO w Ruch Obywatelski.'],390);
 q('power',720,1420,'Silne regiony','i samorządowcy?',335);l('stay','power');
 q('structure',720,1590,date('ustrój')+' · Zjazd','Federacja?',350);l('power','structure','Tak');
 b('ro',1210,1710,'RO','Ruch Obywatelski','Tusk i komitety',315);l('structure.r','ro','Tak');
 q('primary',720,1760,'Przywrócone','prawybory?',335);l('structure','primary','Nie');
 q('run',720,1922,'Zmiana','przewodniczącego?',380);l('primary','run','Tak');
 q('tusk',230,1922,'Donald Tusk','Kto daje mandat?',350);l('power.l','tusk','Nie',{via:[[495,1420],[495,1542],[230,1542]],at:[362,1542]});l('primary.l','tusk','Nie');l('run.l','tusk.r','Nie');
 b('t1',185,2118,'KO','KO · Donald Tusk','Mandat zarządu',278);b('t2',525,2118,'KO','KO · Donald Tusk','Kontrola kół',278);
 l('tusk','t1','Zarząd',{y:2026,at:[183,2052]});l('tusk.r','t2','Koła',{at:[525,2010]});
 b('trz',872,2118,'KO','KO · Rafał Trzaskowski','Ratyfikacja w regionach',307);l('run','trz','Tak',{y:2030});
 e('veto',1210,1900,'RO','25 X · Pierwsze weto','Wyłączenie jednej gminy',307);l('ro','veto');
 b('last',1210,2118,'RO','Ruch Obywatelski','Własne warunki komitetów',307);l('veto','last');
 return end();
}
function pis(){
 const {box:b,event:e,note:h,gate:q,line:l,end}=sheet(2,'Prawo i Sprawiedliwość','PS','Odwołanie ministra 4 czerwca nie przesądza o grudniowej zmianie rządu. W obu głosowaniach trzeba zebrać co najmniej 231 głosów.');
 b('start',720,142,'PS','Prawo i Sprawiedliwość','134 posłów',300);
 h('role',250,180,'PS','23 posłów z okręgów',['Poparli Brauna w zamian','za zamówienia dla przemysłu.','To inna grupa niż trzynastka.'],370);
 h('rp',1190,180,'RP','Grupa Morawieckiego',['Po rozłamie mogą połączyć się z Razem.','Bez fuzji wejdą do PdR, jeśli w lipcu','ruszą zamówienia za Wolskiego.'],370);
 q('fund',720,277,'9 II · Fundusz','Poparcie KO?',350);l('start','fund');
 b('one',355,413,'PS','PiS zachowuje jedność','Rząd ma 242 głosy',330);l('fund.l','one','Nie');
 e('ref',1087,413,'RP','14 II · Wstrzymane zaliczki','Braun odrzuca fundusz',338);l('fund.r','ref','Tak');
 b('split',1087,540,'RP',date('mor')+' · Rozwój Plus','9 posłów poza koalicją',330);l('ref','split');
 b('lose',720,540,'PS','PiS · 125 posłów','Rząd ma 233 głosy',292);l('split.l','lose.r');
 e('third',355,657,'PS','Trzynastu związkowców','Wniosek o odwołanie Rudzkiego',352);
 l('one','third','190 za następcą',{at:[355,554]});l('lose','third.r');
 q('job',1087,683,'Gwarancja','zamówień?',328);l('split','job');
 e('udzial',891,838,'RP','9 głosów za zmianą','Prawica ma 190',289);e('odmowa',1241,838,'N','Odmowa','Prawica ma 181',270);
 l('job.l','udzial','Tak',{at:[891,743]});l('job.r','odmowa','Nie',{via:[[1280,683],[1280,757],[1241,757]],at:[1280,726]});
 q('sign',355,806,'17 V · Ostatni','podpis?',320);l('third','sign');
 b('yes',188,957,'PS','231 · Minister odchodzi','218 + 13',270);b('no',533,957,'N','230 · Minister zostaje','218 + 12',270);
 l('sign.l','yes','Tak',{at:[188,882]});l('sign.r','no','Nie',{at:[533,882]});
 q('kto',720,1086,date('sukcesja')+' · Następca','231 głosów?',360);
 l('yes','kto.l');l('no','kto.l','',{via:[[533,1012],[470,1012],[470,1086]]});
 l('udzial','kto','',{via:[[891,984],[720,984]]});l('odmowa','kto.r','Najwyżej 222',{at:[1091,1086]});
 e('a',245,1260,'KKP','A · Braun zostaje','Izba naciska na okręgi PiS',345);
 e('b',720,1260,'KF','B · Bosak premierem','Kluby kontrolują zaproszenia',345);
 e('c',1195,1260,'PdR','C · Wolski premierem','Nawrocki tworzy klub PdR',345);
 l('kto','a','Brak większości',{y:1190});l('kto','b','Bosak');l('kto','c','Wolski',{y:1190});
 q('za',245,1422,'Ponowne zjazdy','i dowody?',355);q('zb',720,1422,'Związki mają','własny głos?',355);q('zc',1195,1422,'Wejście PiS','do PdR?',355);
 l('a','za');l('b','zb');l('c','zc');
 b('oa',245,1578,'PS','Okręgi odrzucają nominacje','PiS odzyskuje listy',348);
 b('ob',720,1578,'PS','Otwarte przesłuchanie','Możliwy powrót do rozmów',348);
 b('oc',1195,1578,'PdR','12 IX · PiS w PdR','125 lub 134 posłów',348);
 for(const p of 'abc')l('z'+p,'o'+p,'Tak');
 e('pa',245,1733,'PS','Spór z delegatami','Możliwa transmisja i protokoły',348);
 e('pb',720,1733,'PS','Zamknięte konsultacje','Pozostają odmowy i nagrania',348);
 e('pc',1195,1733,'PS','PiS pozostaje osobno','Spór o jawność ugód',348);
 for(const [j,p] of [...'abc'].entries()){
  const x=245+475*j;
  l('z'+p+'.r','p'+p+'.r','Nie',{x:x+197,at:[x+197,1502]});
  if(p!=='c')l('o'+p+'.l','w.t','',{via:[[x-196,1578],[x-196,1822],[720,1822]]});
  l('p'+p,'w','',{y:1822});
 }
 q('w',720,1926,'Trzynastu','podpisuje wniosek?',390);
 h('war',262,1930,'PS','29 i 30 X · Warunki',['Trzeba przyjąć wzajemne gwarancje.','Pomaga deklaracja trzynastu.','Bez niej liczy się też sprostowanie.'],407);
 h('pal',1178,1930,'PdR','Wejście do PdR',['Wspólne wystąpienie, poufność ugód','i patronat Pałacu. Po wejściu do PdR','trzynastu nie poprze KO.'],405);
 b('plus',394,2115,'PS','13 głosów dla kandydatki','Sto dni lub jawne podpisy',375);l('w','plus','Tak',{y:2030});
 b('minus',1046,2115,'N','Bez poparcia trzynastu','KO szuka innych partnerów',375);l('w','minus','Nie',{y:2030});
 return end();
}
function prawica(){
 const {box:b,event:e,note:h,gate:q,line:l,end}=sheet(3,'KKP i Konfederacja','KKP','Po rozłamie Konfederacji narodowcy zawsze łączą się z Braunem. Dopiero pod rządami Wolskiego możliwy jest późniejszy rozpad Unii.');
 b('k',370,142,'KKP','KKP · Grzegorz Braun','52 posłów',345);
 b('f',1070,142,'KF','Konfederacja · 56 posłów','Bosak 26  ·  Mentzen 30',345);
 q('sie',720,280,date('cech')+' · Siedlce','Uznanie wyniku?',360);
 l('k','sie','',{y:206});l('f','sie','',{y:206});
 e('a',350,418,'RN','Narodowcy zyskują trzy cechy','27 delegatów w Izbie',362);
 e('b',1090,418,'NN','Powtórka wyborów','18 delegatów narodowców',362);
 l('sie.l','a','Tak');l('sie.r','b','Nie');
 q('may',350,580,'Składki lub','głosy delegatów?',378);l('a','may');
 h('help',1090,572,'NN','14 III i 22 IV',['Wystarczy dobrowolność składek','albo głos każdego delegata','zamiast jednej karty na organizację.'],402);
 b('un',350,761,'UN','12 V · Unia Narodowa','KKP i Ruch Narodowy · 78',343);l('may','un','Tak',{at:[350,658]});
 b('nn',719,761,'NN','Nowa Nadzieja','Mentzen · 30',270);l('may','nn','Rozłam',{y:684});
 b('kf',1090,761,'KF','Wspólna Konfederacja','KKP pozostaje osobno',356);
 l('may.r','kf','Nie',{via:[[814,580],[814,677],[1090,677]],at:[692,580]});l('b.r','kf.r','',{x:1345});
 e('bos',371,920,'RN','Bosak · 21 deklaracji','14 działaczy Izby i 7 związkowców',371);
 e('wol',1069,920,'PdR','Wolski · 21 deklaracji','14 z Polski 2050 i 7 związkowców',371);
 l('un','bos','',{y:850});l('kf','wol','',{y:850});
 l('un','wol','',{y:850});l('kf','bos','',{y:850});
 q('vl',720,1060,'27 VI · PSL','i 190 głosów?',355);l('bos','vl','',{y:976});l('wol','vl','',{y:976});
 h('le',244,1070,'RN','Poparcie Bosaka',['Akta Senatu oraz dymisja lub protokoły.','Do tego wynik w Siedlcach, głosy','delegatów lub własne wysłuchanie.'],409);
 h('pr',1196,1070,'PdR','Poparcie Wolskiego',['Ugody z gminami i antena Pałacu.','Przy dwóch kandydatach decyduje','jedna umowa z ludowcami.'],407);
 b('ba',220,1262,'KKP','A · Grzegorz Braun','Premier zachowuje urząd',345);
 b('bb',720,1262,'RN','B · Krzysztof Bosak','Premier zmienia konsultacje',345);
 b('bc',1220,1262,'PdR','C · Jan Wolski','7 związkowców tworzy PdR',345);
 l('vl','ba','Brak 231',{y:1190});l('vl','bb','Bosak');l('vl','bc','Wolski',{y:1190});
 q('poll',220,1431,'Sondaż < 6,5%','lub rewizja z aktami?',353);l('ba','poll');
 e('neg',220,1588,'KKP','Rozmowy z 14 posłami','Warunek zachowania biura',324);l('poll','neg','Tak');
 b('noAid',220,1764,'N','Działacze przy Braunie','14 posłów odmawia rozmów',318);l('poll.r','noAid.r','Nie',{x:401,at:[401,1508]});
 h('pollnote',220,1934,'KKP','19 IX · Gwarancje rządowe',['Słaby sondaż otwiera drogę','do rozmów nawet bez rewizji','mandatów i protokołów.'],345);
 q('unB',720,1424,'Unia powstała','w maju?',331);l('bb','unB');
 q('bra',555,1613,'Komisja i','tajne odmowy?',286);q('men',881,1613,'Blokada i','tajne odmowy?',286);
 l('unB','bra','Tak',{y:1518});l('unB','men','Nie',{y:1518});
 e('bg',555,1770,'KKP','Braun przejmuje Unię','Bez umowy z cechami',290);
 e('mg',881,1770,'UN','Wrześniowy rozłam','Narodowcy do KKP',290);
 l('bra','bg','Tak');l('men','mg','Tak');
 b('bosU',555,1927,'UN','Bosak utrzymuje Unię','Także przy umowie z cechami',292);
 b('bosK',881,1927,'KF','Wspólny klub','Ustępstwa dla Mentzena',281);
 l('bra.r','bosU.r','Nie',{x:714,at:[714,1694]});l('men.r','bosK.r','Nie',{x:1033,at:[1033,1694]});
 q('unC',1220,1431,'Unia i majowe','protokoły?',321);l('bc','unC');
 b('unchanged',1220,1576,'N','Bez zmian w klubach','Dotychczasowy podział',300);l('unC','unchanged','Nie');
 e('break',1220,1700,'KKP','12 IX · Rozpad Unii','KKP zachowuje 45 posłów',302);
 l('unC.r','break.r','Tak',{x:1399,at:[1399,1502]});
 q('unity',1220,1844,'Wspólne','wystąpienie?',304);l('break','unity');
 b('pd',1220,1998,'PdR','Narodowcy w PdR','26 kolejnych mandatów',302);l('unity','pd','Tak');
 b('rn',1220,2116,'RN','Ruch Narodowy','26 posłów osobno',302);l('unity.r','rn.r','Nie',{x:1399,at:[1399,1931]});
 h('stable',721,2111,'UN','Kierownictwo i urząd premiera',['Po utracie przywództwa w Unii Bosak pozostaje premierem.','Po rozłamie Mentzen negocjuje osobno. Bez majowych','protokołów Wolski nie rozbije Unii Narodowej.'],592);
 b('end',220,2116,'KKP','Oferta na sto dni','Biuro Izby i dyskrecja',327);
 l('neg.l','end.l','',{x:31});
 return end();
}
function centrum(){
 const {box:b,event:e,note:h,gate:q,line:l,band,end}=sheet(4,'Polska 2050 i PSL','PL','Trzecia Droga jest federacją. Polska 2050 i PSL zachowują własne kluby. Dopiero przyjęcie liberałów zmienia skład klubu Polski 2050.');
 band(22,102,718,2078,'PL','POLSKA 2050  /  KOŁA I WOLONTARIUSZE');
 band(764,102,654,2078,'PSL','POLSKIE STRONNICTWO LUDOWE');
 b('pl',381,217,'PL','Polska 2050','14 posłów',313);b('psl',1091,217,'PSL','PSL','20 posłów',313);
 q('biura',381,368,'19 XII · Biura','powiatowe?',340);l('pl','biura');
 e('tak',204,521,'PL','Wspólne dyżury','Możliwe przejęcie skarg',281);
 e('nie',554,521,'N','Kancelaria KO','Brak wspólnej sieci',278);
 l('biura','tak','Tak',{y:451});l('biura','nie','Nie',{y:451});
 q('poufne',204,670,'Zachowana','poufność?',295);l('tak','poufne');
 e('akta',554,805,'PL','2 VII · Dyżury biur','Możliwa odbudowa sieci',283);l('nie','akta');l('poufne.r','akta.l','Nie',{x:382,at:[382,735]});
 q('lib',204,956,'Liberałowie','przyjęci w IV?',310);l('poufne','lib','Tak',{at:[204,793]});
 b('open',204,1112,'POt','Polska Otwarta','14 + 15 liberałów z KO',286);l('lib','open','Tak');
 e('alone',554,956,'PL','14 VII · Podział anteny','Samodzielnie lub z PSL',287);l('akta','alone');l('lib.r','alone.l','Nie');
 q('td',554,1112,'16 VII · Układ','z ludowcami?',302);l('alone','td');
 e('end',204,1251,'POt','Bez Trzeciej Drogi','Jawność umów i antena',286);l('open','end');
 b('joint',554,1251,'PL','Trzecia Droga','Polska 2050 · 14',286);l('td','joint','Tak');
 q('sieci',204,1431,'Własna sieć','lub antena?',300);
 l('td.l','sieci.l','Nie',{via:[[381,1112],[381,1326],[39,1326],[39,1431]],at:[381,1187]});
 b('own',204,1589,'PL','Samodzielna Polska 2050','14 mandatów',284);l('sieci','own','Tak');
 b('lost',554,1589,'N','Rozwiązanie klubu','14 niezrzeszonych',285);l('sieci.r','lost','Nie',{via:[[381,1431],[381,1505],[554,1505]],at:[459,1505]});
 e('patron',554,1431,'PL','12 IX · Zjazd PdR','Patronat zrywa federację',304);l('joint','patron');
 q('pdr',204,1750,'Patronat bez','własnej anteny?',310);l('own','pdr');
 b('absorbed',204,1904,'PdR','Przejście do PdR','14 dodatkowych głosów',289);l('pdr','absorbed','Tak');
 b('left',554,1904,'PL','Własny klub','W federacji lub osobno',287);
 l('pdr.r','left','Nie',{via:[[381,1750],[381,1835],[554,1835]],at:[468,1835]});
 e('single',554,1750,'N','Mandaty z okręgów','Po zgodę do powiatów',282);l('lost','single');
 l('patron.r','left.r','',{x:721});
 h('late',381,2071,'PL','16 IV · 13 VIII · 26 VIII   /   Liberałowie z KO',['Potrzebne są biura, własny klub, poufność i co najmniej ostrożne relacje.','Jeśli liberałowie dołączą w sierpniu, zrywają także odnowioną federację.','Gdy zabraknie warunków, piętnastu tworzy Wolnych Demokratów.'],656);
 q('rady',1091,368,'22 XII · Prawo','odmowy gmin?',337);l('psl','rady');
 e('rural',929,521,'PSL','Gwarancja rad','Możliwa prośba do PSL',265);
 e('solo',1251,521,'PSL','Własne rokowania','Zarząd negocjuje sam',265);
 l('rady','rural','Tak',{y:451});l('rady','solo','Nie',{y:451});
 q('what',1091,671,'Czerwiec','Czyja gwarancja?',352);l('rural','what','',{y:586});l('solo','what','',{y:586});
 b('local',929,824,'RN','Umowa z Bosakiem','Poręczenie miast',265);
 b('state',1251,824,'PdR','Umowa z Wolskim','Gwarancja państwa',265);
 l('what','local','Lokalna',{y:754});l('what','state','Krajowa',{y:754});
 e('brak',1091,957,'PSL','Brak porozumienia','Braun nadal premierem',315);
 l('what','brak','Odmowa',{at:[1091,873]});
 q('odnowa',1091,1112,date('td')+' · Powrót','Trzeciej Drogi?',347);
 l('brak','odnowa');l('local.l','odnowa.l','',{x:782});l('state.r','odnowa.r','',{x:1400});
 b('joint2',929,1251,'PSL','Trzecia Droga','PSL · 20',264);b('self',1251,1251,'PSL','Odrębne PSL','20 posłów',264);
 l('odnowa','joint2','Tak',{y:1190});l('odnowa','self','Nie',{y:1190});l('joint.r','joint2.l','Federacja');
 e('cena',929,1419,'PSL','28 VIII · Dwa zarządy','Wspólny termin wotum',274);l('joint2','cena');
 q('wolski',1091,1589,'Wrzesień','Rząd Wolskiego?',337);l('cena','wolski','',{y:1490});l('self','wolski','',{y:1490});
 q('list',1091,1750,'Zgoda na','wspólną listę?',337);l('wolski','list','Tak');
 b('pdrl',929,1904,'PdR','Lista z PdR','PSL głosuje osobno',264);b('psll',1251,1904,'PSL','Lista PSL','Własne warunki',264);
 l('list','pdrl','Tak',{y:1834});l('list','psll','Nie',{y:1834});l('wolski.r','psll.r','Nie',{x:1400,at:[1322,1589]});
 h('pslNote',1091,2071,'PSL','Warunki umów PSL',['Bez dziewięciu Morawieckiego żaden następca nie wygra.','Lista z Pałacem wymaga wspólnego wystąpienia','bez nadzoru wsi i bez wspólnej akcji sejmików.'],581);
 return end();
}
function lewica(){
 const {box:b,event:e,note:h,gate:q,line:l,band,end}=sheet(5,'Nowa Lewica i Razem','NL','Rozłam Zjednoczonej Lewicy przywraca Razem 14 mandatów. Piętnaścioro progresywistów pozostaje wówczas z dawną Nową Lewicą.');
 band(23,102,424,2077,'NL','NOWA LEWICA');
 band(993,102,424,2077,'R','RAZEM');
 band(469,640,502,1539,'ZL','');
 b('nl',235,220,'NL','Nowa Lewica','25 posłów',304);b('rz',1205,220,'R','Razem','14 posłów',304);
 h('intro',720,222,'ZL','Dwie oferty dla Razem',['Wspólny klub wymaga rady pracowników,','współpracy z załogami oraz co najmniej','rozmów KO z Nową Lewicą.'],465);
 e('city',235,362,'NL','8 II · Poradnie pracownicze','Skargi również na miasta KO',344);l('nl','city');
 e('jobs',1205,362,'R','19 II · Zarząd funduszu','Pracownicy albo eksperci',340);l('rz','jobs');
 q('deal',720,500,'28 VI · Wspólny','program załóg?',355);l('city','deal','',{y:419});l('jobs','deal','',{y:419});
 q('pp',1205,622,'Eksperci','i Rozwój Plus?',338);l('deal.r','pp','Nie');
 e('nl2',235,622,'NL','Bez wspólnego programu','Osobny klub Nowej Lewicy',344);l('deal.l','nl2','Nie');
 b('un',720,675,'ZL','Zjednoczona Lewica','25 + 14 = 39 głosów',502);l('deal','un','Tak',{at:[720,610]});
 b('pol',1205,785,'PP','Polska Pracująca','Razem i Rozwój Plus · 23',327);l('pp','pol','Tak');
 q('ko',235,820,'Odejście','progresywistów?',363);l('nl2','ko');
 b('pap',235,996,'PaP','Partia Postępu','25 + 15 z KO = 40',316);l('ko','pap','Tak');
 b('single',235,1160,'NL','Nowa Lewica','25 posłów',316);l('ko.l','single.l','Nie',{x:38,at:[38,907]});
 q('zm',720,853,'Progresywiści','poza KO?',342);l('un','zm');
 b('z54',720,1035,'ZL','Wspólny klub · 54','Z dysydentami z KO',320);l('zm','z54','Tak');
 e('am',720,1191,'ZL','1 X · Ustawa o amnestii','Załogi żądają wysłuchania',357);
 l('z54','am');l('zm.r','am.r','Nie · 39',{x:942,at:[942,965]});
 e('wykup',1205,947,'PP','8 VIII · Długi zakładów','Wykup lub odmowa',312);l('pol','wykup');
 q('dlugo',1205,1110,'21 X · Program','dla zakładów?',343);l('wykup','dlugo');
 b('long',1205,1265,'PP','Pełna kadencja','Gwarancje przemysłowe',308);l('dlugo','long','Trzy lata');
 b('short',1205,1410,'PP','Sto dni','Po zgodzie na wykup',308);l('dlugo.r','short.r','Długi',{x:1399,at:[1399,1194]});
 b('resolution',1205,1526,'PP','Głosowanie załóg','Oba terminy wotum',300);l('dlugo.l','resolution.l','Uchwała',{x:1030,at:[1061,1340]});
 e('singleR',1205,1642,'R','Osobne Razem','14 posłów',325);l('pp.l','singleR.l','Nie',{x:1008,at:[1008,717]});
 e('hist',235,1327,'NL','25 IX · Archiwa Rudzkiego','Dawne SLD zabiega o amnestię',354);
 l('pap.r','hist.r','',{x:424});l('single','hist');
 q('la',235,1495,'Amnestia','i dostęp do akt?',343);l('hist','la');
 e('post',235,1660,'PaP','Zamknięcie przesłuchań','Rejestr do rąk skarżących',344);l('la','post','Tak');
 e('separate',235,1820,'NL','Odrębny program','25 lub 40 głosów',344);
 l('la.r','separate.r','Nie',{x:424,at:[424,1575]});l('post','separate');
 q('hear',720,1360,'Amnestia bez','wysłuchania?',352);l('am','hear');
 e('warning',720,1519,'ZL','10 XI · Ostatnie wysłuchanie','Oddać czas kandydatki?',368);l('hear','warning','Tak');
 q('out',720,1683,'Głos dla','podwykonawców?',383);l('warning','out');
 b('stay',720,1854,'ZL','Lewica pozostaje razem','39 albo 54 głosy',341);l('out','stay','Tak');
 l('hear.l','stay.l','Nie',{x:493,at:[493,1454]});
 e('split',720,2017,'ZL','12 XI · Ponowny rozłam','Każdy klub głosuje sam',345);l('out.r','split','Nie',{via:[[943,1683],[943,1947],[720,1947]],at:[943,1770]});
 b('back',235,2017,'NL','Nowa Lewica lub Partia Postępu','25 albo 40 głosów',360);
 b('backR',1205,2017,'R','Razem wychodzi z partii','Odzyskuje 14 głosów',333);
 l('split.l','back.r');l('split.r','backR.l');
 h('neg',1205,1825,'R','14 XI · Ponowne rozmowy',['Tylko po sprzeciwie KO wobec','amnestii, bez złamanej obietnicy','dla załóg i przy dobrych relacjach.'],357);

 return end();
}
const file=path.join(path.dirname(output),'31-Drogi-X.html');
function build(){
 const sheets=[ko(),pis(),prawica(),centrum(),lewica()];
 const html=`<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Drogi partii · Trzynaście głosów · X</title>
<style>
@page{size:1440px 2280px;margin:0}
body{margin:0;background:#101010;color:#efeee9;font:17px Georgia,serif}
nav{display:flex;justify-content:center;flex-wrap:wrap;gap:12px 28px;padding:18px}
a{color:#eac484;text-underline-offset:4px}
section{max-width:1440px;margin:0 auto 15px;overflow-x:auto}
svg{display:block;width:100%;height:auto;min-width:1024px}
@media print{body{print-color-adjust:exact;-webkit-print-color-adjust:exact}nav{display:none}section{break-after:page;margin:0;width:1440px;height:2280px;overflow:visible}section:last-child{break-after:auto}}
</style></head><body>
<nav><a href="30-Rok-X.html#start">Rozegraj</a><a href="31-Drogi-X.pdf">Pobierz PDF</a><a href="31-Warunki-X.html">Warunki przemian</a><a href="32-Raport-X.html">Porównanie z IX</a></nav>
<main>${sheets.map((svg,i)=>'<section id="plansza-'+(i+1)+'">'+svg+'</section>').join('\n')}</main></body></html>`;
 fs.writeFileSync(file,html);
}
module.exports=build;
if(require.main===module)build();
