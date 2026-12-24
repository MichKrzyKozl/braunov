// Ocenę wyliczamy z bieżących wydarzeń. Nie zmienia ona przebiegu rozgrywki.
function decisiveInfluence(s){
 const f=s.f;
 const since=id=>s.i>=calendar.indexOf(scene(id));
 if(f.win){
  if(!f.ro&&!f.brakZgody&&!f.bezPaktu2)
   return [f.trzask?'trzask':'tusk','Od poparcia kierownictwa naszego klubu zależy utrzymanie rządu.'];
  return [];
 }
 if(!s.route){
  if(since('liczenie')&&(canBos(f)||canPal(f))){
   if(f.rp&&!f.przemysl)return ['mor','Bez dziewięciu posłów Rozwoju Plus nawet z poparciem PSL można zebrać najwyżej 222 głosy.'];
   return ['psl','Bez dwudziestu głosów PSL żaden z gotowych wariantów zmiany rządu nie uzyska większości.'];
  }
  if(!since('kongres')&&!f.rp)return ['prez','Braun potrzebuje głosów PiS, zanim zdobędzie własne zaplecze w Izbie.'];
  return [];
 }
 if(f.A){
  if(since('prawica')&&f.wetoBos&&!f.stopList)
   return ['bos','Bosak wywalczył dla delegatów prawo weta przy ustalaniu list.'];
  return [];
 }
 if(f.B){
  if(f.braunGora)return ['bra','Braun odzyskał kierownictwo Unii Narodowej. Premier stracił kontrolę nad własnym klubem.'];
  if(f.kolegium&&!since('prawica'))return ['men','Po umowie z Mentzenem kluby nie mogą już samodzielnie blokować wystąpień gości.'];
  return [];
 }
 if(f.C){
  if(!since('latoC'))return ['prezydent','Wolski objął urząd jako kandydat Pałacu. Od poparcia Nawrockiego zależy realizacja ugód z gminami.'];
  if(f.nadzor&&!since('prawica'))return ['psl','Gminy wiejskie wywalczyły połowę miejsc w radzie funduszu.'];
  if(party(s,'prez')==='PdR')return ['prezydent','Po wchłonięciu PiS prezydent kontroluje największy klub rządowy.'];
  if(s.end||(!f.nadzor&&!f.ujawniamy&&(!since('prawica')||f.patronat)))
   return ['prezydent','Wolski powierzył Pałacowi rozstrzyganie o pomocy dla zadłużonych gmin.'];
 }
 return [];
}
