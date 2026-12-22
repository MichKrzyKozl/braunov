"""Skład rozdziału. Sam HTML wymaga wyłącznie Pythona 3.10+."""
from pathlib import Path
import sys, json
from barwy import barwy
from html import escape as esc

HERE=(Path(__file__).resolve().parent.parent / 'Scenariusz')
stem='07-Dwa-czwarte-czerwca'
PDF=HERE/(stem+'.pdf')
data=json.loads((HERE/(stem+'.json')).read_text(encoding='utf-8'))
cards=data['cards']
photos=data['photos']
rows=cards[-1]['table']
assert [sum(r[i] for r in rows[1:-1]) for i in range(1,4)]==rows[-1][1:]
assert sum(rows[-1][1:])==460
def link(url,s):
    return f'<a href="{esc(url)}" target="_blank" rel="noopener">{esc(s)}</a>'
def render_html():
    out=['''<!doctype html>
<html lang="pl"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Dwa czwarte czerwca · Koalicja Obywatelska</title>
<style>
*{box-sizing:border-box}html{background:#0b1017;color:#f3ebdc;color-scheme:dark;font:21px/1.39 "Minion Pro","Minion Pro Regular",Georgia,serif}
body{max-width:39rem;margin:auto;padding:1rem .7rem 3rem}
a{color:inherit;text-underline-offset:.18em;text-decoration-color:#798493}a:hover,summary:hover{color:#ffce9d}
header,footer,.line,nav{display:flex;align-items:center;justify-content:space-between;gap:.45rem;flex-wrap:wrap}
header,footer,nav,.line,figcaption,cite{font-size:.77rem;color:#bac8d5}
header{margin:.4rem 0 1rem}header strong{color:#ffbd86;font-size:1.04rem;font-weight:400}
nav{justify-content:center;margin-bottom:1rem}nav a{padding:.12rem .45rem;border:1px solid #465565;text-decoration:none}
article{background:#131d2b;padding:1.4rem 2rem 1.65rem;margin-bottom:1.3rem;scroll-margin:.7rem;border-top:2px solid #99836a;box-shadow:0 6px 18px #0003}
.line{border-bottom:1px solid #384454;padding-bottom:.5rem}.line span{color:#ffbf88}
h1,h2{font-size:1.75rem;font-weight:400;line-height:1.05;letter-spacing:-.02em;text-align:center;margin:1rem 0 .4rem}
.deck{font-style:italic;text-align:center;color:#c6d1de;margin:0 auto 1rem;font-size:.95rem}
figure{margin:1rem 0}img{display:block;max-height:17rem;max-width:100%;margin:auto;width:auto;height:auto}
figcaption{text-align:center;margin-top:.4rem;font-size:.7rem}p{margin:.72rem 0;text-wrap:pretty}b{font-weight:400}
blockquote{border-left:2px solid #dfaa76;margin:1rem 0;padding:.12rem 1rem;font-size:1.14rem;color:#ffcf9f}
cite{display:block;margin-top:.32rem;font-style:normal}
details{margin:.5rem 0;border:1px solid #53667c;padding:.55rem .8rem;background:#182639}
summary{cursor:pointer;color:#bad7ff}details p{font-size:.95rem;margin-bottom:.3rem}
.next{display:block;text-decoration:none;margin-top:1.1rem;color:#ffc893;border-top:1px solid #455364;padding-top:.7rem}
.next:after{content:"  ›"}table{border-collapse:collapse;width:100%;margin:1.2rem 0;font-size:.92rem}
th,td{text-align:right;font-weight:400;border-bottom:1px solid #364658;padding:.27rem .32rem}
th:first-child,td:first-child{text-align:left}th,tr:last-child{color:#ffbf88}tr:last-child td{border-bottom:0}
@media(max-width:600px){html{font-size:18px}body{padding:.65rem .28rem}article{padding:1rem .85rem}h2{font-size:1.55rem}table{font-size:.82rem}td,th{padding:.26rem .14rem}}
</style>
<body id="top"><header><strong>Dwa czwarte czerwca</strong><span>KO &nbsp;·&nbsp; Historia alternatywna &nbsp;·&nbsp; 2027–2028</span></header>
<nav aria-label="Sceny">''']
    out+=[f'<a href="#s{i}" aria-label="{esc(c["title"])}" title="{esc(c["title"])}">{i:02}</a>' for i,c in enumerate(cards,1)]
    out.append('</nav><main>')
    for i,c in enumerate(cards,1):
        out.append(f'<article id="s{i}"><div class="line"><span>{i:02} &nbsp; {esc(c["section"])}</span><time>{esc(c["date"])}</time></div><h2>{esc(c["title"])}</h2><p class="deck">{esc(c["subtitle"])}</p>')
        if c['img']:
            key=c['img']
            a,b,l,url,lic=photos[key]
            out.append(f'<figure><img alt="{esc(a)}" src="fotografie/{key}.jpg"><figcaption>{link(url,a+" · "+b)} · {link(lic,l)}</figcaption></figure>')
        if 'table' in c:
            out.append('<table>')
            for n,row in enumerate(c['table']):
                t='th' if n==0 else 'td'
                out.append('<tr>'+''.join(f'<{t}>{esc(str(v))}</{t}>' for v in row)+'</tr>')
            out.append('</table>')
        for para in c['body']: out.append(f'<p>{esc(para)}</p>')
        if 'quote' in c:
            q,who,url=c['quote']
            out.append(f'<blockquote>„{esc(q)}”<cite>{link(url,who)}</cite></blockquote>')
        for para in c.get('after',[]):out.append(f'<p>{esc(para)}</p>')
        for label,consequence in c.get('choices',[]):
            out.append(f'<details><summary>{esc(label)}</summary><p>{esc(consequence)}</p></details>')
        if i<len(cards):out.append(f'<a class="next" href="#s{i+1}">{esc(c["last"])}</a>')
        else:out.append(f'<a class="next" href="#top">{esc(c["last"])}</a>')
        out.append('</article>')
    out.append('''</main><footer><span>Fikcja polityczna · Fotografie i cytaty pochodzą z archiwów.</span><a href="#top">Początek</a></footer></body></html>''')
    (HERE/(stem+'.html')).write_text(barwy('\n'.join(out)),encoding='utf-8')

def render(fontpath):
    from io import BytesIO
    from reportlab.pdfgen.canvas import Canvas
    from reportlab.lib.colors import HexColor
    from fontTools.ttLib import TTFont
    from fontTools import subset
    import pymupdf as fitz
    font=fitz.Font(fontfile=str(fontpath))
    W,H=680,950
    buf=BytesIO()
    import reportlab.rl_config as cfg
    cfg.useA85=0
    cv=Canvas(buf,pagesize=(W,H))
    pages=[]; items=[]
    paper='#131d2b'; light='#f2eada'; gold='#ffb475'; muted='#b5c5ce'; faint='#43515b'
    def txt(x,y,text,s=16,col=light,align='left',maxw=580):
        length=font.text_length(text,fontsize=s)
        if length>maxw+.2:raise ValueError((text,length,maxw))
        if align=='right': x-=length
        items.append((x,y,text,s,col))
    def bar(x,y,w,h,col):
        cv.setFillColor(HexColor(col))
        cv.rect(x,H-y-h,w,h,fill=1,stroke=0)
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
    refs=[]
    from reportlab.lib.utils import ImageReader
    for i,c in enumerate(cards,1):
        items.clear()
        bar(0,0,W,H,paper)
        txt(48,41,f'{i:02}   /   {c["section"]}',15,gold)
        txt(632,41,c['date'],15,muted,'right')
        bar(48,53,584,.8,faint)
        def center(y,s,size,col=light):
            size=min(size,580/font.text_length(s,fontsize=1))
            txt((W-font.text_length(s,fontsize=size))/2,y,s,size,col)
        center(94,c['title'],34)
        center(121,c['subtitle'],16.7,muted)
        start=len(items)
        if c['img']:
            path=str(HERE/'fotografie'/(c['img']+'.jpg'))
            iw,ih=ImageReader(path).getSize()
            a,b,l,url,lic=photos[c['img']]
        else:
            for n,row in enumerate(c['table']):
                row_y=163+31*n
                for m,val in enumerate(row):
                    txt([51,430,537,628][m],row_y,str(val),16.7,gold if n in [0,5] else light,'right' if m else 'left')
                bar(48,row_y+8,584,.7,faint)
            start=len(items)
        def layout(size,height):
            del items[start:]
            links=[]
            lead=size*1.225
            if c['img']:
                y=140+height
                center(y+18,a+'   ·   '+b+'   ·   '+l,12.7,muted)
                label_width=font.text_length(a+'   ·   '+b+'   ·   '+l,fontsize=12.7)
                split=(W+label_width)/2-font.text_length(l,fontsize=12.7)-5
                links.extend([((45,y+3,split,y+24),url),((split,y+3,636,y+24),lic)])
                y+=50
            else:
                y=362
            def part(y,p):
                return para(48,y,p,size,lead,584)+size*.58
            for p in c['body']:y=part(y,p)
            if 'quote' in c:
                q,who,uri=c['quote']
                y=para(65,y+2,'„'+q+'”',size+1.6,lead+2,550,gold)
                txt(65,y-1,who,14.4,muted)
                links.append(((53,y-18,625,y+4),uri))
                y+=lead+5
            for p in c.get('after',[]):y=part(y,p)
            for n,(label,consequence) in enumerate(c.get('choices',[]),1):
                y=para(48,y,str(n)+'.  '+label,size,lead,584,'#b4d7ff')
                y=para(66,y,consequence,size-.7,lead-1,563)+size*.6
            return y-lead-size*.58,links
        for size in [18.5,18.1,17.7,17.3,17,16.7,16.4,16.1,15.8,15.5,15.2,14.9,14.6,14.3,14,13.7]:
            height=210 if c['img'] else 0
            end,links=layout(size,height)
            if end<=826:break
        else:raise ValueError(c['title'])
        if c['img']:
            height=min(346,580*ih/iw,height+825-end)
            end,links=layout(size,height)
            width=height*iw/ih
            cv.drawImage(path,(W-width)/2,H-140-height,width,height)
            links.append((((W-width)/2,140,(W+width)/2,140+height),url))
        assert end<=830
        print(i,size,round(height),round(end))
        refs.append(links)
        bar(48,851,584,.9,faint)
        txt(48,881,c['last'],min(18.5,580/font.text_length(c['last'],fontsize=1)),gold)
        txt(48,921,'KO   /   Dwa czwarte czerwca     ·     Fikcja polityczna',13,muted)
        txt(632,921,'Dalej   ›' if i<len(cards) else 'Początek',14,muted,'right')
        pages.append(items.copy())
        cv.showPage()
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
        for rect,uri in refs[i]:
            page.insert_link({'kind':fitz.LINK_URI,'from':fitz.Rect(*rect),'uri':uri})
        page.insert_link({'kind':fitz.LINK_GOTO,'from':fitz.Rect(528,896,640,938),'page':(i+1)%len(cards),'to':fitz.Point(0,0)})
    doc.set_toc([[1,c['title'],n+1] for n,c in enumerate(cards)])
    doc.set_metadata({'title':'Dwa czwarte czerwca | Koalicja Obywatelska','subject':'Fikcja polityczna 2027–2028'})
    doc.save(str(PDF),garbage=4,deflate=True)
    with fitz.open(str(PDF)) as saved:
        assert len(saved)==9
        for i,p in enumerate(saved):
            assert len(p.get_images())==int(bool(cards[i]['img']))
            assert len(p.get_links())==len(refs[i])+1
            assert any('Minion' in str(f) and len(saved.extract_font(f[0])[3])>0 for f in p.get_fonts())
            assert cards[i]['title'] in p.get_text()
if __name__=='__main__':
    render_html()
    if len(sys.argv)>1:render(Path(sys.argv[1]))
