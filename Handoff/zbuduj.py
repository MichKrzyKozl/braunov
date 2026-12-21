"""Budowa cichej wersji HTML i opcjonalnego PDF na podstawie 01-Scenariusz.md."""
from pathlib import Path
from html import escape
from barwy import barwy
import argparse
import re

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
SOURCE = HERE / '01-Scenariusz.md'
PDF = ROOT / 'output' / 'pdf' / 'Pierwszy-tydzien-KO.pdf'
HTML = HERE / 'Pierwszy-tydzien.html'
URL = 'https://www.senat.gov.pl/o-senacie/wybrane-akty-prawne/konstytucja/'
note = 'Historia alternatywna. Przysięga i podpisane cytaty pochodzą ze źródeł. Pozostałe wypowiedzi i zdarzenia są fikcyjne.'
law = 'Konstytucja RP   /   art. 98, 151, 155 i 158'
def archive():
    raw=(HERE/'05-Sceny-archiwalne.md').read_text(encoding='utf-8-sig')
    a=[]
    for block in raw.split('\n## ')[1:]:
        head,*paragraphs=re.split(r'\n\s*\n',block.strip())
        i=next(i for i,v in enumerate(paragraphs) if v.startswith('> '))
        speaker,url=paragraphs[i+1][1:-1].split('](')
        a.append((*head.split(' | '),paragraphs[:i],paragraphs[i][2:],speaker,url,paragraphs[i+2:]))
    assert len(a)==4
    return a
def read():
    raw = SOURCE.read_text(encoding='utf-8-sig')
    a,b = raw.split('\n# Epilogi\n')
    acts, endings = [], []
    for entry in a.split('\n## ')[1:]:
        head,*scenes = entry.split('\n### ')
        parts=[]
        for scene in scenes:
            moment,*text = re.split(r'\n\s*\n',scene.strip())
            oath=text.pop(0)[2:] if text[0].startswith('> ') else ''
            parts.append((moment,oath,text))
        acts.append((*head.strip().split(' | '),parts))
    for entry in b.split('\n## ')[1:]:
        head,*body=re.split(r'\n\s*\n',entry.strip())
        endings.append((*head.split(' | '),*body))
    assert len(acts)==3 and len(endings)==12 and all(len(e)==6 for e in endings)
    return acts,endings

def web(acts,ends):
    output=['''<!doctype html>
<html lang="pl"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pierwszy tydzień · Koalicja Obywatelska</title>
<style>
:root{color-scheme:dark;--paper:#12191f;--cream:#f1e8d8;--gold:#ffb475;--dim:#b3c2c8}
*{box-sizing:border-box}
body{margin:0 auto;max-width:44rem;padding:1.6rem 5% 4rem;box-sizing:content-box;background:var(--paper);color:var(--cream);font:clamp(18px,2.4vw,22px)/1.52 "Minion Pro","MinionPro-Regular",Georgia,serif}
nav,small,footer{font-size:.77em;letter-spacing:.03em;color:var(--dim)}
nav{display:flex;flex-wrap:wrap;justify-content:space-between;border-block:1px solid #495862;padding:.75rem 0;gap:12px}
a{color:var(--gold);text-underline-offset:.2em}
h1,h2,h3{font-weight:400;line-height:1.08;letter-spacing:-.02em;margin:.35em 0}
h1{font-size:clamp(41px,8vw,72px)}h2{font-size:2em}h3{font-size:1.4em}
section{padding:1.9em 0 1.6em;border-bottom:1px solid #46565f}
article{margin-top:1.9em}
article small{display:block;color:var(--dim);text-transform:uppercase;letter-spacing:.08em;font-size:.67em}
blockquote{color:var(--gold);font-size:1.34em;line-height:1.2;margin:.4em 0 .55em}
p{margin:.65em 0}article p:last-child{margin-bottom:0}
#akty section:last-child article:last-child p:last-child{color:var(--gold);font-size:1.18em}
details{border-bottom:1px solid #44515a;padding-block:.85em}
summary{cursor:pointer;font-size:1.2em;line-height:1.24}
summary span{display:inline-block;color:var(--gold);min-width:2.1em;font-size:.79em}
details p:first-of-type{color:var(--gold)}
footer{margin-top:2em}
</style><body><nav id="gora"><span>KOALICJA OBYWATELSKA · FIKCJA</span><a href="#arch">4 sceny z archiwum ↓</a><a href="#finaly">12 zakończeń ↓</a></nav><main id="akty">''']
    for i,(title,dates,place,scenes) in enumerate(acts):
        h='h1' if i==0 else 'h2'
        output.append(f'<section><small>{escape(dates)}</small><{h}>{escape(title)}</{h}><small>{escape(place)}</small>')
        for when,oath,paragraphs in scenes:
            output.append('<article><small>'+escape(when)+'</small>')
            if oath: output.append('<blockquote>'+escape(oath)+'</blockquote>')
            output.extend('<p>'+escape(t)+'</p>' for t in paragraphs)
            output.append('</article>')
        output.append('</section>')
    output.append('</main><section id="arch"><small>OSOBNE SCENY Z RÓŻNYCH WARIANTÓW KAMPANII · AUTENTYCZNE CYTATY PODPISANO</small></section>')
    for title,where,pre,quote,person,url,post in archive():
        output.append(f'<section><h2>{escape(title)}</h2><small>{escape(where)}</small>')
        output.extend('<p>'+escape(t)+'</p>' for t in pre)
        output.append(f'<blockquote>{escape(quote)}</blockquote><small><a href="{escape(url)}">Archiwum · {escape(person)}</a></small>')
        output.extend('<p>'+escape(t)+'</p>' for t in post)
        output.append('</section>')
    output.append('<section id="finaly"><small>WARIANTY NIEZALEŻNE OD WYBORÓW GRACZA</small><h2>Dwanaście zakończeń</h2>')
    for n,title,location,*ps in ends:
        output.append(f'<details><summary><span>{n}</span>{escape(title)}</summary><small>{escape(location)}</small>')
        output.extend('<p>'+escape(t)+'</p>' for t in ps)
        output.append('</details>')
    output.append(f'</section><footer>{note}<br><a href="{URL}">{law}</a> · <a href="#gora">Wróć do początku</a></footer></body></html>')
    HTML.write_text(barwy('\n'.join(output)),encoding='utf-8')

def render(acts,ends,fontpath):
    from io import BytesIO
    from reportlab.pdfgen.canvas import Canvas
    from reportlab.lib.colors import HexColor
    from fontTools.ttLib import TTFont
    from fontTools import subset
    import pymupdf as fitz
    font=fitz.Font(fontfile=str(fontpath))
    W,H=680,950
    buf=BytesIO()
    cv=Canvas(buf,pagesize=(W,H))
    pages=[]; items=[]
    paper='#12191f'; light='#f2eada'; gold='#ffb475'; muted='#b5c5ce'; faint='#43515b'
    def txt(x,y,text,s=16,col=light,align='left',maxw=580):
        length=font.text_length(text,fontsize=s)
        if length>maxw+.2:raise ValueError((text,length,maxw))
        if align=='right': x-=length
        items.append((x,y,text,s,col))
    def bar(x,y,w,h,col):
        cv.setFillColor(HexColor(col))
        cv.rect(x,H-y-h,w,h,fill=1,stroke=0)
    def start(num,t,datum,section):
        items.clear()
        bar(0,0,W,H,paper)
        bar(48,38,26,2.6,gold)
        txt(85,43,'KOALICJA OBYWATELSKA',12,gold)
        txt(W-48,43,'HISTORIA ALTERNATYWNA    /    '+str(num).zfill(2),11.5,muted,'right')
        bar(48,58,W-96,.7,faint)
        txt(48,113,t,45 if num<=7 else 37)
        txt(49,141,datum,15,muted)
        txt(W-48,141,section,14,muted,'right')
        bar(48,159,W-96,.8,faint)
    def stop(n):
        bar(48,896,W-96,.8,faint)
        txt(48,918,'Fikcja literacka    /    '+('Przysięga premiera   ·   art. 151 Konstytucji RP' if n<4 else ('Źródło cytatu pod nazwiskiem mówcy' if n<=7 else 'Niezależne warianty zakończenia')),11.8,muted)
        txt(W-48,918,'EPILOGI   ›' if n<=7 else '‹   PIERWSZY TYDZIEŃ',11.7,gold,'right')
        pages.append(items.copy())
        cv.showPage()
    def para(x,y,text,size,lead,w,col=light):
        words=text.split()
        lines=[]
        while words:
            line=words.pop(0)
            while words and font.text_length(line+' '+words[0],fontsize=size)<=w:
                line+=' '+words.pop(0)
            if words and len(line.split()[-1])==1 and line[-1].lower() in 'aiouwz':
                line,v=line.rsplit(' ',1)
                words.insert(0,v)
            lines.append(line)
        if len(lines)>1 and len(lines[-1])<12:
            prev=lines[-2].split()
            if len(prev)>4:
                lines[-1]=' '.join(prev[-3:])+' '+lines[-1]
                lines[-2]=' '.join(prev[:-3])
        for s in lines:
            txt(x,y,s,size,col,maxw=w)
            y+=lead
        return y
    for i,(title,dates,place,scenes) in enumerate(acts):
        start(i+1,title,dates,place)
        base=len(items)
        for size in [17.6,17.2,16.9,16.6,16.2,15.9,15.6,15.2,14.9,14.5]:
            del items[base:]
            y=189
            marks=[]
            for j,(when,oath,parts) in enumerate(scenes):
                marks.append((len(items),y))
                txt(49,y,when.upper(),12.4,muted)
                y+=31
                if oath:
                    y=para(48,y,oath,23.5,28,585,gold)
                for index,p in enumerate(parts):
                    emph=i==2 and j==2 and index==len(parts)-1
                    y=para(48,y,p,size+1 if emph else size,size*1.25,583,gold if emph else light)+6
                y+=13
            if y-39<879:break
        else: raise ValueError('Tekst za długi')
        extra=min(31,(879-(y-39))/2)
        for j,(start_i,_) in enumerate(marks):
            end_i=marks[j+1][0] if j+1<len(marks) else len(items)
            for k in range(start_i,end_i):
                x,b,t,s,c=items[k]
                items[k]=x,b+j*extra,t,s,c
        print(i+1,size,items[-1][1])
        stop(i+1)
    refs={}
    for i,(title,where,pre,quote,person,url,post) in enumerate(archive()):
        start(i+4,title,where,'Scena    /    '+str(i+1))
        base=len(items)
        for size in [18.5,18.1,17.8,17.4,17,16.5,16,15.5,15]:
            del items[base:]
            y=199
            for t in pre:y=para(48,y,t,size,size*1.29,583)+11
            y+=13
            y=para(70,y,quote,22,26,550,gold)+1
            txt(71,y,'ARCHIWUM    /    '+person,13.3,muted)
            refs[i+3]=(y,url)
            y+=43
            for j,t in enumerate(post):
                y=para(48,y,t,size,size*1.29,583,gold if j==len(post)-1 else light)+11
            if items[-1][1]<=877:break
        else: raise ValueError(title)
        print(title,size,items[-1][1])
        stop(i+4)
    groups=['Po zwycięstwie','Cena większości','W imię ocalenia','Dziedzictwo Brauna']
    for i,group in enumerate(groups):
        start(i+8,group,'Dwanaście zakończeń','Warianty    /    '+ends[3*i][0]+' – '+ends[3*i+2][0])
        for j,(n,title,where,sub,a,b) in enumerate(ends[3*i:3*i+3]):
            y=196+242*j
            if j:bar(48,y-35,584,.65,faint)
            txt(48,y,n,16,gold)
            txt(89,y,title,24,light)
            txt(89,y+21,where,12.7,muted)
            base=len(items)
            for size in [15.9,15.6,15.3,15.0,14.7,14.4,14]:
                del items[base:]
                pos=para(89,y+47,sub,size,18.7,542,gold)+3
                pos=para(89,pos,a,size,size*1.215,542)+6
                pos=para(89,pos,b,size,size*1.215,542)
                if items[-1][1] < y+189:break
            else:raise ValueError(title)
            print(n,size,items[-1][1])
        stop(i+8)
    cv.save()
    doc=fitz.open(stream=buf.getvalue(),filetype='pdf')
    used=''.join(row[2] for lines in pages for row in lines)
    face=TTFont(fontpath)
    assert not set(used).difference(chr(n) for n in face.getBestCmap())
    sub=subset.Subsetter(options=subset.Options(retain_gids=True))
    sub.populate(text=used)
    sub.subset(face)
    packed=BytesIO()
    face.save(packed)
    for i,(page,lines) in enumerate(zip(doc,pages)):
        page.insert_font(fontname='MinionPro',fontbuffer=packed.getvalue())
        for x,y,s,size,col in lines:
            page.insert_text((x,y),s,fontname='MinionPro',fontsize=size,color=tuple(v/255 for v in bytes.fromhex(col[1:])))
        page.insert_link({'kind':fitz.LINK_GOTO,'from':fitz.Rect(480,898,638,935),'page':7 if i<7 else 0,'to':fitz.Point(0,0)})
        if i in refs:
            y,url=refs[i]
            page.insert_link({'kind':fitz.LINK_URI,'from':fitz.Rect(62,y-18,630,y+7),'uri':url})
        if i<3:page.insert_link({'kind':fitz.LINK_URI,'from':fitz.Rect(48,898,385,935),'uri':URL})
    doc.set_toc([[1,t,i+1] for i,t in enumerate([a[0] for a in acts]+[a[0] for a in archive()]+groups)])
    doc.set_metadata({'title':'Pierwszy tydzień | Koalicja Obywatelska','subject':'Historia alternatywna i dwanaście epilogów'})
    PDF.parent.mkdir(parents=True,exist_ok=True)
    doc.save(str(PDF),garbage=4,deflate=True)
    with fitz.open(str(PDF)) as saved:
        assert len(saved)==11
        for i,p in enumerate(saved):
            assert len(p.get_links())==(2 if i<7 else 1)
            assert any('Minion' in str(f) and len(saved.extract_font(f[0])[-1])>10000 for f in p.get_fonts())
            for x,y,t,s,c in pages[i]:
                assert ' '.join(t.split()) in ' '.join(p.get_text().split()), t
if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--font',type=Path,help='MinionPro-Regular.otf')
    args=parser.parse_args()
    acts,ends=read()
    web(acts,ends)
    if args.font:render(acts,ends,args.font)
