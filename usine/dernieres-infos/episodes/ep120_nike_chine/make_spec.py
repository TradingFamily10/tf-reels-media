import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep120_nike_chine'
D = f'/home/claude/kit/episodes/{EP}'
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
def two(n, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(f"{n}b"), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)
SA = "StockAnalysis · 17 déc. 2026"; RT = "Reuters via MarketScreener · 18 déc. 05h52 ET"
SF = "Startup Fortune · 18 déc. 2026"; GY = "GuruFocus via Yahoo Finance · 17 déc. 2026"

t = cur()
beat(two("0", "Comment"),
 [{"type": "date", "text": "VENDREDI 18 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "bigtitle", "lines": ["NIKE DIVISÉ PAR 2", "MAIS POURQUOI ?"], "at_word": 0},
  {"type": "stock", "key": "NKE", "name": "Nike", "sub": "68,49 $ (févr.) → 34,01 $ (17 déc.)", "pct": "≈ −50 %", "up": False, "size": "big", "y": 1520, "at_word": 0},
  {"type": "source", "text": "plus haut sur 52 semaines vs clôture du 17 déc. · " + SA}])
t = cur()
beat(two("1", "résultats"),
 [{"type": "news", "at_word": 0, "left": "NIKE", "right": "17 DÉC. 2026", "tag": "RÉSULTATS T2",
   "headline": "Nike rate les attentes : ventes en baisse dans toutes ses grandes régions",
   "highlight": "rate les attentes", "sub": "publié après la clôture de Wall Street · " + SA}])
t = cur()
beat(scr("2"),
 [{"type": "screen_counter", "logo": "NKE", "kicker": "CHIFFRE D'AFFAIRES · T2", "value_from": 0, "value_to": 11, "decimals": 0,
   "suffix": " Md$", "color": "red", "pill": "−11 % SUR UN AN", "desc": "11,02 Md$ (sept.-nov. 2026) · 12,43 Md$ un an plus tôt · " + SA}])
t = cur()
beat(scr("3"),
 [{"type": "screen_duo",
   "a": {"kicker": "ATTENDU", "logo": "NKE", "value_to": 11.10, "decimals": 2, "suffix": " Md$", "color": "gold", "desc": "consensus des analystes"},
   "b_at_word": w(t, "Encore"),
   "b": {"kicker": "PUBLIÉ", "logo": "NKE", "value_to": 11.02, "decimals": 2, "suffix": " Md$", "color": "red", "desc": SA + " · " + SF}}])
t = cur()
beat(clip("4"),
 [{"type": "tickers", "title": "AVANT L'OUVERTURE · 18 DÉC.", "rows": [
    {"key": "NKE", "name": "Nike", "pct": "≈ −3 %", "up": False, "at_word": w(t, "Nike")},
    {"key": "MU", "name": "Micron", "pct": "−5,4 %", "up": False, "at_word": w(t, "Micron")}]},
  {"type": "source", "text": RT}])
t = cur()
beat(two("5", "perdu"),
 [{"type": "stock", "key": "NKE", "name": "Nike", "sub": "depuis le 1er janvier 2026", "pct": "−46 %", "up": False, "size": "big", "y": 1480, "at_word": 0},
  {"type": "source", "text": "Sportico via " + SF}])
t = cur()
beat(clip("6"),
 [{"type": "bigtitle", "lines": ["QUI FAIT TOMBER", "LE ROI DE LA BASKET ?"], "at_word": 1}])
t = cur()
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(two("8", "ventes"),
 [{"type": "bigtitle", "lines": ["COUPABLE N°1 :", "LA CHINE"], "at_word": w(t, "Coupable")},
  {"type": "stock", "key": "NKE", "name": "Nike · Grande Chine", "sub": "1,01 Md$ sur le trimestre", "pct": "−29 %", "up": False, "y": 1500, "at_word": w(t, "ventes")},
  {"type": "source", "text": SA + " · " + SF}])
t = cur()
beat(clip("9"),
 [{"type": "news", "at_word": 0, "left": "REUTERS", "right": "18 DÉC. 2026", "tag": "NIKE",
   "headline": "Le plus fort recul des ventes en Chine depuis que Nike détaille la région",
   "highlight": "plus fort recul", "sub": RT}])
t = cur()
beat(scr("10"),
 [{"type": "tickers", "title": "VENTES PAR RÉGION", "rows": [
    {"name": "Amérique du Nord", "pct": "−8 %", "up": False, "at_word": w(t, "Amérique")},
    {"name": "Europe (EMEA)", "pct": "−12 %", "up": False, "at_word": w(t, "Europe")},
    {"name": "Asie & Am. latine", "pct": "−3 %", "up": False, "at_word": w(t, "Asie")},
    {"name": "Grande Chine", "pct": "−29 %", "up": False, "at_word": w(t, "tout")}]},
  {"type": "source", "text": SA}])
t = cur()
beat(clip("11"),
 [{"type": "stock", "key": "NKE", "name": "Jordan Brand", "sub": "Amérique du Nord · sept.-nov. 2026", "pct": "−13 %", "up": False, "size": "big", "y": 1480, "at_word": w(t, "Jordan")},
  {"type": "source", "text": SA}])
t = cur()
beat(scr("12"),
 [{"type": "screen_counter", "logo": "NKE", "kicker": "DROITS DE DOUANE · SURCOÛT", "value_from": 0, "value_to": 1, "decimals": 0, "prefix": "> ",
   "suffix": " Md$", "color": "red", "pill": "EXERCICE 2027", "desc": "selon la direction · " + GY}])
t = cur()
beat(clip("13"),
 [{"type": "bigtitle", "lines": ["GRAND MÉNAGE", "DANS LES STOCKS"], "at_word": w(t, "stocks")},
  {"type": "source", "text": "surplus réduit, annulations sur les produits lents · " + GY}])
t = cur()
beat(clip("14"),
 [{"type": "ticket", "at_word": 0, "title": "NIKE · EXERCICE 2027", "subtitle": "Prévision maintenue",
   "rows": [["Ventes", "baisse à 1 chiffre", "NKE"], ["Marge opé. ajustée", "≈ 6 %"]], "total": ["BPA ajusté", "1,15 – 1,35 $"]},
  {"type": "source", "text": SA + " · " + GY}])
t = cur()
beat(clip("15"),
 [{"type": "bigtitle", "lines": ["PROCHAIN VERDICT :", "LE PRINTEMPS"], "at_word": 0},
  {"type": "source", "text": "résultats du 3e trimestre au printemps 2027 · " + SF}])
t = cur()
beat(two("16", "fin"),
 [{"type": "bigtitle", "lines": ["PASSAGE À VIDE…", "OU FIN D'UN RÈGNE ?"], "at_word": 1}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Nike : les résultats lus à chaud, la tête froide",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
 cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "18 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "question", "hook_formula": "question directe",
 "cta_angle": "Pendant que d'autres découvrent les résultats le lendemain, on les lit à chaud, la tête froide",
 "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": [
  "https://stockanalysis.com/news/nke-q2-fy2027-earnings-miss/",
  "https://www.marketscreener.com/news/us-stock-futures-dip-as-chip-rally-pauses-micron-nike-slide-after-results-ce7850ddd08ef62d",
  "https://startupfortune.com/nike-misses-on-sales-as-greater-china-falls-29-and-shares-slip-after-hours/",
  "https://finance.yahoo.com/markets/stocks/articles/nike-nke-q2-2027-earnings-232049191.html"],
 "broll_credits": "broll_credits.json", "beats": [B[i] for i in [0,1,2,3,4,5,6,8,9,7,10,11,12,13,14,15,16,17]]}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats ok")
