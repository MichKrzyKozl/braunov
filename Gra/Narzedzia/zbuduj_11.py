"""Budowa czytanki i kontrola rachunku projektu, bez uruchamiania gry."""
from pathlib import Path
from html import escape
from itertools import product
from collections import Counter
import re
from barwy import barwy

root=(Path(__file__).resolve().parent.parent / 'Scenariusz')
src=root/'11-Plan-produkcji.md'
doc=src.read_text(encoding='utf-8')
tasks=re.findall(r'^- \[([ x])\] \*\*([A-Z]\d\d)\*\* ',doc,re.M)
want=[f'{p}{i:02}' for p,n in [('S',60),('M',6),('P',8),('T',12),('U',10),('R',12),('Q',12)] for i in range(1,n+1)]
assert [i for _,i in tasks]==want
assert re.findall(r'^\| (K\d\d) \|',doc,re.M)==[f'K{i:02}' for i in range(1,17)]
assert len(re.findall(r'^\| [IVX]+ ·',doc.split('## 06 Pisanie zakończeń')[1].split('## 07')[0],re.M))==12
done=sum(v=='x' for v,_ in tasks)
matrix={}
for line in doc.splitlines():
    if line.startswith(('| tak |','| nie |')):
        a,b,c,y,n,w,result=[s.strip() for s in line.strip('|').split('|')]
        matrix[tuple(s=='tak' for s in (a,b,c))]=(int(y),int(n),int(w),result)
assert len(matrix)==8
tally=Counter()
variants=Counter()
coalitions=set()
# Każdy sygnatariusz liczony raz. Cztery osoby podpisały obie listy.
for k4,k6,k7,k9,k11,k14 in product((False,True),repeat=6):
    p=k6
    g=k7 and k9
    coast=k11
    pis=set(range(13)) if p else set()
    if g:pis.update(range(9,22))
    yes=136+25+20+14+14+len(pis)+9*coast
    no=134-len(pis)+56+52
    abst=9*(not coast)
    assert yes+no+abst==460
    assert matrix[p,g,coast]==(yes,no,abst,'przyjęto' if yes>=231 else 'odrzucono')
    tally[yes]+=1
    variants[k4==k11,k14]+=1
    if yes==231:coalitions.add((p,g,coast))
assert len(coalitions)==3 and len(variants)==4 and set(variants.values())=={16}
assert tally=={209:12,218:12,222:16,231:20,240:4}
print('K01–K16, 120 tasks, 12 endings, 64 decision sets',dict(tally))
def fmt(s):
    s=escape(s)
    s=re.sub(r'\[([^\]]+)\]\(([^)]+)\)',r'<a href="\2">\1</a>',s)
    s=re.sub(r'\*\*(.*?)\*\*',r'<strong>\1</strong>',s)
    s=re.sub(chr(96)+r'([^'+chr(96)+']+)'+chr(96),r'<code>\1</code>',s)
    s=re.sub(r'(?<![#\w])([SMPTURQ]\d\d)(?!\w)',r'<a class="ref" href="#\1">\1</a>',s)
    return s
css="""
*{box-sizing:border-box}
html{color-scheme:dark;background:#0b111b;color:#f3ecdf;font:clamp(18px,1.42vw,21px)/1.44 'Minion Pro','MinionPro-Regular',Georgia,serif;scroll-padding:1rem}
body{max-width:70rem;margin:auto;padding:1.55rem 1rem 5rem}
a{color:#d2e3fc;text-underline-offset:.18em;text-decoration-color:#78889f}
a:hover,summary:hover{color:#ffcb98}
:focus-visible{outline:2px solid #ffc480;outline-offset:3px}
header{margin-bottom:1.45rem;border-bottom:1px solid #49566b;padding-bottom:1rem}
header small,.eyebrow,.foot,aside small{color:#afc3d6;font-size:.79rem}
h1,h2,h3{font-weight:400;line-height:1.08;letter-spacing:-.02em;text-wrap:balance}
h1{font-size:clamp(2rem,4.7vw,3.55rem);margin:.55rem 0}
h2{font-size:1.95rem;margin:.75rem 0 1rem}
h3{font-size:1.28rem;color:#ffcb92;margin:1.35rem 0 .45rem}
header p{color:#d7dfed;margin:.45rem 0;max-width:49rem} p{margin:.75rem 0;text-wrap:pretty}
.layout{display:grid;grid-template-columns:15.5rem minmax(0,1fr);gap:1.55rem;align-items:start}
aside{position:sticky;top:.7rem;max-height:calc(100vh - 1.4rem);overflow:auto;scrollbar-width:thin}
nav a{display:flex;align-items:baseline;gap:.65rem;padding:.4rem .1rem;border-bottom:1px solid #2e3c52;text-decoration:none;color:#ece9df;font-size:.9rem}
nav span,.num,.eyebrow a{color:#ffc185}nav span{font-size:.77rem}nav{margin:.4rem 0 .9rem}
article{background:#121d2c;border-top:2px solid #967b62;padding:1.3rem 1.6rem 1.6rem;margin-bottom:1.4rem;min-width:0}
article:target{border-top-color:#ffb268}
.eyebrow,.foot{display:flex;justify-content:space-between;flex-wrap:wrap;gap:.4rem}
.foot{margin-top:1.2rem;padding-top:.85rem;border-top:1px solid #3c516a}
.task{display:grid;grid-template-columns:2.7rem 1fr;gap:.45rem;padding:.68rem .08rem;border-top:1px solid #334056;text-wrap:pretty}
.task:target{background:#283751;outline:.45rem solid #283751}
.num{font-size:.87rem;font-variant-numeric:tabular-nums;text-decoration:none}
.task.complete .num{color:#9edb9f}.ref{white-space:nowrap;color:#a8cdf5}
blockquote{border-left:2px solid #ffc185;color:#ffdab0;margin:1.1rem 0 .2rem;padding:.25rem .9rem;background:#1a2535}
.scroll{overflow:auto;margin:1rem 0}
table{width:100%;border-collapse:collapse;font-size:.87rem;line-height:1.32}
td,th{padding:.51rem .53rem;border-bottom:1px solid #34465c;text-align:left;vertical-align:top}
th{background:#233145;color:#ffd2a1;font-weight:400}
td:first-child{color:#ffd8ad}tr:nth-child(even){background:#152336}
code{font: .79em Consolas,monospace;overflow-wrap:anywhere;color:#b8d5f9}
details{margin:.8rem 0}summary{cursor:pointer;color:#bccfe6}
@media(max-width:950px){body{max-width:46rem;padding:.9rem .65rem}.layout{display:block}aside{position:static;max-height:none;overflow:visible;margin-bottom:1rem}nav{display:grid;grid-template-columns:1fr 1fr;gap:0 .8rem}nav a{font-size:.83rem}article{padding:1.1rem}table{min-width:32rem}}
@media(max-width:520px){body{padding:.75rem .35rem}aside,header{padding-inline:.4rem}article{padding:.9rem .75rem}h2{font-size:1.55rem}.task{grid-template-columns:2.05rem 1fr;gap:.2rem}.num{font-size:.75rem}nav a{gap:.28rem}.scroll{border-right:2px solid #596782}}
@media print{aside,.foot{display:none}.layout{display:block}article{break-before:page}.task,tr{break-inside:avoid}.scroll{overflow:visible}table{min-width:0}}
"""
chunks=re.split(r'^## (\d\d) (.+)$',doc,flags=re.M)
stages=list(zip(chunks[1::3],chunks[2::3],chunks[3::3]))
assert len(stages)==13
title=chunks[0].splitlines()[0][2:]
out=['<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
     '<title>'+title+' · KO</title><style>'+css+'</style></head><body id="top">',
     '<header><small>'+fmt(chunks[0].splitlines()[1])+'</small><h1>'+title+'</h1>',
     '<p>60 zadań scenariuszowych &nbsp;·&nbsp; 16 kart pierwszej rozgrywki &nbsp;·&nbsp; 12 epilogów</p>',
     '<p>Najpierw napisz dwie wersje dnia po telefonie. Do pierwszej próby wystarczy sześć decyzji i kartka z głosami.</p></header>',
     '<div class="layout"><aside><small>Spis prac &nbsp; / &nbsp; 120 zadań</small><nav>']
for n,h,_ in stages:out.append(f'<a href="#etap{n}"><span>{n}</span>{escape(h)}</a>')
out.extend(['</nav><small><a href="11-Plan-produkcji.md">Edytowalne źródło</a> · <a href="00-START.md">Scenariusz</a></small></aside><main>'])
for i,(no,h,body) in enumerate(stages):
    out.append(f'<article id="etap{no}"><div class="eyebrow"><span>Etap {no} / 13</span><a href="#top">Spis ↑</a></div><h2>{escape(h)}</h2>')
    rows=[]
    def flush():
        if not rows:return
        out.append('<div class="scroll" tabindex="0" role="region" aria-label="Tabela · '+escape(h)+'"><table>')
        for j,row in enumerate(rows):
            tag='th' if not j else 'td'
            out.append('<tr>'+''.join(f'<{tag}>{fmt(v)}</{tag}>' for v in row)+'</tr>')
        out.append('</table></div>')
        rows.clear()
    for line in body.strip().splitlines():
        line=line.strip()
        if line.startswith('|'):
            if not line.startswith('|---'):rows.append([c.strip() for c in line[1:-1].split('|')])
            continue
        flush()
        if not line:continue
        task=re.match(r'- \[([x ])\] \*\*([A-Z]\d\d)\*\* (.+)',line)
        if task:
            status,key,txt=task.groups()
            complete=' complete' if status=='x' else ''
            check='✓ ' if complete else ''
            out.append(f'<div class="task{complete}" id="{key}"><a class="num" href="#{key}">{check}{key}</a><div>{fmt(txt)}</div></div>')
        elif line.startswith('### '):out.append('<h3>'+fmt(line[4:])+'</h3>')
        elif line.startswith('> '):out.append('<blockquote>'+fmt(line[2:])+'</blockquote>')
        elif line.startswith('- '):out.append('<p>'+fmt(line[2:])+'</p>')
        else:out.append('<p>'+fmt(line)+'</p>')
    flush()
    link=f'<a href="#etap{stages[i+1][0]}">{stages[i+1][1]} ›</a>' if i+1<len(stages) else '<a href="#S01">Pierwsze zadanie ↑</a>'
    out.append(f'<div class="foot"><a href="#top">Spis prac</a>{link}</div></article>')
out.append('</main></div></body></html>')
page=barwy('\n'.join(out))
ids=re.findall(r' id="([^"]+)"',page)
assert len(ids)==len(set(ids))
for link in re.findall(r'href="([^"]+)"',page):
    assert (link[1:] in ids if link.startswith('#') else (root/link).is_file()),link
src.with_suffix('.html').write_text(page,encoding='utf-8')
