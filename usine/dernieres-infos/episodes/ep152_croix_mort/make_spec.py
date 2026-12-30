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

AP = "AP via BNN Bloomberg · 29 déc. 2026"
SX = "Saxo · 30 déc. 2026"
ST = "StockTitan · 29 déc. 2026"
# 0 hook chip
t = cur()
beat(two("0", "0b", "vrai"),
 [{"type": "date", "text": "MERCREDI 30 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "≈ −25 % depuis janvier", "pct": "−1,2 %", "up": False, "size": "big", "y": 1480, "at_word": w(t, "Nvidia")},
  {"type": "bigtitle", "lines": ["LE VRAI SIGNAL", "EST AILLEURS"], "at_word": w(t, "vrai")}])
# 1
t = cur()
beat(clip("1"), [{"type": "bigtitle", "lines": ["CROIX DE LA MORT", "SUR LE S&P 500"], "at_word": w(t, "croix")},
  {"type": "stock", "key": "SPX", "name": "S&P 500", "sub": "clôture mar. 29/12 · 7 393,40 pts", "pct": "−0,3 %", "up": False, "y": 1480, "at_word": w(t, "S&P")},
  {"type": "source", "text": ST + " · " + SX}])
# 2
t = cur()
beat(scr("2"), [{"type": "screen_gauge", "kicker": "« DEATH CROSS » · S&P 500", "pill": "1RE FOIS DEPUIS AVRIL 2025", "desc": "moyenne 50 jours sous moyenne 200 jours · " + ST}])
# 3
t = cur()
beat(scr("3"), [{"type": "screen_duo", "a": {"kicker": "MOYENNE COURTE", "logo": "SPX", "value_to": 50, "decimals": 0, "prefix": "", "suffix": " j", "color": "red", "desc": "passe dessous ↓"},
  "b_at_word": w(t, "200"), "b": {"kicker": "MOYENNE LONGUE", "logo": "SPX", "value_to": 200, "decimals": 0, "prefix": "", "suffix": " j", "color": "white", "desc": "S&P 500 · " + SX}}])
# 4
t = cur()
beat(clip("4"), [{"type": "bigtitle", "lines": ["UN SIGNAL", "DE FAIBLESSE"], "at_word": w(t, "signal")},
  {"type": "source", "text": "lecture d'une partie des traders · " + ST}])
# 5
t = cur()
beat(two("5", "5b", "Nvidia"), [{"type": "tickers", "title": "WALL STREET · CLÔTURE MAR. 29/12", "rows": [
  {"name": "Micron", "key": "MU", "pct": "−4,5 %", "at_word": w(t, "Micron"), "up": False},
  {"name": "Nvidia", "key": "NVDA", "pct": "−1,2 %", "at_word": w(t, "Nvidia"), "up": False},
  {"name": "Alphabet", "key": "GOOGL", "pct": "−1,6 %", "at_word": w(t, "Nvidia") + 1, "up": False}]},
  {"type": "source", "text": AP}])
# 6
t = cur()
beat(scr("6"), [{"type": "screen_counter", "logo": "NVDA", "kicker": "NVIDIA · DEPUIS JANVIER 2026", "value_from": 0, "value_to": -25, "decimals": 0,
   "prefix": "≈ ", "suffix": " %", "color": "red", "pill": "APRÈS SON RECORD D'OCTOBRE", "desc": AP}])
# 7
t = cur()
beat(clip("7"), [{"type": "bigtitle", "lines": ["QUI TIRE WALL STREET", "VERS LE BAS ?"], "at_word": w(t, "qui")}])
# 8 CTA court
t = cur()
beat(clip("8"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 9
t = cur()
beat(clip("9"), [{"type": "bigtitle", "lines": ["SUSPECT N°1 :", "LE TAUX À 10 ANS"], "at_word": w(t, "suspect")},
  {"type": "stock", "key": "USD", "name": "Taux US à 10 ans", "sub": "clôture 5,06 % · mar. 29/12", "pct": "5,06 %", "up": False, "y": 1480, "at_word": w(t, "taux")}])
# 10
t = cur()
beat(scr("10"), [{"type": "screen_counter", "logo": "USD", "kicker": "TAUX US À 10 ANS · MAR. 29/12", "value_from": 4.9, "value_to": 5.10, "decimals": 2,
   "prefix": "", "suffix": " %", "color": "red", "pill": "PLUS HAUT DEPUIS PRÈS DE 4 SEMAINES", "desc": "plus haut en séance · clôture 5,06 % · " + AP}])
# 11
t = cur()
beat(clip("11"), [{"type": "bigtitle", "lines": ["OBLIGATIONS > 5 %", "ACTIONS CHÈRES −"], "at_word": w(t, "5")},
  {"type": "source", "text": "taux 10 ans 5,06 %, 30 ans 5,46 % · " + SX}])
# 12
t = cur()
beat(two("12", "12b", "Chine"), [{"type": "news", "at_word": w(t, "loi"), "left": "WASHINGTON", "right": "VENDREDI", "tag": "PUCES & CHINE",
   "headline": "Une loi américaine durcit l'accès de la Chine aux puces et machines avancées", "highlight": "puces et machines avancées", "sub": AP}])
# 13
t = cur()
beat(scr("13"), [{"type": "screen_duo", "a": {"kicker": "MÉNAGES US · NOV.", "logo": "USD", "value_to": 102.4, "decimals": 1, "prefix": "", "suffix": "", "color": "white", "desc": "Conference Board"},
  "b_at_word": w(t, "10"), "b": {"kicker": "DÉCEMBRE 2026", "logo": "USD", "value_to": 92.2, "decimals": 1, "prefix": "", "suffix": "", "color": "red", "desc": "−10,2 points · " + SX}}])
# 14
t = cur()
beat(clip("14"), [{"type": "stock", "key": "SPX", "name": "S&P 500", "sub": "à 5,5 % de son record d'octobre", "pct": "≈ +8 % EN 2026", "up": True, "size": "big", "y": 1480, "at_word": w(t, "S&P")},
  {"type": "source", "text": AP}])
# 15
t = cur()
beat(clip("15"), [{"type": "date", "text": "CE SOIR · 20 H (PARIS) · MINUTES DE LA FED", "until_beat": 0},
  {"type": "bigtitle", "lines": ["CE SOIR 20 H :", "LES MINUTES DE LA FED"], "at_word": w(t, "20")},
  {"type": "source", "text": "réunion de décembre, hausse des taux · " + AP}])
# 16
t = cur()
beat(clip("16"), [{"type": "bigtitle", "lines": ["COUP DE FROID…", "OU CORRECTION ?"], "at_word": 0}])
# 17 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Croix de la mort sur le S&P 500 : ce que ça change vraiment",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
 cta="long", endcard={"duration": 1.2, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep152_croix_mort", "date_label": "30 décembre 2026", "brand": "Invest Family Fr", "hook_type": "chip",
 "hook_formula": "personne n'en parle", "cta_angle": "22 000 personnes ont déjà une longueur d'avance, il ne manque plus que toi", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.bnnbloomberg.ca/investing/2026/12/29/stocks-close-lower-on-wall-street-as-another-pullback-in-big-tech-shares-weighs-on-market/",
  "https://www.home.saxo/en-sg/content/articles/macro/asia-market-quick-take--30-december-2026-30122026",
  "https://www.stocktitan.net/articles/stock-market-today-live-december-29-2026"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
