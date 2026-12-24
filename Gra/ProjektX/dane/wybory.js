// Dane scenariusza w setnych procentu. Liczebność klubów wynika z grup posłów w partie.js.
// Baseline z tabeli za 2023 z mockupu Wyniki-wyborow. Brak oznacza brak odrębnej listy.
const election2027=[
 // komitet, głosy, [głosy i mandaty listy w 2023]
 ['R',512],['NL',645,[861,26]],['KO',2874,[3070,157]],['PL',523],['PSL',594],
 ['PS',2636,[3538,194]],['KF',1098,[716,18]],['KKP',1013],['inni',105]
];
const seatOrder=['R','ZL','PP','NL','PaP','RO','KO','WD','POt','PL','SR','PSL','CH','N','RP','PS','PdR','NN','KF','RN','UN','KKP'];
const chamberSize=Object.values(units).reduce((sum,[n])=>sum+n,0);
const majority=Math.floor(chamberSize/2)+1;
const votingColumns={yes:['Za','#82d6a1'],other:['Pozostali','#76869f']};
const presidentialOrigins={kat:['KKP','Związkowcy z KKP'],prez:['PS','PiS'],trz:['PS','PiS'],mor:['RP','Rozwój Plus'],bos:['RN','Ruch Narodowy'],pl:['PL','Polska 2050'],ch:['CH','ChD']};
