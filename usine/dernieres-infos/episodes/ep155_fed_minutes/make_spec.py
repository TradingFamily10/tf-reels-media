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

AP = "AP via Finance in Time · 30 déc. 2026"
OF = "Option Finance · 30 déc. 2026"
EA = "Eurasia Business News · 30 déc. 2026"
GE = "GlobalEye24 · 30 déc. 2026"
# 0 hook bignum
t = cur()
beat(two("0", "0b", "marchés"),
 [{"type": "hook_bignum", "value_to": 85, "prefix": "", "suffix": " %", "unit": "DE CHANCES DE HAUSSE EN JANVIER",
   "label": "Fed · réunion des 26-27 janv. 2027 · CME via AP", "logos": ["USD", "SPX", "NVDA", "META"],
   "reveal_at_word": w(t, "marchés"), "count_dur": 1.0},
  {"type": "source", "text": AP}])
# 1
t = cur()
beat(clip("1"), [{"type": "date", "text": "MERCREDI 30 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "bigtitle", "lines": ["LES MINUTES", "DE LA FED"], "at_word": w(t, "compte")},
  {"type": "source", "text": "réunion des 8-9 décembre · " + EA}])
# 2
t = cur()
beat(clip("2"), [{"type": "news", "at_word": 0, "left": "RÉSERVE FÉDÉRALE", "right": "MER. 30/12", "tag": "MINUTES",
   "headline": "« Presque tous » les responsables jugent que d'autres hausses de taux seront appropriées", "highlight": "d'autres hausses de taux", "sub": AP}])
# 3
t = cur()
beat(scr("3"), [{"type": "screen_duo", "a": {"kicker": "HAUSSE CLASSIQUE", "logo": "USD", "value_to": 25, "decimals": 0, "prefix": "", "suffix": " pb", "color": "white", "desc": "un quart de point"},
  "b_at_word": w(t, "plus", 0), "b": {"kicker": "2 RESPONSABLES", "logo": "USD", "value_to": 25, "decimals": 0, "prefix": "> ", "suffix": " pb", "color": "red", "desc": "« si nécessaire » · " + OF}}])
# 4
t = cur()
beat(scr("4"), [{"type": "screen_counter", "logo": "USD", "kicker": "TAUX DIRECTEUR DE LA FED", "value_from": 3.5, "value_to": 4.25, "decimals": 2,
   "prefix": "4 – ", "suffix": " %", "color": "red", "pill": "APRÈS LA HAUSSE DE DÉCEMBRE", "desc": "fourchette 4 – 4,25 % · " + EA}])
# 5
t = cur()
beat(clip("5"), [{"type": "bigtitle", "lines": ["3E SÉANCE", "DE BAISSE D'AFFILÉE"], "at_word": w(t, "troisième")},
  {"type": "stock", "key": "SPX", "name": "S&P 500", "sub": "clôture mer. 30/12 · 7 331,44 pts", "pct": "−0,84 %", "up": False, "y": 1480, "at_word": w(t, "Wall")}])
# 6
t = cur()
beat(two("6", "6b", "secteurs"), [{"type": "tickers", "title": "WALL STREET · CLÔTURE MER. 30/12", "rows": [
  {"name": "S&P 500", "key": "SPX", "pct": "−0,84 %", "at_word": w(t, "S&P"), "up": False},
  {"name": "Nasdaq", "key": "NDAQ", "pct": "−0,83 %", "at_word": w(t, "perd"), "up": False},
  {"name": "Dow Jones", "key": "USD", "pct": "−0,98 %", "at_word": w(t, "11"), "up": False}]},
  {"type": "source", "text": "11 secteurs sur 11 en baisse · " + EA}])
# 7
t = cur()
beat(clip("7"), [{"type": "tickers", "title": "LES GÉANTS RECULENT · MER. 30/12", "rows": [
  {"name": "Nvidia", "key": "NVDA", "pct": "−2,5 %", "at_word": w(t, "Nvidia"), "up": False},
  {"name": "Meta", "key": "META", "pct": "−2,3 %", "at_word": w(t, "Meta"), "up": False}]},
  {"type": "source", "text": AP}])
# 8
t = cur()
beat(clip("8"), [{"type": "bigtitle", "lines": ["POURQUOI LA FED", "NE LÂCHE RIEN ?"], "at_word": w(t, "pourquoi")}])
# 9 CTA court
t = cur()
beat(clip("9"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 10
t = cur()
beat(clip("10"), [{"type": "bigtitle", "lines": ["DÉSINFLATION", "AU POINT MORT"], "at_word": w(t, "désinflation")},
  {"type": "source", "text": "minutes de la Fed · " + OF}])
# 11
t = cur()
beat(two("11", "11b", "investissements"), [{"type": "news", "at_word": w(t, "investissements"), "left": "MINUTES DE LA FED", "right": "DÉC. 2026", "tag": "INFLATION",
   "headline": "Plusieurs responsables attribuent en partie les pressions sur les prix aux investissements massifs dans l'IA", "highlight": "investissements massifs dans l'IA", "sub": OF}])
# 12
t = cur()
beat(scr("12"), [{"type": "screen_counter", "logo": "USD", "kicker": "TAUX US À 10 ANS · MER. 30/12", "value_from": 4.8, "value_to": 5.07, "decimals": 2,
   "prefix": "", "suffix": " %", "color": "red", "pill": "AU-DESSUS DE 5 %", "desc": AP}])
# 13
t = cur()
beat(scr("13"), [{"type": "screen_counter", "logo": "USD", "kicker": "INDICE DOLLAR · EN 2026", "value_from": 0, "value_to": 9, "decimals": 0,
   "prefix": "≈ +", "suffix": " %", "color": "green", "pill": "PLUS HAUT DEPUIS LE 3 MARS 2025", "desc": "106,94 · " + AP}])
# 14
t = cur()
beat(clip("14"), [{"type": "stock", "key": "SPX", "name": "S&P 500", "sub": "décembre à 1 séance de la fin · 4e mois de baisse ?", "pct": "−0,18 %", "up": False, "size": "big", "y": 1480, "at_word": w(t, "S&P")},
  {"type": "source", "text": GE + " · " + AP}])
# 15
t = cur()
beat(two("15", "0", "Puis"), [{"type": "date", "text": "AUJOURD'HUI 14 H 30 · PUIS FED LES 26-27 JANVIER", "until_beat": 0},
  {"type": "bigtitle", "lines": ["14 H 30 : CHÔMAGE US", "26-27 JANV. : LA FED"], "at_word": w(t, "14")},
  {"type": "source", "text": OF + " · " + AP}])
# 16
t = cur()
beat(clip("16"), [{"type": "bigtitle", "lines": ["FIN D'ANNÉE FRILEUSE…", "OU LONG HIVER ?"], "at_word": 0}])
# 17 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Minutes de la Fed : ce qui attend les marchés en janvier",
   "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
 cta="long", endcard={"duration": 1.2, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep155_fed_minutes", "date_label": "31 décembre 2026", "brand": "Invest Family Fr", "hook_type": "bignum",
 "hook_formula": "compte à rebours", "cta_angle": "2027 commence dans quelques heures : ne la démarre pas en subissant les marchés", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://financeintime.com/news/2026/12/30/wall-street-was-already-falling-for-a-third-day-when-the-fed-minutes-arrived",
  "https://eurasiabusinessnews.com/2026/12/31/stock-market-today-december-30-2026-wall-street-falls-for-a-third-day-after-hawkish-fed-minutes/",
  "https://www.optionfinance.fr/info-financiere-en-continu/d/2026-12-30-wall-street-le-rallye-de-noel-tourne-au-sapin.html",
  "https://globaleye24.com/news/wall-street-closes-lower-as-fed-minutes-point-to-more-hikes-7671"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
