// node Gra/Narzedzia/warianty.mjs "ścieżka do MP3" "katalog wyjściowy" [--demo]
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';

const [, , music, destination] = process.argv;
if (!music || !destination) throw Error('Podaj plik MP3 i katalog wyjściowy.');
const read = name => readFileSync(new URL(name === 'warianty.css' ? name : '../Scenariusz/' + name, import.meta.url));
const template = read('Przysiega.html').toString();
const style = read('warianty.css').toString();
const sound = readFileSync(music).toString('base64');
const seats = [
  ['KO',145,'ko'], ['PiS',134,'pis'], ['Konfederacja',56,'konf'],
  ['Korona',52,'kkp'], ['Nowa Lewica',25,'nl'], ['PSL',20,'psl'],
  ['Polska 2050',14,'pl'], ['Razem',14,'razem']
];
const parliament = `<aside class="seats">
  <h2>Sejm XI kadencji</h2>
  <div class="bar" aria-hidden="true">${seats.map(([,n,c]) =>
    `<span class="${c}" style="flex:${n}"></span>`).join('')}</div>
  <table><tbody>${seats.map(([party,n,c]) =>
    `<tr><td class="${c}">${party}</td><td>${n}</td></tr>`).join('')}</tbody>
  <tfoot><tr><td>Mandaty</td><td>460</td></tr></tfoot></table>
  <h2>Opozycja</h2>
  <p>Pięć klubów · 218 głosów</p>
  <p>Do większości brakuje <strong>13</strong>.</p>
</aside>`;
const club = `<aside class="club">
  <h2>Nasza partia</h2>
  <img src="fotografie/tusk.jpg" alt="Donald Tusk">
  <strong>Donald Tusk</strong>
  <small>Przewodniczący<br><span class="ko">Koalicji Obywatelskiej</span></small>
  <h2>Klub poselski</h2>
  <p>145 posłów</p>
  <p>Największy klub w Sejmie</p>
  <h2>Prezydent RP</h2>
  <p>Karol Nawrocki</p>
  <small><a href="${JSON.parse(read('07-Dwa-czwarte-czerwca.json')).photos.tusk[3]}">Portret · Gov.pl</a> · CC BY 3.0 PL</small>
</aside>`;
const cards = [...template.matchAll(/<article [\s\S]*?<\/article>/g)];
if (cards.length !== 9) throw Error('Sprawdź strukturę sceny w Przysiega.html');
const story = cards.map(([card], index) => {
  const figure = card.match(/<figure>[\s\S]*?<\/figure>/)[0];
  const copy = card.match(/<div class="copy">([\s\S]*?)<\/div>/)[1].trim();
  const heading = index === 0 ? 'Zaproszenie z Pałacu' : 'Pierwszy tydzień';
  return `<article id="s${index+1}" tabindex="-1">
    <h1>${heading}</h1>
    ${figure}
    ${copy.replace('<h2>Zaproszenie z Pałacu</h2>', '')}
  </article>`;
}).join('\n');
const variants = [
  ['gabinet','Gabinet',club,parliament],
  ['wybory','Wieczór wyborczy',parliament,club],
  ['gazeta','Dziennik', '', ''],
  ['kronika','Kronika',club,'']
];
mkdirSync(destination, {recursive:true});
const demo = process.argv.includes('--demo');
for (const [index,[theme,name,left,right]] of variants.entries()) {
  if (demo && theme !== 'gabinet') continue;
  const html = `<!doctype html>
<html lang="pl">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pierwszy tydzień · ${name}</title>
<style>${style}</style>
<body class="${theme}">
<header><b>Koalicja Obywatelska</b><time datetime="2027-12-13">Warszawa, 13 grudnia 2027</time></header>
<div class="layout">${left}<main>${story}</main>${right}</div>
<footer>Historia alternatywna · <a href="https://commons.wikimedia.org/wiki/File:Sejm_Sala_Plenarna_AB.jpg">Sala posiedzeń · Andrzej Barabasz</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></footer>
<audio id="piano" loop preload="auto" src="data:audio/mpeg;base64,${sound}"></audio>
<script>
const piano = document.getElementById('piano');
piano.volume = 0.35;
document.addEventListener('click', function begin(event) {
  if (!event.target.closest('.oath')) return;
  piano.play().then(() => document.removeEventListener('click',begin)).catch(() => {});
});
</script>
</body></html>`;
  const offline = html.replace(/fotografie\/[\w-]+\.jpg/g,
    file => 'data:image/jpeg;base64,' + read(file).toString('base64'));
  const filename = demo ? 'Pierwszy tydzień.html' : '0'+(index+1)+' - '+name+'.html';
  writeFileSync(join(destination, filename), offline);
}

