const photos27={
 bosak:[33,'Krzysztof Bosak'],czarzasty:[58,'Włodzimierz Czarzasty'],holownia:[133,'Szymon Hołownia'],
 kaczynski:[148,'Jarosław Kaczyński'],'kosiniak-kamysz':[174,'Władysław Kosiniak-Kamysz'],mentzen:[241,'Sławomir Mentzen'],
 morawiecki:[246,'Mateusz Morawiecki'],zandberg:[442,'Adrian Zandberg']
};
function photoCredits(){
 return '<p>Sejm RP, X kadencja · Portrety poselskie</p><p>'+Object.values(photos27).map(([id,name])=>
  '<a href="https://api.sejm.gov.pl/sejm/term10/MP/'+id+'/photo">'+name+'</a>').join(' · ')+'</p>';
}
function extraCredits(){
 return '<p>Archiwum projektu · Grzegorz Braun, Karol Nawrocki, Pałac Prezydencki i konferencja Konfederacji. </p><p>Jan Wolski jest postacią fikcyjną. Zdjęcie ilustracyjne · <a href="https://www.pexels.com/photo/an-elderly-man-in-blue-suit-wearing-eyeglasses-7366187/">Afshin Aliabadi, Pexels</a>.</p>'+
 '<p>Kancelaria Prezydenta RP · <a href="https://www.prezydent.pl/aktualnosci/wydarzenia/zaprzysiezenie-prezydenta-rp-karola-nawrockiego-,104583">Zaprzysiężenie Karola Nawrockiego, 6 sierpnia 2025</a> · Marek Borawski i Mikołaj Bujak, KPRP.</p>'+
 '<p>Kancelaria Senatu · <a href="https://www.senat.gov.pl/sklad/senatorowie/senator,1063,11,malgorzata-kidawa-blonska.html">Małgorzata Kidawa-Błońska</a> · <a href="https://www.senat.gov.pl/aktualnoscilista/marszalek-i-prezydium/art,15888,malgorzata-kidawa-blonska-marszalkiem-senatu-rp-xi-kadencji.html">Wybór marszałek</a>, fot. Łukasz Kamiński.</p>';
}
const portraits={
 bra:['Grzegorz Braun','braun.webp'],bos:['Krzysztof Bosak','sejm-bosak.jpg'],men:['Sławomir Mentzen','sejm-mentzen.jpg'],
 prezydent:['Karol Nawrocki','nawrocki.webp'],prez:['Jarosław Kaczyński','sejm-kaczynski.jpg'],mor:['Mateusz Morawiecki','sejm-morawiecki.jpg'],
 pl:['Szymon Hołownia','sejm-holownia.jpg'],psl:['Władysław Kosiniak-Kamysz','sejm-kosiniak-kamysz.jpg'],
 raz:['Adrian Zandberg','sejm-zandberg.jpg'],nl:['Włodzimierz Czarzasty','sejm-czarzasty.jpg'],
 tusk:['Donald Tusk','tusk.jpg'],trzask:['Rafał Trzaskowski','trzaskowski.jpg'],ko:['Małgorzata Kidawa-Błońska','kidawa.jpg'],
 wolski:['Jan Wolski','jan-wolski.jpg']
};
function photo28(k){
 const [name,file]=portraits[k];
 return '<img src="fotografie/'+file+'" alt="'+name+'">';
}
function illustration(s){
 const f=s.f,id=calendar[s.i].id;
 const doc={
  jasna:['jasna-gora','Jasna Góra, klasztor w Częstochowie, 2024'],sale:['brama','Historyczna brama nr 2 Stoczni Gdańskiej, 2014'],trasa:['marsz','Marsz 4 czerwca w Warszawie w 2023 roku'],tuskMowi:['tusk-cabinet','Rząd Donalda Tuska w 2023 roku'],noc:['sejm-wiejska','Gmach Sejmu'],ostatniaNoc:['senat','Małgorzata Kidawa-Błońska w Senacie'],wotum:['sejm-chamber','Sala posiedzeń Sejmu'],odpowiedzPalacu:['palac','Pałac Prezydencki'],
  porzadek:['grzegorz-braun','Grzegorz Braun'],kongres:['zaprzysiezenie','Karol Nawrocki podczas zaprzysiężenia w Sejmie w 2025 roku'],
  konfa:['konf','Wspólna konferencja liderów Konfederacji'],majPalac:['nawrocki','Karol Nawrocki w Sejmie'],
  przerwa:['sejm-wiejska','Gmach Sejmu'],kandydatka:['senat','Małgorzata Kidawa-Błońska po wyborze na marszałka Senatu'],
  radaC:['palac','Pałac Prezydencki'],latoC:['prezydent','Karol Nawrocki w Sejmie'],final:['sejm-chamber','Sala posiedzeń Sejmu']
 }[id];
 if(doc)return '<img class="docPhoto" src="fotografie/'+doc[0]+'.jpg" alt="'+doc[1]+'">';
 const k={
  terminy:'bra',umowaUE:'men',europa:f.A?'bra':f.B?'bos':'wolski',radomA:'bra',radomB:'bos',radomC:'prezydent',programPP:'mor',programZL:'nl',programNL:'raz',sieciC:'prezydent',zjazdB:f.braunGora?'bra':'men',regionyTrz:'trzask',regionyRO:'tusk',ostatniaA:'bra',ostatniaB:'bos',ostatniaC:'prezydent',warunek:'prez',zaproszenie:'prezydent',izba:'bra',miasta:'trzask',lokale:'pl',gminy:'psl',godzina:'bos',
  kolejarze:'bra',podwykonawcy:'raz',zastepca:f.rotacja?'pl':null,przemysl:'bra',rada:'nl',ugody:'prezydent',
  mor:'mor',skladka:'men',antena:'prezydent',odpowiedz:'bra',archiwum:'bos',radaGmin:'psl',regiony:'trzask',
  liczenie:'psl',sukcesja:f.B?'bos':f.C?'wolski':'bra',lewica:f.pp?'mor':'nl',latoA:'bra',latoB:'bos',
  mentzen:'men',lipiecA:'bra',lipiecB:'bos',lipiecC:'wolski',td:f.upadek?'pl':'psl',
  pis:'prez',oferta:'prezydent',prawica:f.C?'prezydent':f.braunGora?'bra':f.B?'bos':'prez',
  archiwa:'nl',prezydentMiasta:'trzask','ustrój':f.przywroc&&!f.sr?'trzask':'tusk',razem:'raz',
  odpowiedzOpozycji:f.B?'bos':f.C?'prezydent':'bra',terminK:'ko'
 }[id];
 return k?'<figure class="portrait27">'+photo28(k)+'</figure>':'';
}
