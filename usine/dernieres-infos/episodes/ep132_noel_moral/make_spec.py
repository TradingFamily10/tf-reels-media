import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
D = '/home/claude/kit/episodes/ep132_noel_moral'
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

MC = "Mastercard SpendingPulse via Stocktwits · 23 déc. 2026"
CB = "Conference Board · 22 déc. 2026"
SA = "Conference Board via StockAnalysis · 22 déc. 2026"
AP = "Advisor Perspectives · 22 déc. 2026"
QZ = "Quartz · 22 déc. 2026"
FO = "Motley Fool · 22 déc. 2026"
IL = "investingLive · 22 déc. 2026"

t = cur()
beat(two("0", "0b", "pourtant"),
 [{"type": "date", "text": "MERCREDI 23 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "bigtitle", "lines": ["ILS DÉPENSENT…", "MAIS ILS ONT PEUR ?"], "at_word": 0},
  {"type": "stock", "key": "USD", "name": "Moral des ménages US", "sub": "Conference Board · décembre", "pct": "−10,2 pts", "up": False, "y": 1500, "at_word": w(t, "moral")}])
t = cur()
beat(scr("1"),
 [{"type": "screen_counter", "logo": "USD", "kicker": "VENTES DES FÊTES · ÉTATS-UNIS", "value_from": 0, "value_to": 5.7, "decimals": 1, "prefix": "+", "suffix": " %",
   "color": "green", "pill": "MEILLEURE ANNÉE DEPUIS 2022", "desc": "sur un an · " + MC}])
t = cur()
beat(clip("2"),
 [{"type": "bigtitle", "lines": ["EN LIGNE : +13,7 %", "EN MAGASIN : +2,9 %"], "at_word": 0},
  {"type": "source", "text": MC}])
t = cur()
beat(clip("3"),
 [{"type": "news", "at_word": w(t, "Mardi"), "left": "CONFERENCE BOARD", "right": "22 DÉC. 2026", "tag": "CONFIANCE DES MÉNAGES",
   "headline": "La confiance des consommateurs américains chute de 10,2 points en décembre",
   "highlight": "chute de 10,2 points", "sub": CB}])
t = cur()
beat(scr("4"),
 [{"type": "screen_duo", "a": {"kicker": "CONFIANCE · NOVEMBRE", "logo": "USD", "value_to": 102.4, "decimals": 1, "color": "gold", "desc": "révisé (103,3 publié)"},
   "b_at_word": w(t, "92"), "b": {"kicker": "CONFIANCE · DÉCEMBRE", "logo": "USD", "value_to": 92.2, "decimals": 1, "color": "red", "desc": "attendu : 102 · " + QZ}}])
t = cur()
beat(clip("5"),
 [{"type": "bigtitle", "lines": ["PIRE CHUTE", "DEPUIS AVRIL 2020"], "at_word": 0},
  {"type": "source", "text": AP}])
t = cur()
beat(scr("6"),
 [{"type": "screen_counter", "logo": "USD", "kicker": "ATTENTES À 6 MOIS", "value_from": 83.0, "value_to": 73.8, "decimals": 1,
   "color": "red", "pill": "SOUS 80 : SIGNAL DE RÉCESSION", "desc": "83,0 en novembre · " + SA}])
t = cur()
beat(clip("7"),
 [{"type": "bigtitle", "lines": ["POURQUOI", "ONT-ILS SI PEUR ?"], "at_word": 0}])
t = cur()
beat(clip("8"),
 [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(clip("9"),
 [{"type": "stock", "key": "USD", "name": "Inflation attendue à 1 an", "sub": "ménages américains · décembre", "pct": "5,4 %", "up": False, "size": "big", "y": 1440, "at_word": w(t, "attendent")},
  {"type": "source", "text": CB}])
t = cur()
beat(scr("10"),
 [{"type": "screen_duo", "a": {"kicker": "EMPLOIS ABONDANTS · NOV.", "logo": "USD", "value_to": 30.1, "decimals": 1, "suffix": " %", "color": "gold", "desc": "part des ménages"},
   "b_at_word": w(t, "26"), "b": {"kicker": "EMPLOIS ABONDANTS · DÉC.", "logo": "USD", "value_to": 26.3, "decimals": 1, "suffix": " %", "color": "red", "desc": CB}}])
t = cur()
beat(clip("11"),
 [{"type": "tickers", "title": "CAP SUR FIN DÉCEMBRE", "rows": [
    {"name": "Walmart", "pct": "décembre", "at_word": w(t, "Walmart"), "key": "WMT"},
    {"name": "Costco", "pct": "décembre", "at_word": w(t, "Costco"), "key": "COST"},
    {"name": "Target", "pct": "décembre", "at_word": w(t, "Target"), "key": "TGT"}]},
  {"type": "source", "text": "Stocktwits via Asianet Newsable · 23 déc. 2026"}])
t = cur()
beat(clip("12"),
 [{"type": "stock", "key": "AMZN", "name": "Amazon", "sub": "vers un 2e mois de hausse", "pct": "+17 % en 2026", "up": True, "size": "big", "y": 1440, "at_word": w(t, "Amazon")},
  {"type": "source", "text": "Stocktwits via Asianet Newsable · 23 déc. 2026"}])
t = cur()
beat(clip("13"),
 [{"type": "news", "at_word": 0, "left": "RÉSERVE FÉDÉRALE", "right": "9 DÉC. 2026", "tag": "TAUX DIRECTEURS",
   "headline": "La Fed relève ses taux d'un quart de point et signale deux hausses de plus en 2027",
   "highlight": "deux hausses de plus en 2027", "sub": IL}])
t = cur()
beat(clip("14"),
 [{"type": "ticket", "at_word": 0, "title": "MERCREDI 23 DÉCEMBRE", "subtitle": "heure de Paris",
   "rows": [["14 h 30", "Inflation PCE (nov.)", "USD"], ["14 h 30", "PIB US T3 (final)", "USD"], ["Attendu", "PCE ≈ 3,7 % sur un an", "USD"]],
   "total": ["Sous-jacent", "≈ 3,3 % attendu"]},
  {"type": "source", "text": IL}])
t = cur()
beat(two("15", "0b", "consommateur"),
 [{"type": "bigtitle", "lines": ["LE CONSOMMATEUR…", "OU LA FED ?"], "at_word": w(t, "consommateur")}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Noël en fanfare, moral en chute : mon décryptage", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
   "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "REJOINS LA FAMILLE"}],
 cta="long", endcard={"duration": 1.8, "button": "REJOINS LA FAMILLE", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep132_noel_moral", "date_label": "23 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "question", "hook_formula": "contre-intuitif",
 "cta_angle": "Les tickets de caisse disent une chose, le moral en dit une autre", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.prnewswire.com/news-releases/us-consumer-confidence-retreated-in-december-302973651.html",
  "https://qz.com/us-consumer-confidence-drops-december-conference-board-122226",
  "https://www.advisorperspectives.com/dshort/updates/2026/12/22/consumer-confidence-conference-board-december-2026",
  "https://stockanalysis.com/news/conference-board-consumer-confidence-december-2026/",
  "https://www.marketscreener.com/news/us-consumer-confidence-falls-in-december-amid-stock-market-selloff-ce7959dad989f32d",
  "https://newsable.asianetnews.com/markets/amzn-cost-wmt-tgt-in-focus-us-holiday-sales-clock-strongest-year-since-2022-mastercard-data-shows-articleshow-qrb5co6",
  "https://investinglive.com/news/us-pce-preview-core-inflation-near-a-peak-or-still-climbing-as-fed-hike-path-is-tested/",
  "https://www.fool.com/coverage/stock-market-today/2026/12/22/stock-market-today-dec-22-ai-stocks-tumble-as-congress-passes-sweeping-china-chip-restrictions/",
  "https://babypips.com/news/daily-financial-forex-market-recap-2026-12-22"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
