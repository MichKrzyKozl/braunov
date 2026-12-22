"""Statyczne drzewa redakcji V. Python 3 + reportlab, czcionki systemu Windows."""
from pathlib import Path
from html import escape
import json, os, subprocess, math
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor

out=Path(__file__).resolve().parents[1]/'Scenariusz'
data=json.loads(subprocess.check_output(['node','-e',
 "const {parties,scenes}=require('./21-Rok.js');console.log(JSON.stringify({parties,scenes}))"],cwd=out).decode())
C={k:v[1] for k,v in data['parties'].items()}
C.update(dark='#292b30',dim='#acb3bc',gold='#e4c087',light='#edeae3',wire='#c3c6c8',ink='#141619',bg='#191a1c')
def col(s):return C.get(s,s)
base=Path(os.environ['WINDIR'])/'Fonts'
for k,f in [('A','arial.ttf'),('B','arialbd.ttf'),('T','georgiab.ttf')]:
 fm.registerFont(TTFont(k,str(base/f)))
W,H=1280,1740
pages=[]
layers=[]
def start(slug,title,accent,sub,foot):
 global layers,boxes,segments,labels,nodes,idx
 idx=len(pages)+1
 layers=[[],[],[],[]]; boxes=[];segments=[];labels=[];nodes={}
 pages.append((slug,title,layers))
 rect(0,0,W,H,'bg',layer=0)
 text(46,45,'BRAUNOV   /   V',17,'B','dim','start')
 text(1234,45,f'{idx:02d}   /   08',17,'B',accent,'end')
 text(640,45,title.upper(),32,'T','light',maxw=843)
 path([(556,81),(724,81)],accent,3,layer=0)
 text(640,114,sub,20,'A','dim',maxw=1180)
 path([(46,1651),(1234,1651)],'#52555a',1.5,layer=0)
 text(640,1681,foot,19,'B','light',maxw=1178)
 text(640,1713,'T oznacza numer tury. Romb to warunek, prostokąt to wydarzenie lub skład klubu. Liczby przy partiach oznaczają mandaty.',16,'A','dim')
def rect(x,y,w,h,fill,stroke=None,sw=1.6,layer=2):
 layers[layer].append(('rect',x,y,w,h,col(fill),col(stroke),sw))
def text(x,y,t,z=20,f='A',clr='light',a='middle',maxw=1260,layer=3):
 z=min(z,maxw*z/fm.stringWidth(t,f,z))
 if z<15:print('Small',idx,t,round(z,1))
 layers[layer].append(('text',x,y+z*.345,t,round(z,2),f,col(clr),a))
def path(points,c='wire',w=2,fill=None,layer=1):
 layers[layer].append(('path',points,col(c),w,col(fill)))
def box(i,x,y,c,title,desc='',w=338,kind='party'):
 lines=desc.split('|') if desc else []
 h=84+max(0,len(lines)-1)*24
 if kind=='gate':h=124 if len(lines)<2 else 148
 l,r,t,b=x-w/2,x+w/2,y-h/2,y+h/2
 assert l>=12 and r<=1268 and t>=135 and b<=1648,(i,l,r,t,b)
 for j,L,R,T,U in boxes:
  assert r<=L or l>=R or t>=U or b<=T,(idx,i,j)
 boxes.append((i,l,r,t,b))
 nodes[i]={'t':(x,t),'b':(x,b),'l':(l,y),'r':(r,y)}
 if kind=='gate':
  path([(l,y),(x,t),(r,y),(x,b),(l,y)],'light',1.5,'light',2)
  fg=sec='ink'
 elif kind=='party':
  dark=c in ('RN','PS')
  rect(l,t,w,h,c,'#ced4d9' if dark else '#ffffff',1.25)
  fg=sec='light' if dark else 'ink'
 else:
  rect(l,t,w,h,'dark',c,2)
  fg='light' if c in ('PS','RN') else c
  sec='light'
 gap=23
 startY=y-len(lines)*gap/2
 width=w-22 if kind!='gate' else w*(.645 if len(lines)==2 else .715)
 text(x,startY,title,21 if kind!='gate' else 19,'B',fg,maxw=width)
 for n,line in enumerate(lines):
  text(x,startY+gap*(n+1),line,18.5,'A',sec,maxw=width if kind!='gate' else width*.965)
def ev(i,x,y,c,title,desc='',w=338):box(i,x,y,c,title,desc,w,'event')
def gate(i,x,y,title,desc='',w=356):box(i,x,y,'light',title,desc,w,'gate')
def edge(a,b,caption='',mid=None,via=None,s='b',e='t',at=None,c='wire'):
 x,y=nodes[a][s]; X,Y=nodes[b][e]
 if via is not None:p=[(x,y),*via,(X,Y)]
 elif x==X or y==Y:p=[(x,y),(X,Y)]
 elif s in 'lr' and e in 'tb':p=[(x,y),(X,y),(X,Y)]
 elif s in 'tb' and e in 'lr':p=[(x,y),(x,Y),(X,Y)]
 else:
  m=mid or (y+Y)/2;p=[(x,y),(x,m),(X,m),(X,Y)]
 p=[v for j,v in enumerate(p) if not j or v!=p[j-1]]
 path(p,c)
 for u,v in zip(p,p[1:]):
  assert u[0]==v[0] or u[1]==v[1],(idx,a,b,u,v)
  segments.append((a,b,u,v))
 dx,dy=X-p[-2][0],Y-p[-2][1];le=math.hypot(dx,dy);dx/=le;dy/=le
 assert le>10,(a,b,le)
 path([(X,Y),(X-11*dx+5*dy,Y-11*dy-5*dx),(X-11*dx-5*dy,Y-11*dy+5*dx),(X,Y)],c,1,c)
 if caption:
  if at is None: at=(X,(p[-2][1]+Y)/2) if dy else ((p[-2][0]+X)/2,Y)
  label(*at,caption)
def label(x,y,t):
 w=fm.stringWidth(t,'B',17)+16
 labels.append((x,y,w,t))
 rect(x-w/2,y-13,w,26,'bg',layer=2)
 text(x,y,t,17,'B','light')
def section(y,t,c='gold'):
 path([(50,y),(1230,y)],'#52555a',1.45,layer=0)
 w=fm.stringWidth(t,'B',19)+42
 rect(640-w/2,y-18,w,36,'bg',layer=0)
 text(640,y,t,19,'B',c)
def done():
 for a,b,(x,y),(X,Y) in segments:
  for i,l,r,t,u in boxes:
   assert max(x,X)<=l or min(x,X)>=r or max(y,Y)<=t or min(y,Y)>=u,(idx,a,b,i)
 for x,y,w,t in labels:
  assert x-w/2>5 and x+w/2<1275,t
  for i,l,r,v,u in boxes:
   assert x+w/2<=l or x-w/2>=r or y+13<=v or y-13>=u,(idx,t,i)
 print(idx,pages[-1][1],len(nodes),'nodes')
L,M,R=218,640,1062
a,b,c,d=182,487,793,1098
start('ko','Koalicja Obywatelska','KO','Cztery niezależne spory. Każde ultimatum zależy od nastroju na początku wskazanej tury.',
 'Po odejściu frakcji tracimy jej doradcę i poręczenie. Zmiana KO w Ruch Obywatelski zachowuje pozostałych doradców.')
box('ko',M,197,'KO','Koalicja Obywatelska · 145','Donald Tusk  /  13 XII 2027',410)
ev('n',M,350,'KO','23 narady klubu','Ugoda obniża napięcie o 1. Porozumienie lub wystąpienie podnosi je o 1.',730)
edge('ko','n')
gate('u',M,520,'Stan każdej frakcji','Próg ultimatum wynosi 3',475)
edge('n','u')
for i,x,who,name,date,act,pactor,safe,loss,res in [
 ('l',a,'Liberałowie','Janusz Lewandowski','28 VII · T16','Mandat zarządu','bez ratyfikacji kół','Ratyfikacja w kołach','Odchodzi 15','Polska 2050 lub|Wolni Demokraci  /  02'),
 ('k',b,'Konserwatyści','Radosław Sikorski','31 VIII · T18','Odsunięcie Wójcik','od rokowań','Uznanie Wójcik','Odchodzi 20','Chrześcijańska|Demokracja  /  08'),
 ('p',c,'Progresywiści','Barbara Nowacka','1 X · T20','Zbiorowa amnestia','w zamian za akta','Osobne wysłuchania','Odchodzi 15','Partia Postępu lub|Zjednoczona Lewica  /  04'),
 ('s',d,'Samorządowcy','Rafał Trzaskowski','18 X · T21','Rozwiązanie koła','po prawyborach','Ugoda lub reforma','Odchodzi 16','Samorządna|Rzeczpospolita  /  03')]:
 ev(i,x,735,'KO',who,name+'|'+date,268)
 edge('u',i,mid=630)
 gate(i+'g',x,921,act,pactor,258)
 edge(i,i+'g')
 box(i+'o',x,1118,'KO',loss,res,268)
 edge(i+'g',i+'o','Tak i ultimatum')
 ev(i+'r',x,1300,'dim','Bez odejścia',safe+'|lub brak ultimatum',268)
 edge(i+'g',i+'r',via=[(x+147,921),(x+147,1210),(x,1210)],s='r',c='#9aa5b2')
 label(x,1210,'W pozostałych przypadkach')
section(1411,'18 X    /    CO ZOSTAJE Z PARTII GRACZA?','KO')
gate('re',M,1542,'Reforma statutu','Prawa dla komitetów',390)
box('old',L,1542,'KO','Koalicja Obywatelska','Ugoda lub rozwiązanie koła',302)
box('ro',R,1542,'RO','Ruch Obywatelski','Komitety zatwierdzają umowę',312)
edge('re','old','Nie',s='l',e='r')
edge('re','ro','Tak',s='r',e='l')
done()

start('centrum','Polska 2050','PL','O losach czternastu posłów decydują dostęp do anteny, bunt w KO i głosowanie nad statutem.',
 'Gdy liberałowie przechodzą do Polski 2050, federacja z PSL odpada. Zmiana nazwy we wrześniu zamyka drogę do PdR.')
box('pl',M,194,'PL','Polska 2050 · 14','Samodzielny klub')
ev('zap',L,214,'PL','Zaplecze ruchu','T03 audycja dla kół|T09 osobne pasma|T14 poradnia małych klubów',355)
ev('lib',R,194,'KO','Ultimatum liberałów','T16 · napięcie co najmniej 3|i utrzymanie mandatu zarządu',360)
gate('g',M,368,'28 VII · T16','Liberałowie opuszczają KO?',424)
edge('pl','g')
edge('lib','g',mid=275)
gate('yes',L,555,'Jest zaplecze?','Choć jeden warunek')
gate('no',R,555,'Wspólna koncesja','i podwójne weto?')
edge('g','yes','Tak',s='l',at=(L,432))
edge('g','no','Nie',s='r',at=(R,432))
box('wd',166,755,'WD','Wolni Demokraci · 15','Polska 2050 rozwiązana',274)
box('pl29',470,755,'PL','Polska 2050 · 29','Przychodzi 15 liberałów',264)
edge('yes','wd','Nie',mid=663,at=(166,686))
edge('yes','pl29','Tak',mid=663,at=(470,686))
gate('check',780,755,'Zaplecze?','Choć jeden warunek',293)
ev('td',1102,755,'PSL','Trzecia Droga','Dwa kluby  /  03',268)
edge('no','td','Tak',mid=658,at=(1102,683))
edge('no','check','Nie',mid=658,at=(780,670))
box('n1',166,951,'N','Niezrzeszeni · 14','Bez klubu Polski 2050',274)
edge('wd','n1','Dawni posłowie')
ev('block',470,951,'PL','Koniec rokowań z PSL','Trzecia Droga zablokowana',264)
edge('pl29','block')
box('n2',1102,951,'N','Niezrzeszeni · 14','Rozwiązanie ruchu',268)
edge('check','n2','Nie',s='r',via=[(949,755),(949,858),(1102,858)],at=(1020,858))
gate('open',780,979,'Osobne pasma','i głos członków?',312)
edge('check','open','Tak')
box('po29',470,1190,'POt','Polska Otwarta · 29','15 IX · nowa nazwa',268)
box('po14',780,1190,'POt','Polska Otwarta · 14','15 IX · nowa nazwa',268)
edge('block','po29','T19')
edge('open','po14','Tak')
box('remain',1102,1190,'PL','Polska 2050 · 14','Zachowuje nazwę',268)
edge('open','remain','Nie',s='r',via=[(954,979),(954,1065),(1102,1065)],at=(1032,1065))
gate('pdr',M,1385,'5 XII · rząd Wolskiego','i patronat PdR nad radą?',478)
edge('remain','pdr',mid=1278)
box('p1',L,1550,'PL','Polska 2050 · 14','Klub nadal samodzielny')
box('p2',R,1550,'PdR','Przejście do PdR · 14','Wyłącznie poza federacją')
edge('pdr','p1','Nie',s='l')
edge('pdr','p2','Tak',s='r')
done()

start('psl','PSL i samorządowcy','PSL','Wspólna lista nie zmienia składu Sejmu. Każdy klub zachowuje własnych posłów.',
 'Jeżeli Trzecia Droga przetrwa, w grudniu PSL i Polska 2050 potrzebują jednocześnie gwarancji dla gmin i dostępu do anteny.')
box('ps',324,188,'PSL','Polskie Stronnictwo Ludowe · 20','W czerwcu przesądza o sukcesji  /  07',455)
box('ko',970,188,'KO','Samorządowcy w KO · 16','Własne listy i prawybory',405)
ev('rad',324,344,'PSL','23 IV · T09','Jedna koncesja czy dwa pasma?')
edge('ps','rad')
gate('fed',324,521,'28 VII · T16','Koncesja, dwa podpisy|i brak odejścia liberałów?',486)
edge('rad','fed')
ev('td',176,728,'PSL','Trzecia Droga','PSL · 20  +  Polska 2050 · 14|Każdy klub ma weto',281)
box('solo',493,728,'PSL','Samodzielne PSL · 20','Los Polski 2050  /  02',275)
edge('fed','td','Tak',mid=632,at=(176,652))
edge('fed','solo','Nie',mid=632,at=(493,660))
gate('ends',176,936,'Gabinet Pałacu','i patronat PdR?',268)
edge('td','ends')
box('keep',170,1162,'PSL','Federacja przetrwała','Dwa kluby i dwa głosy weta',247)
edge('ends','keep','Nie')
ev('od',493,936,'PL','Rozwiązanie federacji','Oba kluby zostają odrębne',242)
edge('ends','od','Tak',s='r',e='l')
gate('join',493,1190,'Wolski i zgoda KO','na ugody Nawrockiego?',326)
edge('solo','join',via=[(643,728),(643,1058),(493,1058)],s='r')
edge('od','join')
box('pact',493,1406,'PSL','Lista z PdR · 20','Odrębne głosowanie PSL',288)
box('free',176,1406,'PSL','PSL · 20','Bez wspólnej listy',270)
edge('join','pact','Tak')
edge('join','free','Nie',via=[(309,1190),(309,1290),(176,1290)],s='l',at=(176,1302))
ev('pk',970,344,'KO','18 X · T21','Spór o skreślenie zwyciężczyni',414)
edge('ko','pk')
gate('re',970,521,'Uznajemy wynik','i reformujemy statut?',438)
edge('pk','re')
box('ro',1108,728,'RO','Ruch Obywatelski','Zostaje cała frakcja',276)
gate('out',806,729,'Ultimatum','i rozwiązanie koła?',297)
edge('re','ro','Tak',mid=624,at=(1108,656))
edge('re','out','Nie',mid=624,at=(806,642))
box('stay',1108,936,'KO','KO bez reformy','Zostaje cała frakcja',276)
box('sr',806,936,'SR','Samorządna RP · 16','Własny klub',275)
edge('out','stay','Nie',s='r',via=[(962,729),(962,847),(1108,847)],at=(1041,847))
edge('out','sr','Tak')
gate('sp',970,1190,'Gabinet Wolskiego','i patronat nad radą?',432)
edge('sr','sp',mid=1058)
box('yes',810,1406,'SR','Lista z PdR · 16','Własne mandaty',266)
box('no',1108,1406,'SR','Osobny start · 16','Własne mandaty',267)
edge('sp','yes','Tak',mid=1300,at=(810,1326))
edge('sp','no','Nie',mid=1300,at=(1108,1326))
ev('note',640,1564,'gold','13 XII · sprawdzian podpisów','Samorządna RP wymaga gwarancji z góry. Przy wspólnej liście z PdR żąda również uchwał okręgów.|PSL na liście PdR poprze KO po wykonaniu gwarancji z góry lub dzięki poręczeniu Trzaskowskiego.',1055)
done()

start('lewica','Nowa Lewica i Razem','R','27 czerwca najpierw rozstrzyga się los Razem. Październikowy rozłam KO może ponownie zmienić skład lewicy.',
 'Razem podpisuje jeden statut. Gdy wybrało Polskę Pracującą, Nowa Lewica nadal może zbudować Partię Postępu.')
box('nl',L,194,'NL','Nowa Lewica · 25','Własny klub')
box('r',M,194,'R','Razem · 14','Własny klub')
ev('rp',R,194,'RP','Rozwój Plus · 9','T05 · fundusz z gwarancją państwa|T07 · dziewięciu opuszcza PiS',388)
gate('work',M,391,'24 III · T07','Jest Rozwój Plus i rada|pozostaje w rękach fachowców?',502)
edge('r','work')
edge('rp','work',mid=283)
box('pp',R,589,'PP','Polska Pracująca · 23','27 VI · Razem i Rozwój Plus')
edge('work','pp','Tak',s='r')
ev('q',M,589,'R','Druga droga dla Razem','Wniosek o powtórkę na kolei · T02|Stały mandat Wójcik · T11|Wyłączność dla huty · T12',366)
edge('work','q','Nie')
gate('all',M,799,'27 VI · T14','Wszystkie trzy warunki?',390)
edge('q','all')
box('r2',R,799,'R','Razem · 14','Samodzielny klub',304)
edge('all','r2','Nie',s='r',e='l')
box('z',M,982,'ZL','Zjednoczona Lewica · 39','Nowa Lewica i Razem')
edge('all','z','Tak')
ev('nl2',L,982,'NL','Nowa Lewica · 25','Jeśli nie doszło do zjednoczenia|z Razem, zachowuje własny klub',343)
edge('nl','nl2','Bez ZL',at=(L,510))
edge('nl','z','Fuzja z Razem',via=[(395,194),(395,274),(373,274),(373,873),(433,873),(433,982)],s='r',e='l',at=(373,750))
section(1083,'1 X    /    AMNESTIA','PaP')
gate('pro',M,1220,'Progresywiści z KO · 15','Ultimatum i zbiorowe|umorzenie spraw?',438)
ev('nopro',R,1220,'KO','Brak odejścia','Skład lewicy bez zmian',278)
edge('pro','nopro','Nie',s='r',e='l')
gate('zl',M,1431,'Czy istnieje już','Zjednoczona Lewica?',384)
edge('pro','zl','Tak')
box('pt',L,1566,'PaP','Partia Postępu · 40','Nowa Lewica i progresywiści')
box('z2',R,1566,'ZL','Zjednoczona Lewica · 54','Progresywiści dołączają do ZL')
edge('zl','pt','Nie',s='l')
edge('zl','z2','Tak',s='r')
done()

start('pis','Prawo i Sprawiedliwość','#94b3fa','W PiS liczymy osobno 112 posłów kierownictwa, 13 związkowców i 9 posłów Morawieckiego.',
 'Przed głosowaniem KO musi jeszcze uzyskać poparcie trzynastu dla stu dni albo zapewnić jawność umowy.')
box('ps',M,194,'PS','Prawo i Sprawiedliwość · 134','14 XII 2027 · w rządzie Brauna',390)
gate('fund',M,358,'19 II · T05','KO popiera fundusz|z gwarancją Skarbu Państwa?',466)
edge('ps','fund')
box('hold',L,535,'PS','PiS · 134','Większość rządu · 242')
box('leave',M,535,'PS','PiS · 125','Większość rządu · 233')
box('rp',R,535,'RP','Rozwój Plus · 9','24 III · grupa Morawieckiego')
edge('fund','hold','Nie',s='l')
edge('fund','leave','Tak')
edge('leave','rp','Rozłam',s='r',e='l')
ev('both',366,698,'#94b3fa','4 VI · wotum wobec ministra','Związkowcy z PiS oddają 12 albo 13 głosów.|Do odwołania potrzeba wszystkich trzynastu.  /  07',574)
edge('hold','both',via=[(L,608),(311,608),(311,626),(366,626)])
edge('leave','both',via=[(M,608),(421,608),(421,626),(366,626)])
gate('rp2',R,720,'27 VI · rada funduszu','pod kontrolą fachowców?',393)
edge('rp','rp2')
box('pp',791,918,'PP','Polska Pracująca · 23','Połączenie z Razem',267)
gate('rp3',1105,918,'Wolski i plan','dostaw dla kolei?',296)
edge('rp2','pp','Tak',mid=819,at=(791,839))
edge('rp2','rp3','Nie',mid=815,at=(1105,833))
box('pdr',817,1106,'PdR','Wejście do PdR · 9','5 XII · bez klubu RP',286)
box('rp4',1105,1106,'RP','Rozwój Plus · 9','Bez fuzji',260)
edge('rp3','pdr','Tak',s='l',at=(817,1034),via=[(943,918),(943,1010),(817,1010)])
edge('rp3','rp4','Nie')
gate('diss',366,900,'5 XII · gabinet Wolskiego','Patronat, poufność i zgoda|na ugody prezydenta?',508)
edge('both','diss')
box('save',185,1106,'PS','PiS · 125 lub 134','Własny klub',284)
box('dis',515,1106,'PdR','PiS w PdR','125 albo 134 posłów',274)
edge('diss','save','Nie',mid=1010,at=(185,1034))
edge('diss','dis','Tak',mid=1010,at=(515,1034))
section(1211,'5 XII    /    KIEDY TRZYNASTU Z PiS ZGODZI SIĘ NA ROZMOWY?','#a8beff')
for x,i,colr,title,desc in [
 (L,'A','KKP','A  /  Braun','Hala dla PiS albo wejście do Izby|z rewizją zjazdów i jednym dowodem|z cechu, listy lub liczenia delegatów.'),
 (M,'B','KF','B  /  Bosak','Niezależne kolegium lub czas|dla kolejarzy i do tego komisja|albo nagranie z reżyserki'),
 (R,'C','PdR','C  /  Wolski','PiS poza PdR i ochrona miast.|Potrzeba też ujawnienia z dowodem|lub środy w Sejmie i dziennika.')]:
 ev(i,x,1348,colr,title,desc,382)
 
box('trz',M,1562,'PS','Trzynastu przy stole','W PdR nie uzyskają odrębnego mandatu do rozmów.',568)
for i in 'ABC':edge(i,'trz',mid=1468)
done()

start('prawica','Obie Konfederacje','KKP','Gdy KO broni wyboru delegata w Siedlcach, Bosak zyskuje precedens, który może wykorzystać do zerwania z Mentzenem.',
 'Przy gabinecie Pałacu siedmiu związkowców przechodzi 15 VIII do PdR. W pozostałych wariantach nie zmieniają klubu.')
box('kon',337,190,'KF','Konfederacja · 56','Ruch Narodowy 26 i Nowa Nadzieja 30',420)
box('kkp',949,190,'KKP','Konfederacja Korony Polskiej · 52','Grzegorz Braun',426)
ev('cech',337,364,'KO','3 II · T04','KO broni wyboru delegata cechu|w Siedlcach mimo niepełnego spisu.',408)
ev('wol',949,364,'KO','8 IV · T08','KO popiera prawo wystąpienia z izb|lub pierwszeństwo zjazdu delegatów.',408)
edge('kon','cech')
edge('kkp','wol')
gate('un',M,547,'22 V · T11','Oba warunki spełnione?',446)
edge('cech','un',mid=450)
edge('wol','un',mid=450)
ev('no',L,732,'KF','Konfederacja · 56','Konfederacja nie pęka.|Braun zachowuje 52 posłów.',352)
box('yes',M,732,'UN','Unia Narodowa · 78','Bosak i Braun  /  26 + 52')
box('nn',R,732,'NN','Nowa Nadzieja · 30','Mentzen zachowuje swój klub',338)
edge('un','no','Nie',s='l')
edge('un','yes','Tak')
edge('yes','nn','Osobno',s='r',e='l')
gate('c1',L,927,'Gabinet Wolskiego?','27 VI · T14')
gate('c2',M,927,'Gabinet Wolskiego?','27 VI · T14')
edge('no','c1')
edge('yes','c2')
box('unchanged',163,1110,'KF','Konfederacja · 56','Braun nadal ma 52',260)
ev('minor',449,1110,'KKP','Braun · 45','Konfederacja nadal ma 56',265)
edge('c1','unchanged','Nie',mid=1021,at=(163,1042))
edge('c1','minor','Tak',mid=1021,at=(449,1042))
box('stay78',1104,1110,'UN','Unia Narodowa · 78','Wszyscy zostają',262)
box('stay71',775,1110,'UN','Unia Narodowa · 71','Siedmiu idzie do PdR',316)
edge('c2','stay78','Nie',s='r')
edge('c2','stay71','Tak',mid=1021,at=(775,1042))
gate('prot',775,1272,'15 IX · T19C','Ujawniamy protokoły izb?',408)
edge('stay71','prot')
box('u71',1103,1444,'UN','Unia Narodowa · 71','Zjednoczenie przetrwało',284)
edge('prot','u71','Nie',s='r')
ev('split',349,1272,'UN','Spór o delegatów','Braun odrzuca mandat ludzi RN',320)
edge('prot','split','Tak',s='l',e='r')
box('bra',185,1553,'KKP','Braun · 45','5 XII · powrót do własnej partii',291)
gate('boss',600,1444,'11 XI · T22C','Ugody Nawrockiego?',349)
edge('split','bra',mid=1366)
edge('split','boss',mid=1340)
box('rn',479,1598,'RN','Ruch Narodowy · 26','5 XII · samodzielny klub',258)
box('bp',825,1598,'PdR','Ruch Narodowy w PdR','5 XII · 26 posłów Bosaka',290)
edge('boss','rn','Nie',mid=1520,at=(479,1530))
edge('boss','bp','Tak',mid=1520,at=(825,1518))
done()

start('sukcesja','Kto przejmuje rząd?','gold','Baza obu kandydatów to 190 posłów. PiS bez grupy Morawieckiego daje 125, jego grupa 9, Bosak 26 i Mentzen 30.',
 'Rozwój Plus odmawia obu wnioskom przy gospodarce poniżej zera i braku rachunków z T12. Zamiast 231 zostają 222 głosy.')
box('init',M,196,'KO','Pięć klubów · 218','KO, PSL, Polska 2050, Nowa Lewica i Razem',507)
gate('vote',M,389,'4 VI · T12','Obrona cechu lub krótki|mandat Wójcik?',425)
edge('init','vote')
box('pass',L,389,'#9bcca8','231 za odwołaniem','13 z PiS. Minister przejmuje|kierownictwo Kongresu.',280)
box('fail',R,389,'dim','230 za odwołaniem','12 z PiS. Minister pozostaje|w gabinecie Brauna.',280)
edge('vote','pass','Tak',s='l',e='r')
edge('vote','fail','Nie',s='r',e='l')
section(536,'11 VI    /    KTO ZBIERZE PODPISY?')
ev('bos',326,672,'KF','Krzysztof Bosak','T04 · obrona wyboru w Siedlcach|T12 · imienne uzasadnienia odmów|Obrona cechu już dała trzynasty głos 4 VI.',525)
ev('wol',954,672,'PdR','Jan Wolski · kandydat Pałacu','T06 · oddanie oryginałów prezydentowi|T13 · pierwszeństwo Nawrockiego na antenie|Potrzeba obu ustępstw KO.',525)
box('b',326,880,'KF','21 posłów z obozu Brauna','Przedstawiciele stowarzyszeń',419)
box('c',954,880,'PdR','7 związkowców i 14 z Polski 2050','Razem 21 głosów',419)
edge('bos','b','Oba warunki')
edge('wol','c','Oba warunki')
gate('psl',M,1058,'PSL · 20 głosów','Która oferta jest gotowa?',443)
edge('b','psl',mid=953)
edge('c','psl',mid=953)
ev('l',L,1249,'KF','Oferta Bosaka','Tylko Bosak albo obaj kandydaci|i poręczenie powiatowe KO.',378)
ev('r',R,1249,'PdR','Oferta Wolskiego','Tylko Wolski albo obaj kandydaci|i poręczenie krajowe KO.',378)
ev('m',M,1249,'KKP','Brak oferty','PSL nie podpisuje|żadnego wniosku.',303)
edge('psl','l','Bosak',s='l')
edge('psl','r','Wolski',s='r')
edge('psl','m','Żadna')
for i,x,cap in [('lb',L,'Bosak'),('rc',R,'Wolski')]:
 gate(i,x,1425,'27 VI · T14','Pełna baza 190 głosów?',389)
 edge(i[0],i)
box('A',M,1587,'KKP','A    /    Braun zostaje','Brak większości',322)
box('B',L,1587,'KF','B    /    Premier Bosak','190 + 21 + 20 = 231',351)
box('C',R,1587,'PdR','C    /    Premier Wolski','190 + 21 + 20 = 231',351)
edge('lb','B','Tak')
edge('rc','C','Tak')
edge('m','A')
edge('lb','A','Nie',via=[(M,1425)],s='r',at=(514,1425))
edge('rc','A','Nie',via=[(M,1425)],s='l',at=(766,1425))

done()

start('palac','Porozumienie dla Rzeczypospolitej','PdR','Tylko droga C   /   Karol Nawrocki pozostaje bezpartyjny. Każda kolumna pokazuje osobny warunek przystąpienia.',
 'Maksymalnie 201 posłów PdR. Przy współpracy wyborczej PSL i Samorządnej RP kolejne 36 mandatów zostaje poza klubem.')
box('w',M,198,'PdR','27 VI · gabinet Jana Wolskiego','Nawrocki patronuje ugodom',460)
ev('aug',M,362,'PdR','15 VIII · T17C','Siedmiu katolickich związkowców zakłada PdR.|Tracą ich ludzie Brauna albo Unia Narodowa.',564)
edge('w','aug')
box('club',M,538,'PdR','5 XII · T23    /    PdR · 7','Pięć możliwych transferów',431)
edge('aug','club')
for x,i,color,who,cond,act,n,info in [
 (152,'pi','PS','PiS','T17 · patronat PdR|T19 · poufność|T22 · ugody Pałacu','Rozwiązanie PiS','125 lub 134','125 po odejściu|grupy Morawieckiego'),
 (396,'rp','RP','Rozwój Plus','Własny klub po T14|T17 · harmonogram|dostaw dla kolei','Przejście RP','9','Po fuzji z Razem|brak transferu'),
 (640,'pl','PL','Polska 2050','T16 · własny klub|bez TD i zmiany nazwy|T17 · patronat PdR','Wejście centrum','14','Polska Otwarta|zostaje osobno'),
 (884,'ch','CH','Chadecja','T17 · patronat PdR|T18 · rozłam i protokół|u związkowców','Wejście chadeków','20','Bez odejścia z KO|brak transferu'),
 (1128,'rn','RN','Ruch Narodowy','T11 · Unia Narodowa|T19 · protokoły izb|T22 · ugody Pałacu','Rozpad Unii','26','Braun zachowuje|45 posłów')]:
 box(i,x,711,color,who,'',215)
 ev(i+'c',x,901,'#9fb5f9' if color=='PS' else '#8edab3' if color=='RN' else color,act,cond,226)
 box(i+'g',x,1118,'PdR','+ '+n,info,221)
 edge('club',i,mid=623)
 edge(i,i+'c')
 edge(i+'c',i+'g','Wszystkie warunki')
section(1246,'WSPÓLNA LISTA    /    BEZ PRZEJŚCIA DO PdR','PdR')
gate('psl',327,1380,'PSL · 20','Ugody w T22 i brak|federacji po rozliczeniu T23?',496)
gate('sr',953,1380,'Samorządna RP · 16','Rozłam w T21|i patronat PdR w T17?',478)
box('p',327,1570,'PSL','PSL zachowuje własny klub','Wcześniejszy rozpad Trzeciej Drogi wystarczy|do usunięcia weta federacji.',474)
box('s',953,1570,'SR','Samorządna RP zachowuje własny klub','W grudniu potrzebuje gwarancji z góry|oraz zgody okręgów.',474)
edge('psl','p','Tak')
edge('sr','s','Tak')
done()

assert len(pages)==8
pdf=Canvas(str(out/'22-Drogi-partii.pdf'),pagesize=(W*.75,H*.75),pageCompression=1)
pdf.setTitle('Braunov V • Drogi partii')
pdf.setAuthor('Braunov')
html=['''<!doctype html><html lang="pl"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Braunov V • Drogi partii</title>
<style>@page{size:1280px 1740px;margin:0}*{box-sizing:border-box}body{margin:0;color:#e8e4de;background:#101113;font-family:Georgia,serif}nav,section{max-width:1280px;margin:0 auto 15px}nav{display:flex;flex-wrap:wrap;justify-content:center;gap:12px 23px;padding:20px 14px 5px}a{color:#e4c087;text-underline-offset:4px}svg{display:block;width:100%;height:auto}section{min-width:880px}@media print{body{print-color-adjust:exact}nav{display:none}section{break-after:page;margin:0}section:last-child{break-after:auto}}</style><body><nav>''']
for slug,t in [('ko','KO'),('centrum','Polska 2050'),('psl','PSL i samorządy'),('lewica','Lewica i Razem'),('pis','PiS'),('prawica','Konfederacje'),('sukcesja','Sukcesja'),('palac','Pałac')]:
 html.append(f'<a href="#{slug}">{t}</a>')
html.append('</nav>')
for slug,title,ll in pages:
 pdf.bookmarkPage(slug)
 pdf.addOutlineEntry(title,slug)
 pdf.scale(.75,.75)
 html.append(f'<section id="{slug}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="{title}"><title>{title}</title>')
 for element in sum(ll,[]):
  typ,*args=element
  if typ=='text':
   x,y,t,z,f,fg,a=args
   pdf.setFillColor(HexColor(fg));pdf.setFont(f,z)
   {'start':pdf.drawString,'middle':pdf.drawCentredString,'end':pdf.drawRightString}[a](x,H-y,t)
   font='Minion Pro, Georgia, serif' if f=='T' else 'Arial, sans-serif'
   weight=400 if f=='A' else 700
   html.append(f'<text x="{x}" y="{y:.2f}" fill="{fg}" font-family="{font}" font-size="{z}" font-weight="{weight}" text-anchor="{a}">{escape(t)}</text>')
  else:
   if typ=='rect':x,y,w,h,fill,stroke,lw=args
   else:pts,stroke,lw,fill=args
   if fill: pdf.setFillColor(HexColor(fill))
   if stroke:pdf.setStrokeColor(HexColor(stroke))
   pdf.setLineWidth(lw)
   css=f'fill="{fill or "none"}" stroke="{stroke or "none"}" stroke-width="{lw}"'
   if typ=='rect':
    pdf.rect(x,H-y-h,w,h,fill=int(bool(fill)),stroke=int(bool(stroke)))
    html.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" {css}/>')
   else:
    p=pdf.beginPath()
    for j,(x,y) in enumerate(pts):
     (p.lineTo if j else p.moveTo)(x,H-y)
    pdf.drawPath(p,fill=int(bool(fill)),stroke=int(bool(stroke)))
    values=' '.join(f'{x},{y}' for x,y in pts)
    html.append(f'<polyline points="{values}" {css}/>')
 html.append('</svg></section>')
 pdf.showPage()
html.append('</body></html>')
assert all(data['scenes'][t]['date']==date for t,date in [('16','28 lipca'),('18','31 sierpnia'),('20','1 października'),('21','18 października'),('23','5 grudnia')])
pdf.save()
(out/'22-Drogi-partii.html').write_text('\n'.join(html),encoding='utf-8')
