function forecastHtml(v){
 return '<table><thead><tr><th>Delegacja</th><th>Za</th><th>Warunek</th></tr></thead><tbody>'+v.votes.map(w=>'<tr><td>'+ink(w.u)+' · '+w.n+'</td><td>'+(w.yes?w.n:'—')+'</td><td>'+paint(w.reason)+'</td></tr>').join('')+'</tbody></table>';
}

function historyLinks(journal){
 return details('Wróć do wcześniejszej decyzji',journal.map(([url,id,text])=>'<p>'+link('gra/'+url,id+'　'+paint(text))+'</p>').join(''));
}

function sources(){
 return '<article class="book wide"><h1>Źródła</h1>'+para('Wybory, decyzje partii, Adam Rudzki, Jan Wolski i wydarzenia lat 2027–2028 są fikcją. Archiwalne zdjęcia ilustrują postacie i miejsca. Fragmenty przysięgi tworzą pełną rotę z dodatkiem religijnym.')+
 musicCredits()+'<h2>Wybory do Sejmu</h2><p>Wyniki 2027 są fikcyjne. Dane porównawcze pochodzą z <a href="https://cdn.osce.org/sites/default/files/f/documents/8/f/567040.pdf#page=38">raportu OBWE o wyborach w 2023 r.</a></p><p>Wykres wykorzystuje <a href="https://d3js.org/">D3</a> oraz d3-parliament Geoffreya Brossarda w wersji z Dynamic Social Democracy.</p>'+ '<h2>Cytaty i dokumenty</h2><p><a href="https://www.senat.gov.pl/o-senacie/wybrane-akty-prawne/konstytucja/">Konstytucja RP, art. 151</a></p><h2>Doradcy</h2><p>Role doradców i przypisane im decyzje są fikcyjne. Portrety pokazujemy w kadrach w odcieniach szarości.</p><p><a href="https://www.europarl.europa.eu/meps/en/23781/JANUSZ_LEWANDOWSKI/home">Janusz Lewandowski</a> · © Unia Europejska, Parlament Europejski</p><p><a href="https://commons.wikimedia.org/wiki/File:Barbara_Nowacka_3.jpg">Barbara Nowacka</a> · Tomasz Leśniowski · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></p><p><a href="https://commons.wikimedia.org/wiki/File:Min._Radosław_Sikorski_2024_(cropped).jpg">Radosław Sikorski</a> · MSZ RP · Gov.pl · <a href="https://creativecommons.org/licenses/by/3.0/pl/">CC BY 3.0 PL</a></p><p><a href="https://commons.wikimedia.org/wiki/File:Rafal_Trzaskowski_2020_Bytom.jpg">Rafał Trzaskowski</a> · Adrian Tync · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></p><h2>Zdjęcia</h2>'+photoCredits()+extraCredits()+
 [...new Set(opening.map(o=>o[0].match(/<figcaption>(.*?)<\/figcaption>/)[1]))].map(t=>'<p>'+t+'</p>').join('')+'</article>';
}
