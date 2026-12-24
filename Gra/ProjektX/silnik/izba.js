// Wybory pośrednie. Każda organizacja wysyła co najmniej jednego delegata.
// Układ wyjściowy opisuje 72 organizacje przed rozstrzygnięciem sporów.
const communityLists=[
 ['rzad','Lista Brauna','#efb845',21,52],
 ['narodowi','Narodowcy Bosaka','#51b698',5,18],
 ['cechy','Wolne cechy','#72c7ef',7,14],
 ['gminy','Samorządowcy','#bcabf3',18,32],
 ['zwiazki','Związki niezależne','#ed8086',21,28]
];
const bureauSize=15;
function communityElection(f){
 const lists=communityLists.map(([id,name,color,org,delegates])=>({id,name,color,org,delegates}));
 const byId=Object.fromEntries(lists.map(row=>[row.id,row]));
 const changes=[];
 function move(from,to,n,d,why){
  byId[from].org-=n;byId[from].delegates-=d;
  byId[to].org+=n;byId[to].delegates+=d;
  changes.push({to,n,d,why});
 }
 if(f.miasta)move('rzad','gminy',2,4,'Po grudniowej zgodzie KO dwie rady miast wystawiły własną reprezentację.');
 if(f.gminy)move('rzad','gminy',2,4,'Prawo odmowy wspólnych wydatków przekonało wójtów do listy miast.');
 if(f.zalogi)move('rzad','zwiazki',3,6,'Po wysłuchaniu podwykonawców trzy związki wybrały niezależnych delegatów.');
 else if(f.inspekcja)move('rzad','zwiazki',1,2,'Po kontroli rozliczeń jeden związek odwołał obu kandydatów ministra.');
 if(f.cech)move('cechy','narodowi',3,9,'Za przykładem Siedlec trzy duże cechy uznały zwycięstwo narodowców.');
 if(f.wolnosc)move('rzad','cechy',1,3,'Obietnica dobrowolnych składek przeciągnęła jeden cech na stronę Mentzena.');
 const delegates=lists.reduce((a,x)=>a+x.delegates,0);
 const org=lists.reduce((a,x)=>a+x.org,0);
 const ballot=f.zjazd?'delegates':'org',total=ballot==='delegates'?delegates:org;
 // Metoda największych reszt. Przy remisie pierwszeństwo ma liczniejsza delegacja.
 const remainder=x=>(x[ballot]*bureauSize)%total;
 let free=bureauSize;
 for(const x of lists){x.bureau=Math.floor(x[ballot]*bureauSize/total);free-=x.bureau}
 const order=[...lists].sort((a,b)=>remainder(b)-remainder(a)||b.delegates-a.delegates||b.org-a.org);
 for(const x of order.slice(0,free))x.bureau++;
 const allies=byId.rzad.bureau+byId.narodowi.bureau;
 const need=Math.floor(bureauSize/2)+1;
 return {lists,delegates,org,ballot,allies,need,changes};
}
function congressText(f,s){
 const {allies,need,ballot}=s.izba;
 const deficit=need-allies;
 return [
  ballot==='delegates'?'W kwietniu poparliśmy zasadę „jeden delegat, jeden głos”. Sam cech z Siedlec oddał dziś trzy głosy.':'W kwietniu poparliśmy równe prawo głosu organizacji. Trzej delegaci z Siedlec dostali do spółki jedną kartę.',
  '?Kto rozstrzygnie pierwsze głosowanie?',
  'O osiemnastej Karol Nawrocki zamknął Kongres Narodu. Gdy prezydent opuszczał salę, na stołach leżały już kartki z nowym porządkiem obrad. Pierwsze posiedzenie Izby Wspólnot miało się rozpocząć o osiemnastej piętnaście.',
  deficit<=0?'Braun i Bosak mają w prezydium '+allies+' głosów. Do odrzucenia projektu wystarczy '+need+'. Premier oddał narodowcom prowadzenie pierwszego posiedzenia.':
   'Do większości w prezydium Braunowi i Bosakowi '+(deficit===1?'brakuje jednego głosu.':'brakuje '+deficit+' głosów.')+' Przedstawiciele małych związków zgodzili się poprzeć pierwszą uchwałę pod warunkiem, że odtąd każde głosowanie będzie imienne i jawne. Premier przystał na ich warunek.',
  '?Co uchwaliła Izba?',
  'Prezydium sprzeciwiło się dotacjom dla gmin, które nie przysłały delegatów. Braun zdjął projekt z porządku obrad rządu. Nasza marszałkini Senatu poprosiła o numer druku sejmowego.',
  'Numeru nie było. Projekt nigdy nie trafił do Sejmu.'
 ];
}
