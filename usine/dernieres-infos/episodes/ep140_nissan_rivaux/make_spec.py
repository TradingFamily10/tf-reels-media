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
CT = "CryptoTicker · 25 déc. 2026"
CI = "Cointelegraph via The Circuitry · 25 déc. 2026"
YF = "Investing.com via Yahoo Finance · 24 déc. 2026"
SA = "StockAnalysis · 24 déc. 2026"
SE = "Seoul Economic Daily · 25 déc. 2026"
TNW = "The Next Web · 24 déc. 2026"
NS = "NeroSignal · 25 déc. 2026"
UP = "UrduPoint (Reuters, NHK) · 24 déc. 2026"
# 0 hook logowall
t = cur()
beat(scr("0"),
 [{"type": "date", "text": "SAMEDI 26 DÉCEMBRE 2026 · TOKYO", "until_beat": 0},
  {"type": "screen_logos", "kicker": "NISSAN · JEU. 24 DÉC.", "value_from": 0, "value_to": 12.75, "decimals": 2,
   "prefix": "+", "suffix": " %", "color": "green", "pill": "TOYOTA ET HONDA À LA MANŒUVRE",
   "keys": ["NSANY", "TM", "HMC"], "desc": f"{NS} · {YF}"}])
# 1
t = cur()
beat(two("0b", "1", "plus"), [{"type": "stock", "key": "NSANY", "name": "Nissan", "sub": "plus haut en séance · 292,8 ¥ · jeu. 24 déc.", "pct": "+14,55 %", "up": True, "size": "big", "y": 1500, "at_word": 0},
  {"type": "source", "text": f"{YF} · {SA}"}])
# 2 Toyota
t = cur()
beat(clip("2"), [{"type": "news", "at_word": w(t, "Toyota"), "left": "REUTERS", "right": "23 DÉC. 2026", "tag": "RIVAL N°1",
   "headline": "Toyota propose à Nissan sa technologie hybride et une coopération sur les moteurs",
   "highlight": "technologie hybride", "sub": f"selon une source de Reuters · {YF}"},
  {"type": "stock", "key": "TM", "name": "Toyota", "sub": "jeu. 24 déc. · Tokyo", "pct": "−1,3 %", "up": False, "y": 1500, "at_word": w(t, "hybride")}])
# 3 Honda
t = cur()
beat(clip("3"), [{"type": "stock", "key": "HMC", "name": "Honda", "sub": "NHK : rapprochement, y compris au capital", "pct": "−2,9 %", "up": False, "size": "big", "y": 1500, "at_word": w(t, "Honda")},
  {"type": "bigtitle", "lines": ["FUSION RATÉE", "EN FÉVRIER 2025"], "at_word": w(t, "fusion"), "until_word": w(t, "revient")},
  {"type": "source", "text": f"{UP} · {SA}"}])
# 4 cash
t = cur()
beat(scr("4"), [{"type": "screen_counter", "logo": "NSANY", "kicker": "NISSAN · CASH BRÛLÉ", "value_from": 0, "value_to": 493, "decimals": 0,
   "suffix": "", "color": "red", "pill": "MILLIARDS DE YENS · EN 6 MOIS", "desc": f"branche auto, avril → sept. · {YF} · {SE}"}])
# 5 dette
t = cur()
beat(scr("5"), [{"type": "screen_duo", "a": {"kicker": "DETTE · À PAYER EN 2027", "logo": "JPY", "value_to": 600, "decimals": 0, "prefix": "≈ ", "suffix": "", "color": "red",
   "desc": f"milliards de yens, dont 405 d'échéances · LSEG via {SE}"}, "b_at_word": w(t, "20"),
   "b": {"kicker": "EMPLOIS SUPPRIMÉS", "logo": "NSANY", "value_to": 20000, "decimals": 0, "prefix": "", "suffix": "", "color": "red", "desc": f"et 7 usines fermées · {SE}"}}])
# 6
t = cur()
beat(clip("6"), [{"type": "bigtitle", "lines": ["QUI VA TENDRE", "LA MAIN À NISSAN ?"], "at_word": w(t, "qui")}])
# 7 CTA court
t = cur()
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 8 FT
t = cur()
beat(clip("8"), [{"type": "news", "at_word": 0, "left": "FINANCIAL TIMES", "right": "23 DÉC. 2026", "tag": "RÉVÉLATION",
   "headline": "Nissan a relancé des discussions de fusion avec Honda, près de deux ans après l'échec",
   "highlight": "relancé", "sub": f"Nissan : « nous étudions diverses possibilités » · {TNW}"},
  {"type": "stock", "key": "HMC", "name": "Honda", "sub": "partenaire de fusion ?", "pct": "FUSION ?", "up": True, "y": 1500, "at_word": w(t, "Honda")}])
# 9 Toyota dément
t = cur()
beat(clip("9"), [{"type": "stock", "key": "TM", "name": "Toyota", "sub": "« pas d'alliance au capital pour l'instant »", "pct": "NON", "up": False, "y": 1500, "at_word": 0},
  {"type": "bigtitle", "lines": ["PAS DE PRISE", "DE PARTICIPATION"], "at_word": w(t, "aucune")},
  {"type": "source", "text": UP}])
# 10 vendredi
t = cur()
beat(scr("10"), [{"type": "screen_duo", "a": {"kicker": "JEU. 24 DÉC. · CLÔTURE", "logo": "NSANY", "value_to": 288.2, "decimals": 1, "suffix": " ¥", "color": "green",
   "desc": f"+12,75 % · {NS}"}, "b_at_word": w(t, "rendu"),
   "b": {"kicker": "VEN. 25 DÉC. · CLÔTURE", "logo": "NSANY", "value_to": 281.3, "decimals": 1, "suffix": " ¥", "color": "red", "desc": f"−2,39 % · {NS}"}}])
# 11 -30 %
t = cur()
beat(clip("11"), [{"type": "tickers", "title": "NISSAN EN BOURSE · AU 23/12", "rows": [
   {"name": "Depuis janvier", "pct": "> −30 %", "at_word": w(t, "30"), "up": False, "key": "NSANY"},
   {"name": "Valeur boursière", "pct": "949 Md¥", "at_word": w(t, "janvier"), "up": False, "key": "JPY"}]},
  {"type": "source", "text": f"{SE} · Bloomberg via {YF}"}])
# 12 BYD
t = cur()
beat(clip("12"), [{"type": "tickers", "title": "LA PRESSION CHINOISE", "rows": [
   {"name": "Asie du Sud-Est", "pct": "VENTES", "at_word": w(t, "Asie"), "up": False, "key": "BYD"},
   {"name": "Europe", "pct": "VENTES", "at_word": w(t, "Europe"), "up": False, "key": "BYD"}]},
  {"type": "source", "text": f"Reuters via {TNW}"}])
# 13 Renault
t = cur()
beat(clip("13"), [{"type": "stock", "key": "RNO", "name": "Renault", "sub": "grand actionnaire de Nissan", "pct": "DILUTION ?", "up": False, "size": "big", "y": 1500, "at_word": 0},
  {"type": "source", "text": f"Nikkei via {SE}"}])
# 14
t = cur()
beat(clip("14"), [{"type": "ticket", "at_word": 0, "title": "À SURVEILLER", "subtitle": "le dossier Nissan",
   "rows": [["Février 2027", "nouveau plan", "NSANY"], ["Honda", "fusion relancée ?", "HMC"], ["Toyota", "hybrides, sans capital", "TM"]],
   "total": ["Dette 2027", "≈ 600 Md¥"]},
  {"type": "source", "text": f"{TNW} · {SE}"}])
# 15
t = cur()
beat(clip("15"), [{"type": "bigtitle", "lines": ["SAUVETAGE…", "OU ABSORPTION ?"], "at_word": 0}])
# 16 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Nissan, Toyota, Honda : les coulisses décryptées",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
   cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
spec = {"id": "ep140_nissan_rivaux", "date_label": "26 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "logowall", "hook_formula": "coupable inattendu",
 "cta_angle": "Les grandes alliances se nouent en coulisses",
 "cta_type": "notif_scroll", "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://finance.yahoo.com/markets/stocks/articles/nissan-shares-jump-13-revived-054036416.html",
  "https://stockanalysis.com/news/nissan-shares-jump-toyota-hybrid-stake-talks/",
  "https://www.urdupoint.com/cars/news/honda-approaches-nissan-on-capital-tie-up-as-toyota-rules-out-stake-n1692.html",
  "https://evxl.co/2026/12/24/honda-seeks-nissan-stake-deal-no-word-on-evs",
  "https://thenextweb.com/news/nissan-honda-merger-talks-reopen-toyota-hybrid",
  "https://en.sedaily.com/world/2026/12/25/nissan-turns-to-longtime-rival-toyota-revives-honda-merger",
  "https://nerosignal.substack.com/p/three-stocks-supplied-about-265-of"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
