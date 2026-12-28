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



LB = "Zhitong via Longbridge · 28 déc. 2026"
YF = "Reuters via Yahoo Finance · 17 déc. 2026"
FX = "FX Leaders · 28 déc. 2026"
FM = "Reuters via Free Malaysia Today · 28 déc. 2026"
XT = "XTB · 28 déc. 2026"
# 0 hook bignum
t = cur()
beat(two("0", "0b", "Tokyo"),
 [{"type": "hook_bignum", "value_to": 162, "prefix": "", "suffix": "", "unit": "YENS POUR 1 DOLLAR",
   "label": "162,7 ¥ lundi 28 déc. 2026 · plus bas depuis juillet", "logos": ["JPY", "USD"], "reveal_at_word": w(t, "yens"), "count_dur": 1.0},
  {"type": "source", "text": LB}])
# 1
t = cur()
beat(clip("1"), [{"type": "date", "text": "LUNDI 28 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "stock", "key": "JPY", "name": "Yen japonais", "sub": "162,7 ¥ pour 1 $ · lun. 28 déc.", "pct": "−0,5 %", "up": False, "y": 1500, "at_word": w(t, "yen")},
  {"type": "source", "text": LB}])
# 2
t = cur()
beat(scr("2"), [{"type": "screen_counter", "logo": "JPY", "kicker": "JUILLET 2026 · LE FOND", "value_from": 150, "value_to": 163.99, "decimals": 2,
   "prefix": "", "suffix": " ¥", "color": "red", "pill": "PLUS BAS DEPUIS LES ANNÉES 1980", "desc": "pour 1 dollar · " + YF}])
# 3
t = cur()
beat(scr("3"), [{"type": "screen_duo",
   "a": {"kicker": "DÉPENSÉS PAR TOKYO", "logo": "JPY", "value_to": 15400, "decimals": 0, "prefix": "", "suffix": "", "color": "gold", "desc": "milliards de yens · intervention de l'été 2026"},
   "b_at_word": w(t, "95"),
   "b": {"kicker": "SOIT ENVIRON", "logo": "USD", "value_to": 95, "decimals": 0, "prefix": "", "suffix": " Md$", "color": "gold", "desc": "avec l'aide de Washington · " + YF}}])
# 4
t = cur()
beat(clip("4"), [{"type": "news", "at_word": w(t, "Banque"), "left": "BANQUE DU JAPON", "right": "DÉC. 2026", "tag": "TOKYO",
   "headline": "Le taux directeur passe à 1,5 %, du jamais vu depuis 1995", "highlight": "depuis 1995", "sub": LB}])
# 5
t = cur()
beat(clip("5"), [{"type": "bigtitle", "lines": ["TAUX EN HAUSSE…", "YEN EN BAISSE"], "at_word": w(t, "yen")}])
# 6
t = cur()
beat(clip("6"), [{"type": "bigtitle", "lines": ["QUI FAIT", "PLONGER LE YEN ?"], "at_word": 0}])
# 7 CTA court
t = cur()
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_38e4f34b.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 8
t = cur()
beat(scr("8"), [{"type": "screen_duo",
   "a": {"kicker": "FED · TAUX DIRECTEUR", "logo": "USD", "value_to": 4.25, "decimals": 2, "prefix": "4-", "suffix": " %", "color": "gold", "desc": "depuis le 9 déc. 2026 · " + XT},
   "b_at_word": w(t, "Tokyo"),
   "b": {"kicker": "BANQUE DU JAPON", "logo": "JPY", "value_to": 1.5, "decimals": 1, "prefix": "", "suffix": " %", "color": "red", "desc": "plus haut depuis 1995 · " + LB}}])
# 9
t = cur()
beat(scr("9"), [{"type": "screen_gauge", "kicker": "HAUSSE DE LA FED EN JANVIER ?", "pill": "85 % DE PROBABILITÉ", "desc": "CME FedWatch · " + FM}])
# 10
t = cur()
beat(clip("10"), [{"type": "stock", "key": "USD", "name": "Dollar (indice DXY)", "sub": "sur 2026 · meilleure année depuis 2022", "pct": "+8 %", "up": True, "size": "big", "y": 1500, "at_word": w(t, "dollar")},
  {"type": "source", "text": FM}])
# 11
t = cur()
beat(clip("11"), [{"type": "tickers", "title": "FACE AU DOLLAR EN 2026", "rows": [
   {"name": "Euro", "pct": "−8,9 %", "at_word": w(t, "euro"), "up": False, "key": "EUR"},
   {"name": "Yen", "pct": "−3,2 %", "at_word": w(t, "pire"), "up": False, "key": "JPY"}]},
  {"type": "source", "text": "pire année de l'euro depuis 2015 · " + FM}])
# 12
t = cur()
beat(scr("12"), [{"type": "screen_counter", "logo": "JPY", "kicker": "OPTIONS SUR LE YEN · LUNDI", "value_from": 0, "value_to": 80, "decimals": 0,
   "prefix": "−", "suffix": " %", "color": "red", "pill": "UN MARCHÉ PRESQUE VIDE", "desc": "vs moyenne des 5 lundis précédents · " + LB}])
# 13
t = cur()
beat(clip("13"), [{"type": "news", "at_word": w(t, "Japon"), "left": "MINISTÈRE DES FINANCES", "right": "11 DÉC. 2026", "tag": "TOKYO",
   "headline": "Le Japon « n'hésitera pas » à agir de façon décisive si nécessaire", "highlight": "agir de façon décisive", "sub": "Satsuki Katayama · " + LB}])
# 14
t = cur()
beat(clip("14"), [{"type": "bigtitle", "lines": ["MERCREDI : LA FED", "21-22 JANV. : TOKYO"], "at_word": w(t, "mercredi")},
  {"type": "source", "text": FX}])
# 15
t = cur()
beat(clip("15"), [{"type": "bigtitle", "lines": ["AVANT…", "OU APRÈS LA FED ?"], "at_word": 0}])
# 16 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Yen à 162 : pourquoi Tokyo peut intervenir, et ce que ça change pour l'euro",
   "imgs": ["tg_1eaa56f0.jpg", "tg_38e4f34b.jpg", "tg_3435c02c_top.jpg"], "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
 cta="long", endcard={"duration": 1.2, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep148_yen_162", "date_label": "28 décembre 2026", "brand": "Invest Family Fr", "hook_type": "bignum",
 "hook_formula": "personne n'en parle", "cta_angle": "Si tu veux comprendre avant les autres au lieu de subir", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://longbridge.com/en/news/309858635",
  "https://finance.yahoo.com/markets/currencies/articles/explainer-japans-yen-intervention-dilemma-034919880.html",
  "https://www.fxleaders.com/news/2026/12/28/usd-jpy-forecast-dollar-hits-162-45-as-boj-hike-talk-fails-to-lift-yen/",
  "https://www.freemalaysiatoday.com/category/business/2026/12/28/euro-set-for-worst-year-since-2015-yen-on-intervention-watch",
  "https://www.xtb.com/fr/analyses-marches/nasdaq-100-avant-ouverture-puces-fed-28-12-2026"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
