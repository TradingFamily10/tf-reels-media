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
CX = json.load(open(f'{D}/cx.json')) if os.path.exists(f'{D}/cx.json') else {}
def clip(n): return {"clip": f"b{n}.mp4", "ss": CX.get(str(n)+"_ss", 1), "cx": CX.get(str(n), 0.5), "inset": 0}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def cur(): return T[len(B)][0]
def two(n, n2, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(n2), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)

SA = "Census Bureau via StockAnalysis · 28 déc. 2026"
PB = "Census Bureau via Le Private Banker · 28 déc. 2026"
DD = "The Deep Dive · 29 déc. 2026"
MW = "Moneywise · 28 déc. 2026"
# 0 hook breaking
t = cur()
beat(two("0", "0b", "pourtant"),
 [{"type": "date", "text": "MARDI 29 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["ÉTATS-UNIS", "DÉFICIT RECORD", "MALGRÉ LES TAXES"]},
  {"type": "stock", "key": "USD", "name": "Déficit commercial US", "sub": "biens · novembre 2026", "pct": "RECORD", "up": False, "y": 1500, "at_word": w(t, "déficit")}])
# 1
t = cur()
beat(scr("1"), [{"type": "screen_counter", "logo": "USD", "kicker": "DÉFICIT DES BIENS · NOVEMBRE 2026", "value_from": 0, "value_to": 162.7, "decimals": 1,
   "prefix": "", "suffix": "", "color": "red", "pill": "MILLIARDS DE DOLLARS EN UN MOIS", "desc": SA}])
# 2
t = cur()
beat(clip("2"), [{"type": "bigtitle", "lines": ["JAMAIS VU", "DEPUIS 1989"], "at_word": w(t, "jamais")},
  {"type": "source", "text": "début des relevés en janvier 1989 · " + SA}])
# 3
t = cur()
beat(scr("3"), [{"type": "screen_duo", "a": {"kicker": "ATTENDU · MD$", "logo": "USD", "value_to": 146, "decimals": 0, "prefix": "≈ ", "suffix": "", "color": "white", "desc": "consensus · " + DD},
   "b_at_word": w(t, "milliards"), "b": {"kicker": "PUBLIÉ · MD$", "logo": "USD", "value_to": 162.7, "decimals": 1, "prefix": "", "suffix": "", "color": "red", "desc": SA}}])
# 4
t = cur()
beat(clip("4"), [{"type": "ticket", "title": "NOVEMBRE 2026", "subtitle": "commerce de biens des États-Unis",
   "rows": [["Importations", "373,6 Md$", "USD"], ["Exportations", "210,9 Md$", "USD"]], "total": ["DÉFICIT", "162,7 Md$", "USD"], "at_word": w(t, "importations")},
  {"type": "source", "text": SA}])
# 5
t = cur()
beat(clip("5"), [{"type": "stock", "key": "USD", "name": "Exportations US", "sub": "210,9 Md$ · novembre 2026", "pct": "−3 %", "up": False, "size": "big", "y": 1500, "at_word": w(t, "exportations")},
  {"type": "source", "text": SA}])
# 6
t = cur()
beat(clip("6"), [{"type": "bigtitle", "lines": ["MAIS QU'ACHÈTENT-ILS", "AUTANT ?"], "at_word": 1}])
# 7 CTA court
t = cur()
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_38e4f34b.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 8
t = cur()
beat(clip("8"), [{"type": "bigtitle", "lines": ["LES MACHINES", "DE L'IA"], "at_word": w(t, "machines")}])
# 9
t = cur()
beat(two("9", "9b", "télécoms"), [{"type": "news", "at_word": w(t, "181"), "left": "CENSUS BUREAU", "right": "28 DÉC. 2026", "tag": "BIENS D'ÉQUIPEMENT",
   "headline": "Importations record de 181,5 milliards de dollars : ordinateurs, puces et télécoms en tête", "highlight": "181,5 milliards de dollars", "sub": PB}])
# 10
t = cur()
beat(scr("10"), [{"type": "screen_duo", "a": {"kicker": "PART DES IMPORTATIONS US", "value_to": 48.6, "decimals": 1, "prefix": "", "suffix": " %", "color": "white", "desc": "biens d'équipement · novembre 2026 · " + PB},
   "b_at_word": w(t, "77"), "b": {"kicker": "SUR UN AN", "value_to": 77, "decimals": 0, "prefix": "+", "suffix": " %", "color": "green", "desc": "importations de biens d'équipement · " + PB}}])
# 11
t = cur()
beat(clip("11"), [{"type": "stock", "key": "TSM", "name": "TSMC", "sub": "Taïwan", "y": 420, "at_word": w(t, "TSMC")},
  {"type": "stock", "key": "SSU", "name": "Samsung Electronics", "sub": "Corée du Sud", "y": 620, "at_word": w(t, "Samsung")},
  {"type": "source", "text": "plus gros déficits US : Corée du Sud, Taïwan, Vietnam, Mexique (octobre) · " + DD}])
# 12
t = cur()
beat(scr("12"), [{"type": "screen_counter", "logo": "USD", "kicker": "CROISSANCE US · 4E TRIMESTRE 2026", "value_from": 0, "value_to": 0.8, "decimals": 1,
   "prefix": "", "suffix": " %", "color": "red", "pill": "ESTIMATION GDPNOW, FED D'ATLANTA", "desc": "rythme annualisé · " + MW}])
# 13
t = cur()
beat(clip("13"), [{"type": "bigtitle", "lines": ["−2,38 POINTS", "DUS AU COMMERCE"], "at_word": w(t, "retire")},
  {"type": "source", "text": "GDPNow, Fed d'Atlanta · " + MW}])
# 14
t = cur()
beat(clip("14"), [{"type": "date", "text": "JEUDI 7 JANVIER 2027 · RAPPORT COMPLET", "until_beat": 0},
  {"type": "bigtitle", "lines": ["7 JANVIER,", "LE RAPPORT COMPLET"], "at_word": w(t, "7")},
  {"type": "source", "text": "biens et services · " + SA}])
# 15
t = cur()
beat(clip("15"), [{"type": "bigtitle", "lines": ["MOTEUR…", "OU GOUFFRE ?"], "at_word": 0}])
# 16 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Déficit US record : l'IA coûte une fortune à l'Amérique. Ce que ça change",
   "imgs": ["tg_4b2fa9a8.jpg", "tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
 cta="long", endcard={"duration": 1.2, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep151_deficit_record", "date_label": "29 décembre 2026", "brand": "Invest Family Fr", "hook_type": "breaking",
 "hook_formula": "contre-intuitif", "cta_angle": "Chaque matin, je fais le tri dans le bruit pour toi", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://stockanalysis.com/news/us-goods-trade-deficit-november-2026/",
  "https://leprivatebanker.com/2026/12/28/u-s-goods-trade-deficit-widens-to-a-record-162-7-billion-in-november-as-capital-goods-imports-hit-181-5-billion/",
  "https://thedeepdive.ca/us-goods-trade-deficit-hits-record-162-7-billion-as-ai-hardware-imports-surge/",
  "https://moneywise.com/news/economy/us-trade-deficit-record-goods-imports-november-2026",
  "https://www.xtb.com/en/market-analysis/morning-wrap-wall-street-stabilizes-precious-metals-recover-loses-after-the-sell-off-29-12-2026"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
