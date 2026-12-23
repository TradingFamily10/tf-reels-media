import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
D = '/home/claude/kit/episodes/ep133_cadence_logiciels'
exec(open(f'{D}/beats_text.py').read())
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = json.load(open(f'{D}/cx.json')) if os.path.exists(f'{D}/cx.json') else {}
SS = json.load(open(f'{D}/ss.json')) if os.path.exists(f'{D}/ss.json') else {}
def clip(n): return {"clip": f"b{n}.mp4", "ss": SS.get(str(n), 1), "cx": CX.get(str(n), 0.5), "inset": 0}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def cur(): return T[len(B)][0]
def two(n, n2, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(n2), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)
KG = "KoalaGains · 22 déc. 2026"
UW = "Unusual Whales · 22 déc. 2026"
GF = "GuruFocus · 22 déc. 2026"
TK = "TradingKey · 22 déc. 2026"
BZ = "Benzinga · 23 déc. 2026"
SN = "StockNews.ai · 22 déc. 2026"
t = cur()
beat(two("0", "0b", "Cadence"),
 [{"type": "date", "text": "MERCREDI 23 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["TOUT LE MONDE", "REGARDE NVIDIA…", "LE CHOC EST AILLEURS"]},
  {"type": "stock", "key": "CDNS", "name": "Cadence", "sub": "Nasdaq · mardi 22 déc.", "pct": "−13,9 %", "up": False, "size": "big", "y": 1540, "at_word": w(t, "Cadence")}])
t = cur()
beat(scr("1"),
 [{"type": "screen_duo", "a": {"kicker": "CADENCE · LUNDI", "logo": "CDNS", "value_to": 322.41, "decimals": 2, "suffix": " $", "color": "gold", "desc": "clôture 21 déc. · " + UW},
   "b_at_word": w(t, "277"), "b": {"kicker": "CADENCE · MARDI", "logo": "CDNS", "value_to": 277.71, "decimals": 2, "suffix": " $", "color": "red", "desc": "clôture 22 déc. · " + GF}}])
t = cur()
beat(scr("2"),
 [{"type": "screen_counter", "logo": "CDNS", "kicker": "VALEUR BOURSIÈRE EFFACÉE", "value_from": 0, "value_to": 13, "decimals": 0, "prefix": "−", "suffix": " Md$",
   "color": "red", "pill": "EN UNE SEULE SÉANCE", "desc": "≈ 96,5 → 83,1 Md$ de capitalisation · calcul d'après " + UW}])
t = cur()
beat(clip("3"),
 [{"type": "stock", "key": "SNPS", "name": "Synopsys", "sub": "le grand rival · 22 déc.", "pct": "> −10 %", "up": False, "size": "big", "y": 1440, "at_word": w(t, "Synopsys")},
  {"type": "source", "text": KG}])
t = cur()
beat(clip("4"),
 [{"type": "tickers", "title": "MARDI 22 DÉCEMBRE", "rows": [
    {"name": "Semi-conducteurs (SOX) · plus de", "pct": "−4 %", "at_word": w(t, "indice"), "key": "NDAQ"},
    {"name": "Nasdaq Composite", "pct": "−1,08 %", "at_word": w(t, "lâché"), "key": "NDAQ"},
    {"name": "Secteur tech S&P (XLK)", "pct": "−2,28 %", "at_word": w(t, "plus"), "key": "NDAQ"}]},
  {"type": "source", "text": KG + " · " + SN}])
t = cur()
beat(clip("5"),
 [{"type": "bigtitle", "lines": ["CADENCE NE FABRIQUE", "AUCUNE PUCE"], "at_word": 0}])
t = cur()
beat(clip("6"),
 [{"type": "bigtitle", "lines": ["ELLE VEND", "LES LOGICIELS", "QUI LES DESSINENT"], "at_word": 0},
  {"type": "source", "text": TK}])
t = cur()
beat(clip("7"),
 [{"type": "bigtitle", "lines": ["POURQUOI", "UNE TELLE PANIQUE ?"], "at_word": 0}])
t = cur()
beat(clip("8"),
 [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(clip("9"),
 [{"type": "news", "at_word": 0, "left": "CONGRÈS AMÉRICAIN", "right": "21 DÉC. 2026", "tag": "EXPORT DE PUCES",
   "headline": "La Chambre adopte le paquet de contrôles à l'export vers la Chine : MATCH Act, AI Overwatch Act",
   "highlight": "contrôles à l'export", "sub": KG}])
t = cur()
beat(scr("10"),
 [{"type": "screen_counter", "logo": "USD", "kicker": "VOTE À LA CHAMBRE", "value_from": 0, "value_to": 331, "decimals": 0, "suffix": " – 0",
   "color": "gold", "pill": "SIGNATURE DE TRUMP ATTENDUE", "desc": BZ}])
t = cur()
beat(clip("11"),
 [{"type": "news", "at_word": w(t, "craignent"), "left": "MARCHÉS", "right": "22 DÉC. 2026", "tag": "LOGICIELS DE CONCEPTION",
   "headline": "La crainte : des restrictions étendues aux logiciels de conception de puces",
   "highlight": "logiciels de conception", "sub": TK}])
t = cur()
beat(scr("12"),
 [{"type": "screen_counter", "logo": "CDNS", "kicker": "PART DE LA CHINE DANS LES VENTES", "value_from": 0, "value_to": 15, "decimals": 0, "prefix": "≈ ", "suffix": " %",
   "color": "red", "pill": "CADENCE · EXPOSITION CHINE", "desc": "15 à 16 % du chiffre d'affaires · " + TK + " · " + KG}])
t = cur()
beat(clip("13"),
 [{"type": "stock", "key": "CDNS", "name": "Cadence", "sub": "vs plus haut 52 sem. (416,69 $)", "pct": "−33 %", "up": False, "size": "big", "y": 1440, "at_word": w(t, "perdu")},
  {"type": "source", "text": GF}])
t = cur()
beat(scr("14"),
 [{"type": "screen_counter", "logo": "USD", "kicker": "HAUSSE DE LA FED EN JANVIER", "value_from": 0, "value_to": 82.7, "decimals": 1, "suffix": " %",
   "color": "red", "pill": "PROBABILITÉ · CME FEDWATCH", "desc": BZ}])
t = cur()
beat(clip("15"),
 [{"type": "ticket", "at_word": 0, "title": "À SURVEILLER", "subtitle": "calendrier",
   "rows": [["Bientôt", "Signature de la loi (Trump)", "USD"], ["Janvier", "Réunion de la Fed", "USD"], ["≈ 16 févr.", "Résultats annuels Cadence", "CDNS"]],
   "total": ["Chine", "≈ 15 % des ventes"]},
  {"type": "source", "text": UW + " · " + TK}])
t = cur()
beat(two("16", "0b", "début"),
 [{"type": "bigtitle", "lines": ["COUP DE PANIQUE…", "OU GUERRE DES LOGICIELS ?"], "at_word": w(t, "début")}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Cadence −13,9 % : ce que personne n'a vu venir", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
   "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
 cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep133_cadence_logiciels", "date_label": "23 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "breaking", "hook_formula": "personne n'en parle",
 "cta_angle": "Pendant que tout le monde fixait Nvidia, sur mon Telegram on regardait ailleurs", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://koalagains.com/daily-top-movers/top-losers/details/584660c4-95c6-44d0-9d5a-508479e64e1e",
  "https://unusualwhales.com/news/cadence-design-systems-stock-falls-tech-selloff-2026-12-22",
  "https://www.gurufocus.com/news/9268183/cadence-design-systems-cdns-falls-139-gf-score-98100",
  "https://www.gurufocus.com/news/9267785/cadence-design-systems-cdns-stock-is-down-76-today-chip-stocks-sell-off",
  "https://www.tradingkey.com/news/market-movers/262358254-market-movers-cdns-20261222",
  "https://headstart.news/articles/91ba37eb5e9d5503a167e8491870c35d",
  "https://stocknews.ai/market-movers",
  "https://www.benzinga.com/markets/equities/26/12/64398307/stock-market-today-dow-sp-500-futures-rise-ahead-of-pce-inflation-data-spcx-ant-kodk-in-focus"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
