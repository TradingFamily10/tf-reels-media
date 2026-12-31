import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
D = os.path.dirname(os.path.abspath(__file__))
exec(open(f'{D}/beats_text.py').read())
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = json.load(open(f'{D}/cx.json'))
def clip(n): return {"clip": f"b{n}.mp4", "ss": CX.get(str(n)+"_ss", 1), "cx": CX.get(str(n), 0.5), "inset": 0}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def cur(): return T[len(B)][0]
def two(n, n2, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(n2), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)

BO = "AFP via Boursorama · 31 déc. 2026"
RT = "Reuters via The Standard · 31 déc. 2026"
IV = "Reuters via Investing.com · 30 déc. 2026"
SW = "Bloomberg via Swissinfo · 31 déc. 2026"
EN = "Euronews · 31 déc. 2026"
# 0 hook breaking
t = cur()
beat(two("0", "0b", "cuivre"), [{"type": "date", "text": "JEUDI 31 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["CUIVRE +9 %", "UNE SIGNATURE", "DE TRUMP"]},
  {"type": "stock", "key": "CUIVRE", "name": "Cuivre · Londres (LME)", "sub": "jeu. 31/12 · AFP via Boursorama", "pct": "+9 %", "up": True, "size": "big", "y": 1520, "at_word": w(t, "bondit")}])
# 1
t = cur()
beat(clip("1"), [{"type": "stock", "key": "CUIVRE", "name": "Cuivre · New York", "sub": "plus forte hausse en séance · jeu. 31/12", "pct": "jusqu'à +18 %", "up": True, "y": 1480, "at_word": w(t, "New")},
  {"type": "source", "text": SW}])
# 2
t = cur()
beat(clip("2"), [{"type": "news", "at_word": w(t, "Maison"), "left": "MAISON-BLANCHE", "right": "MER. 30/12", "tag": "PROCLAMATION",
   "headline": "Les États-Unis imposent une taxe de 15 % sur les importations de cuivre raffiné", "highlight": "15 % sur les importations", "sub": RT}])
# 3
t = cur()
beat(scr("3"), [{"type": "screen_duo", "a": {"kicker": "1ER JANVIER 2027", "logo": "CUIVRE", "value_to": 15, "decimals": 0, "prefix": "", "suffix": " %", "color": "white", "desc": "taxe sur le cuivre raffiné"},
  "b_at_word": w(t, "doublera"), "b": {"kicker": "1ER JANVIER 2028", "logo": "CUIVRE", "value_to": 30, "decimals": 0, "prefix": "", "suffix": " %", "color": "red", "desc": "la taxe double · " + RT}}])
# 4
t = cur()
beat(two("4", "4b", "data"), [{"type": "bigtitle", "lines": ["RÉSEAUX, VOITURES,", "DATA CENTERS"], "at_word": w(t, "réseaux")},
  {"type": "source", "text": IV}])
# 5
t = cur()
beat(clip("5"), [{"type": "bigtitle", "lines": ["POURQUOI TAXER", "CE MÉTAL ?"], "at_word": w(t, "pourquoi")}])
# 6 CTA court
t = cur()
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 7
t = cur()
beat(scr("7"), [{"type": "screen_counter", "logo": "CUIVRE", "kicker": "CUIVRE CONSOMMÉ AUX ÉTATS-UNIS", "value_from": 0, "value_to": 50, "decimals": 0,
   "prefix": "≈ ", "suffix": " %", "color": "red", "pill": "IMPORTÉ CHAQUE ANNÉE", "desc": RT}])
# 8
t = cur()
beat(clip("8"), [{"type": "stock", "key": "CUIVRE", "name": "Chili", "sub": "part des importations US de cuivre raffiné", "pct": "46 %", "up": True, "y": 1480, "at_word": w(t, "Chili")},
  {"type": "source", "text": "devant le Canada, le Congo, le Pérou et le Mexique · " + RT}])
# 9
t = cur()
beat(clip("9"), [{"type": "tickers", "title": "LES 2 SEULES FONDERIES AMÉRICAINES", "rows": [
  {"name": "Freeport-McMoRan", "key": "FCX", "pct": "fonderie n°1", "at_word": w(t, "Freeport"), "up": True},
  {"name": "Rio Tinto", "key": "RIO", "pct": "fonderie n°2", "at_word": w(t, "Rio"), "up": True}]},
  {"type": "source", "text": RT}])
# 10
t = cur()
beat(clip("10"), [{"type": "news", "at_word": w(t, "analyste"), "left": "KCM TRADE · SYDNEY", "right": "31/12", "tag": "ANALYSE",
   "headline": "Selon Tim Waterer, la taxe vise clairement la domination chinoise du raffinage", "highlight": "domination chinoise du raffinage", "sub": RT}])
# 11
t = cur()
beat(clip("12"), [{"type": "stock", "key": "BRENT", "name": "Pétrole Brent", "sub": "88,83 $ le baril · jeu. 31/12 vers 10 h", "pct": "+5,35 %", "up": True, "size": "big", "y": 1480, "at_word": w(t, "Brent")},
  {"type": "source", "text": EN}])
# 12
t = cur()
beat(clip("13"), [{"type": "news", "at_word": w(t, "Trump"), "left": "NEW YORK TIMES", "right": "31/12", "tag": "IRAN",
   "headline": "Trump envisagerait de nouvelles frappes sur l'Iran, aucune décision finale", "highlight": "nouvelles frappes sur l'Iran", "sub": "selon le New York Times · " + EN}])
# 13
t = cur()
beat(scr("14"), [{"type": "screen_counter", "logo": "USD", "kicker": "TAUX AMÉRICAIN À 10 ANS · 31/12", "value_from": 4.8, "value_to": 5.14, "decimals": 2,
   "prefix": "", "suffix": " %", "color": "red", "pill": "1RE FIN D'ANNÉE > 5 % DEPUIS 2001 ?", "desc": SW}])
# 14
t = cur()
beat(two("15", "15b", "Chili"), [{"type": "bigtitle", "lines": ["1ER JANVIER : 15 %", "LE CHILI EXEMPTÉ ?"], "at_word": w(t, "Demain")},
  {"type": "source", "text": "Craig Lang, CRU · " + RT}])
# 15
t = cur()
beat(clip("16"), [{"type": "bigtitle", "lines": ["FREIN POUR L'IA…", "OU INFLATION ?"], "at_word": 0}])
# 16 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Cuivre taxé, pétrole en feu : ce qui change pour 2027",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
 cta="long", endcard={"duration": 1.2, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep156_cuivre_taxe", "date_label": "31 décembre 2026", "brand": "Invest Family Fr", "hook_type": "breaking",
 "hook_formula": "chiffre choc", "cta_angle": "Si tu veux comprendre avant les autres au lieu de subir", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.thestandard.com.hk/finance/article/352771/Trump-imposes-15-tariff-on-refined-copper-imports-from-January-1",
  "https://ca.investing.com/news/economy-news/us-to-impose-15-tariff-on-refined-copper-imports-prices-spike-5032885",
  "https://www.boursorama.com/bourse/actualites/l-europe-vue-en-baisse-lors-de-la-derniere-seance-de-2026-actualise-2615c54db5ec176681e5d4f27fe703e3",
  "https://www.swissinfo.ch/eng/oil-jump-weighs-on-stocks-and-bonds-into-year-end:-markets-wrap/92616744",
  "https://www.euronews.com/2026/12/31/oil-prices-jump-more-than-5-as-crude-heads-for-biggest-annual-gain-in-five-years"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
