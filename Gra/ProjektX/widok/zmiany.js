const pair27=(()=>{
 const yes=demos.goals.decydujace13,no=demos.goals.przegrana13;
 if(!yes||!no)return null;
 return {start:yes.split(',poprawka13:')[0],yes,no};
})();
function compare27(){
 if(!pair27)return '';
 const result=(p)=>link('pokaz/'+p,readGame(p).s.final.total+' głosów →');
 return '<h2>Jedna decyzja, dwa wyniki</h2>'+para('W tym przebiegu zgodziliśmy się na wzajemne gwarancje. Zmieniliśmy tylko odpowiedź udzieloną związkowcom 29 października.')+
 '<p>'+link('umowa','Wróć do rozmowy z trzynastoma posłami →')+'</p>'+
 '<p>Wspólna deklaracja　'+result(pair27.yes)+'</p><p>Pierwszeństwo KO　'+result(pair27.no)+'</p>';
}
function changes(){
 return bookPage('Trzynaście głosów · X','<p>243 etapy w całym scenariuszu, 18 zakończeń i 32 osiągnięcia. Po czerwcu trzy rządy rozstrzygają tę samą skargę z Radomia. Do sporu o nominacje, dostęp do głosu i ugody wrócimy 11 listopada.</p><p><a href="31-Drogi-X.html">Drzewka partii</a>　<a href="32-Raport-X.html">Porównanie z IX</a></p><p>'+demoLink('jasna','Jasna Góra')+'　'+demoLink('noc','Noc długich negocjacji')+'　'+demoLink('europa','Spór o Europę')+'　'+demoLink('marsz','11 listopada')+'</p>'+para('Kto może zatrzymać zamówienia rządu? Dlaczego prezydent wysłał drugi formularz? Odpowiedzi przyniosą pierwsze cztery dni po przysiędze.')+
 '<p>'+link('wybory','Wyniki 2027 →')+'　'+link('prolog1','Przysięga →')+'　'+demoLink('izba','Izba Wspólnot')+'</p>'+
 '<h2>Izba Wspólnot</h2><p>'+demoLink('zjazd','22 kwietnia · Regulamin Kongresu')+'　'+demoLink('kongres','3 maja · Wyniki wyborów')+'</p><h2>Trzy rządy</h2>'+para('Po prawej widać otoczenie premiera. Po lewej możesz przełączać się między partią i relacjami a sondażami i składem Sejmu.')+
 '<p>'+demoLink('lipiecA','Braun')+'　'+demoLink('lipiecB','Bosak')+'　'+demoLink('lipiecC','Wolski i Nawrocki')+'</p>'+
 '<h2>Po głosowaniu</h2>'+para('Losy partii pokazują, dokąd przeszli posłowie każdego z ośmiu klubów. W budżecie można gromadzić składki bez górnej granicy.')+
 '<p>'+link('losy','Zobacz losy partii w przykładowym finale →')+'</p>'+compare27());
}
