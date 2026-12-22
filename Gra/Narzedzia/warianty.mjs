// node Gra/Narzedzia/warianty.mjs "ścieżka do MP3" "katalog wyjściowy" [--demo]
// node Gra/Narzedzia/warianty.mjs --podglad "Mockupy/Podglad"
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';

const [, , music, destination] = process.argv;
const preview = music === '--podglad';
if (!music || !destination) throw Error('Podaj plik MP3 i katalog wyjściowy.');
const read = name => readFileSync(new URL(name === 'warianty.css' ? name : '../Scenariusz/' + name, import.meta.url));
const template = read('Przysiega.html').toString();
const style = read('warianty.css').toString();
const sound = preview ? '' : readFileSync(music).toString('base64');
const seats = [
  ['KO',145,'ko'], ['PiS',134,'pis'], ['Konfederacja',56,'konf'],
  ['Konfederacja Korony Polskiej',52,'kkp'], ['Nowa Lewica',25,'nl'], ['PSL',20,'psl'],
  ['Polska 2050',14,'pl'], ['Razem',14,'razem']
];
const parliament = `<aside class="seats">
  <h2>Władze RP</h2>
  <dl class="offices">
    <dt>Prezydent</dt>
    <dd>Karol Nawrocki <span class="independent">(bezpartyjny)</span></dd>
    <dt>Premier</dt>
    <dd aria-live="polite"><span class="during-oath">Trwa zaprzysiężenie</span><span class="after-oath">Grzegorz Braun <span class="kkp" title="Konfederacja Korony Polskiej">(KPP)</span></span></dd>
  </dl>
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
// Przykładowy stan KO w dniu zaprzysiężenia. Kolejność relacji jest niezależna od liczby mandatów.
const factions = [
  ['Liberałowie', 'spokojni', 'good'],
  ['Samorządowcy', 'niezadowoleni', 'bad'],
  ['Progresywiści', 'zaniepokojeni', 'caution'],
  ['Konserwatyści', 'spokojni', 'good']
];
const relations = [
  ['nl', 'dobre', 'good'], ['psl', 'napięte', 'caution'],
  ['pl', 'chłodne', 'caution'], ['razem', 'poprawne', 'neutral'],
  ['pis', 'wrogie', 'bad'], ['konf', 'wrogie', 'bad'], ['kkp', 'wrogie', 'bad']
];
const club = `<aside class="club" aria-label="Stan partii">
  <h2 class="calendar"><time datetime="2027-12">Grudzień 2027</time></h2>
  <div class="identity">
    <strong class="ko">Koalicja Obywatelska</strong>
    <span>W opozycji</span>
  </div>
  <dl class="offices">
    <dt>Przywództwo partii</dt>
    <dd>Donald Tusk</dd>
  </dl>
  <h2>Nastroje frakcji</h2>
  <dl class="reports">${factions.map(([name, mood, tone]) =>
    `<div><dt>${name}</dt><dd class="${tone}">${mood}</dd></div>`).join('')}
  </dl>
  <h2>Relacje z partiami</h2>
  <dl class="reports">${relations.map(([id, state, tone]) => {
    const [party] = seats.find(([, , code]) => code === id);
    const label = id === 'kkp' ? `<abbr title="${party}">KPP</abbr>` : party;
    return `<div><dt class="${id}">${label}</dt><dd class="${tone}">${state}</dd></div>`;
  }).join('')}
  </dl>
</aside>`;
const cards = [...template.matchAll(/<article [\s\S]*?<\/article>/g)];
if (!cards.length || cards.some(([card], i) => !card.includes('id="s' + (i + 1) + '"') ||
    (i + 1 < cards.length ? !card.includes('href="#s' + (i + 2) + '"') : card.includes('class="oath"')))) throw Error('Sprawdź strukturę sceny w Przysiega.html');
const story = cards.map(([card], index) => {
  const figure = card.match(/<figure>[\s\S]*?<\/figure>/)[0];
  const copy = card.match(/<div class="copy">([\s\S]*?)<\/div>/)[1].trim();
  const heading = index === 0 ? copy.match(/<h2>(.*?)<\/h2>/)[1] : 'Pierwszy tydzień';
  return `<article id="s${index+1}" tabindex="-1">
    <h1>${heading}</h1>
    ${figure}
    ${index === 0 ? copy.replace(/<h2>.*?<\/h2>/, '').trim() : copy}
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

// Obie sceny zachowują własne style. W demie przechodzimy między nimi bez przerywania muzyki.
function dodajWybory(html) {
  const path = new URL('../../Mockupy/Podglad/Wyniki-wyborow.html', import.meta.url);
  const page = readFileSync(path, 'utf8');
  const css = page.match(/<style>([\s\S]*?)<\/style>/)[1];
  const body = page.match(/<body>([\s\S]*?)<script>/)[1];
  const script = page.match(/<script>([\s\S]*?)<\/script>/)[1];
  if (!body.includes('href="Przysiega.html"') || !script.includes('function ekran(){'))
    throw Error('Sprawdź połączenie wyborów z przysięgą.');
  const route = `function ekran(){
  const scena = document.getElementById(location.hash.slice(1))?.matches('#przysiega article') === true;
  $('#wyborczy').media = scena ? 'not all' : 'all';
  $('#gabinet').media = scena ? 'all' : 'not all';
  $('#wybory').hidden = scena;
  $('#przysiega').hidden = !scena;
  if (scena) {
    koniec();
    $(location.hash).focus({preventScroll:true});
    window.scrollTo(0,0);
    return;
  }
  piano.pause();`;
  return html
    .replace('<style>', () => `<style id="wyborczy">${css}</style>\n<style id="gabinet" media="not all">`)
    .replace('<body class="gabinet">', () => `<body class="gabinet">
<div id="wybory">${body.replace('href="Przysiega.html"', 'href="#s1"')}</div>
<div id="przysiega" hidden>`)
    .replace('<audio ', '</div>\n<audio ')
    .replace('</body>', () => `<script>${script.replace('function ekran(){', () => route)}</script>\n</body>`);
}

for (const [index,[theme,name,left,right]] of variants.entries()) {
  if ((demo || preview) && theme !== 'gabinet') continue;
  const html = `<!doctype html>
<html lang="pl">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pierwszy tydzień · ${name}</title>
<style>${style}</style>
<body class="${theme}">
${theme === 'gazeta' ? '<header><b>Koalicja Obywatelska</b><time datetime="2027-12-13">Warszawa, 13 grudnia 2027</time></header>' : ''}
<div class="layout">${left}<main>${story}</main>${right}</div>
<footer>Historia alternatywna · <a href="https://commons.wikimedia.org/wiki/File:Sejm_Sala_Plenarna_AB.jpg">Sala posiedzeń · Andrzej Barabasz</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></footer>
${preview ? '' : `<audio id="piano" loop preload="auto" src="data:audio/mpeg;base64,${sound}"></audio>
<script>
const piano = document.getElementById('piano');
piano.volume = 0.35;
document.addEventListener('click', event => {
  if (piano.paused && event.target.closest('.oath')) piano.play().catch(() => {});
});
</script>`}
</body></html>`;
  if (preview) {
    writeFileSync(join(destination, 'Przysiega.html'), html);
    continue;
  }
  const source = demo ? dodajWybory(html) : html;
  const offline = source.replace(/fotografie\/[\w-]+\.jpg/g,
    file => 'data:image/jpeg;base64,' + read(file).toString('base64'));
  const filename = demo ? 'Pierwszy tydzień.html' : '0'+(index+1)+' - '+name+'.html';
  writeFileSync(join(destination, filename), offline);
}

