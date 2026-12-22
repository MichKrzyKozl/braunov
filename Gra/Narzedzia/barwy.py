"""Wspólne barwy dla statycznych rozdziałów. Uruchom po ręcznej edycji HTML."""
from pathlib import Path
import re

# Klucz, odcień na ciemnym papierze, formy użyte w scenariuszu.
PARTIE = {
    'pis': ('#1A2973','PiS|Prawo i Sprawiedliwość|Prawa i Sprawiedliwości|Prawem i Sprawiedliwością'),
    'ko': ('#ff9348','KO|PO|Koalicja Obywatelska|Koalicji Obywatelskiej|Koalicję Obywatelską|Koalicją Obywatelską|Platforma Obywatelska|Platformy Obywatelskiej|Platforma|Platformy|Platformie|Platformę'),
    'psl': ('#66d574','PSL|Polskie Stronnictwo Ludowe|Polskiego Stronnictwa Ludowego|ludowcy|ludowcom|ludowców|ludowcami|Ludowcy'),
    'pl2050': ('#ffe354','Polska 2050|Polski 2050|Polskę 2050|Polsce 2050|Polską 2050'),
    'lewica': ('#ff656f','Nowa Lewica|Nowej Lewicy|Nową Lewicę|Nową Lewicą|Lewica|Lewicę|Lewicy|Lewicą|NL'),
    'sld': ('#ff5355','SLD|Sojusz Lewicy Demokratycznej'),
    'wiosna': ('#fa89be','Wiosna|Wiosny|Wiośnie'),
    'razem': ('#ed83cf','Razem'),
    'korona': ('#efb641','Konfederacja Korony Polskiej|Konfederacji Korony Polskiej|Korona|Koroną|Koronę|Korony|Koronie|KKP'),
    'konf': ('#939fff','Konfederacja|Konfederacji|Konfederacją|Konfederację'),
    'rn': ('#0b6037','Ruch Narodowy|Ruchu Narodowego|narodowcy|Narodowcy|narodowców|narodowcami'),
    'nn': ('#00b9dc','Nowa Nadzieja|Nowej Nadziei|Nową Nadzieję'),
    'solid': ('#ff827b','„Solidarność”|„Solidarności”|„Solidarnością”|Solidarność|Solidarności'),
    'rp': ('#5ad6bd','Rozwój Plus|Rozwoju Plus|Rozwojem Plus'),
    'cent': ('#b9da7a','Centrum dla Polski|Centrum'),
    'td': ('#c7e450','Trzecia Droga|Trzeciej Drogi|Trzecią Drogę|Trzecią Drogą|Trzeciej Drodze'),
    'sam': ('#66e3c7','Samorządna Rzeczpospolita|Samorządnej Rzeczypospolitej|Tak! Dla Polski|TAK! Dla Polski'),
    'gd': ('#ffb796','Porozumienie Gdańskie|Porozumienia Gdańskiego|Porozumieniu Gdańskiemu'),
    'praca': ('#e99dfb','Polska Pracująca|Polski Pracującej|Polskę Pracującą|Polską Pracującą|Polsce Pracującej'),
    'chd': ('#9bdeae','Chrześcijańska Demokracja|Chrześcijańskiej Demokracji|Chrześcijańską Demokrację'),
    'lid': ('#ff889a','Lewica i Demokraci|Lewicy i Demokratów|LiD'),
    'postep': ('#ff83b0','Partia Postępu|Partii Postępu|Partią Postępu|Partię Postępu'),
    'nar': ('#e3ce88','Unia Narodowa|Unii Narodowej|Unię Narodową'),
    'palac': ('#BFC8CC','PdR|Porozumienie dla Rzeczypospolitej|Porozumienia dla Rzeczypospolitej|Porozumieniu dla Rzeczypospolitej|Porozumieniem dla Rzeczypospolitej|Blok Prezydencki|Bloku Prezydenckiego|Blokiem Prezydenckim|BBWR'),
    'obyw': ('#ffa673','Ruch Obywatelski|Ruchu Obywatelskiego'),
    'zl': ('#fa698e','Zjednoczona Lewica|Zjednoczonej Lewicy|Zjednoczoną Lewicę|Zjednoczoną Lewicą'),
    'wd': ('#67d9ff','Wolni Demokraci|Wolnych Demokratów|Wolnym Demokratom|Wolnymi Demokratami'),
}
forms={f:k for k,(_,a) in PARTIE.items() for f in a.split('|')}
pattern=re.compile(r'(?<!\w)(?:'+'|'.join(map(re.escape,sorted(forms,key=len,reverse=True)))+r')(?!\w)')
css='<style id="barwy">\n'+'.partia{font-weight:600;letter-spacing:normal}\n'+''.join(
    f'.partia.{k}{{background-color:{color};color:#fff}}\n' if k in ('rn','pis') else
    f'.partia.{k}{{color:{color}}}\n' for k,(color,_) in PARTIE.items())+'</style>'
def barwy(doc):
    doc=re.sub(r'<style id="barwy">.*?</style>\s*','',doc,flags=re.S)
    doc=re.sub(r'<span class="partia [a-z0-9]+">([^<>]+)</span>',r'\1',doc)
    doc=re.sub(r'<b style="color:#[0-9a-fA-F]{6}">([^<>]+)</b>',r'\1',doc)
    doc=doc.replace('</style>', '</style>\n'+css+'\n',1).replace('</style>\n\n','</style>\n',1)
    # Pomiń atrybuty, CSS, tytuł karty, metryki archiwalne i tekst źródłowy cytatów.
    def mark(m):
        part=m[0]
        if part.startswith('<'): return part
        def name(hit):
            t=hit[0]
            if t=='Razem' and re.match(r'\s+\d',part[hit.end():]):return t
            return f'<span class="partia {forms[t]}">{t}</span>'
        return pattern.sub(name,part)
    return re.sub(r'<(style|title|script|figcaption|blockquote)\b[^>]*>.*?</\1>|<!--.*?-->|<[^>]+>|[^<]+',mark,doc,flags=re.S)
if __name__=='__main__':
    for file in sorted((Path(__file__).resolve().parent.parent / 'Scenariusz').glob('*.html')):
        before=file.read_text(encoding='utf-8')
        after=barwy(before)
        assert barwy(after)==after, file
        if before!=after:file.write_text(after,encoding='utf-8')
        print(file.name,after.count('class="partia '))
