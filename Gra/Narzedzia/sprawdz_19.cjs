// Próba warunków z 19-Rok.html. Kluby głosują tu w pierwotnych składach.
const assert = require('node:assert/strict')
const takNie = [false, true]
function czerwiec({trwaly, siedlce, palac, jawnie, odpis, fundusz, antena}) {
  const minister = 218 + 12 + Number(!trwaly || siedlce)
  const akta = minister === 231
  const mandat = trwaly && akta
  const blokada = jawnie && !(fundusz && akta)
  const pis = 134 - (blokada ? 12 : 0)
  const bosak = siedlce && odpis && akta && pis + 56 + 20 + 21 >= 231
  const nawrocki = palac && antena === 'ugoda' && pis + 56 + 20 + 14 + 7 >= 231
  const rzad = bosak && (!nawrocki || mandat) ? 'Bosak' : nawrocki ? 'Nawrocki' : 'Braun'
  return {rzad, mandat, minister, blokada, zbieg: bosak && nawrocki}
}
function jesien({rzad, mandat}, {siedlce, antena}, pierwsza, druga) {
  // true oznacza pierwszą z dwóch odpowiedzi na danej karcie.
  switch (rzad) {
    case 'Braun': return pierwsza || (druga && (siedlce || antena === 'lista'))
    case 'Bosak': return pierwsza || !druga
    case 'Nawrocki': return druga ? pierwsza || mandat : !pierwsza
    default: throw Error(rzad)
  }
}
function* wiosna() {
  for (const trwaly of takNie)
  for (const siedlce of takNie)
  for (const palac of takNie)
  for (const jawnie of takNie)
  for (const odpis of (trwaly && !siedlce ? [false] : takNie))
  for (const fundusz of takNie)
  for (const antena of ['ugoda','ulica',...(palac ? [] : ['lista'])])
    yield {trwaly, siedlce, palac, jawnie, odpis, fundusz, antena}
}
const wyniki = Object.fromEntries(['Braun','Bosak','Nawrocki'].map(rzad => [rzad, {czerwiec:0, wygrana:0, porazka:0}]))
const remis = new Set()
let swiadek = false
for (const stan of wiosna()) {
  const wynik = czerwiec(stan)
  const {rzad, blokada, zbieg, mandat} = wynik
  const licznik = wyniki[rzad]
  licznik.czerwiec++
  if (blokada) assert.equal(rzad, 'Braun')
  if (zbieg) remis.add(rzad)
  for (const pierwsza of takNie)
  for (const druga of takNie)
  for (const gwarancja of takNie) {
    const trzynastu = jesien(wynik, stan, pierwsza, druga)
    if (rzad === 'Nawrocki' && mandat && !pierwsza && druga && trzynastu) swiadek = true
    const brak = gwarancja ? 0 : rzad === 'Bosak' ? 14 : 20
    const glosy = 145 + 25 + 14 + 20 + 14 - brak + (trzynastu ? 13 : 0)
    assert.equal(glosy >= 231, gwarancja && trzynastu)
    licznik[glosy >= 231 ? 'wygrana' : 'porazka']++
  }
}
assert(swiadek, 'Brakuje drogi przez świadectwo delegatki u Nawrockiego')
assert.deepEqual(remis, new Set(['Bosak','Nawrocki']))
for (const w of Object.values(wyniki)) assert(w.wygrana && w.porazka)
console.table(wyniki)
