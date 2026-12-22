const saveKey='braunov.alpha.v1';
let temporary='';
function decodeSave(hash){
 if(/^prolog[1-6]$/.test(hash))return 'Przysięga · '+hash.at(-1)+' z 6';
 if(!/^gra(?:\/[0-2lpksLPKSabcd~-]{0,71})?$/.test(hash))return '';
 const path=hash.slice(4),result=readGame(path.replace(/(~)[lpks]$/,'$1'));
 if(!result)return '';
 const s=result.s;
 if(s.end)return 'Epilog · '+endings[s.end][0];
 return (s.meeting?'Narada po turze ':'Tura ')+s.t+' · '+at(s).date;
}
function remember(hash){
 temporary=hash;
 try{localStorage.setItem(saveKey,hash);return true}catch{return false}
}
function lastGame(){
 let hash=temporary;
 try{hash=hash||localStorage.getItem(saveKey)||''}catch{}
 const label=decodeSave(hash);
 return label?{hash,label}:null;
}
function front(){
 const save=lastGame();
 return panel('<img class="cover" src="fotografie/sejm-chamber.jpg" alt="Sala posiedzeń Sejmu"><div class="lead">'+
 caps('13 grudnia 2027 – 13 grudnia 2028')+'<h1>Trzynaście głosów</h1>'+
 para('Cztery lata temu PiS zajęło pierwsze miejsce, a my utworzyliśmy rząd. Tym razem pierwsze miejsce przypadło nam.')+
 para('Nawet z głosami Razem mamy 218 mandatów. Prawica ma 242.')+
 '<div class="actions">'+(save?link(save.hash,'Kontynuuj<br><small>'+escape(save.label)+'</small>')+link('nowa','Nowa gra'):link('prolog1','Rozpocznij grę')+link('pomoc','Jak grać'))+'</div>'+
 '<p class="tiny">24 tury　·　47 decyzji　·　23 narady</p></div>','front');
}
function confirmNew(){
 const save=lastGame();
 if(!save)return front();
 return panel('<h1>Nowa gra</h1>'+para('Rozpoczęcie kampanii zastąpi ostatni zapis. Jeśli chcesz go zachować, otwórz go i dodaj stronę do zakładek.')+
 '<div class="actions">'+link(save.hash,'Wróć do gry')+link('prolog1','Zastąp zapis i rozpocznij')+'</div>','scene wide');
}
function help(){
 const save=lastGame();
 return panel(caps('Koalicja Obywatelska')+'<h1>Jak grać</h1>'+
 para('Kierujesz KO w opozycji. Za rok Sejm zagłosuje nad zmianą rządu. Potrzebujesz 231 głosów za wspólną kandydatką. Na początek brakuje nam trzynastu.')+
 '<h2>Wydarzenia</h2>'+para('Klikaj kolejne słowa przysięgi, żeby przejść przez prolog. Później wybieraj stanowisko partii. Obserwuj relacje z innymi klubami. Nawet jeśli premier się zmieni, do głosowania w grudniu pozostajemy w opozycji.')+
 '<h2>Frakcje i doradcy</h2>'+para('Po każdej turze oprócz ostatniej możesz zlecić jedno zadanie albo pominąć naradę. Doradca wróci po dwóch kolejnych naradach. Jeśli jego frakcja odejdzie z KO, stracisz także doradcę i jego poręczenie.')+
 '<h2>Zapis gry</h2>'+para('W tym samym oknie możesz wrócić do menu, klikając tytuł gry. Przeglądarka zapamiętuje ostatni krok. Cofnięcie decyzji też zmienia zapis. Aby zachować kilka dróg, dodaj wybrane momenty do zakładek.')+
 '<div class="actions">'+(save?link(save.hash,'Wróć do gry'):link('prolog1','Rozpocznij grę'))+link('start','Menu główne')+'</div>','scene wide intro');
}
