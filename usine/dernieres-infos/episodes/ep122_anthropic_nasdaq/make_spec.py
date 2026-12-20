import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep122_anthropic_nasdaq'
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
FF = "FinanceFeeds · 19 déc. 2026"; CC = "The Company Chronicle · 18 déc. 2026"
NQ = "Nasdaq · communiqué du 11 déc. 2026"; ST = "Stock Titan · déc. 2026"; WS = "24/7 Wall St. · 18 déc. 2026"

t = cur()
beat(scr("0"),
 [{"type": "date", "text": "DIMANCHE 20 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "screen_logos", "kicker": "ANTHROPIC · VENDREDI 18 DÉC.", "value_from": 0, "value_to": 12.8, "decimals": 1,
   "prefix": "+", "suffix": " %", "color": "green", "pill": "AUCUNE ANNONCE CE JOUR-LÀ",
   "keys": ["ANT", "NDAQ"], "desc": "clôture 155,07 $ vs 137,50 $ · " + FF + " · " + CC}])
t = cur()
beat(clip("1"),
 [{"type": "bigtitle", "lines": ["≈ +6 % DANS LES", "10 DERNIÈRES MINUTES"], "at_word": w(t, "dix")},
  {"type": "source", "text": "Benzinga, cité par " + FF + " et " + CC}])
t = cur()
beat(scr("2"),
 [{"type": "screen_duo",
   "a": {"kicker": "INTRODUCTION · 18 NOV.", "logo": "ANT", "value_to": 83, "decimals": 0, "suffix": " $", "color": "cyan", "desc": "prix de l'IPO"},
   "b_at_word": w(t, "double"),
   "b": {"kicker": "CLÔTURE · 18 DÉC.", "logo": "ANT", "value_to": 155.07, "decimals": 2, "suffix": " $", "color": "green", "desc": "record · ≈ +87 % · " + FF + " · " + CC}}])
t = cur()
beat(scr("3"),
 [{"type": "screen_counter", "logo": "ANT", "kicker": "CAPITALISATION · MILLIARDS DE $", "value_from": 0, "value_to": 2070, "decimals": 0,
   "prefix": "", "suffix": "", "color": "cyan", "pill": "AU 18 DÉC. 2026", "desc": "≈ 2,07 billions de dollars · " + FF + " (StockAnalysis) · " + CC}])
t = cur()
beat(clip("4"),
 [{"type": "bigtitle", "lines": ["QUI A PAYÉ SI CHER", "EN DERNIÈRE MINUTE ?"], "at_word": 1}])
t = cur()
beat(clip("5"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(two("6", "fonds"),
 [{"type": "bigtitle", "lines": ["RÉPONSE :", "DES ROBOTS"], "at_word": w(t, "robots")},
  {"type": "stock", "key": "NDAQ", "name": "Nasdaq-100", "sub": "les fonds indiciels qui le répliquent", "pct": "AUTOMATIQUE", "up": True, "y": 1500, "at_word": w(t, "fonds")}])
t = cur()
beat(clip("7"),
 [{"type": "news", "at_word": 0, "left": "NASDAQ", "right": "11 DÉC. 2026", "tag": "NASDAQ-100",
   "headline": "Anthropic rejoint le Nasdaq-100 lundi 21 décembre, avant l'ouverture",
   "highlight": "lundi 21 décembre", "sub": "entrée rapide (« Fast Entry ») · " + NQ}])
t = cur()
beat(scr("8"),
 [{"type": "screen_counter", "logo": "NDAQ", "kicker": "SUIVENT LE NASDAQ-100", "value_from": 0, "value_to": 800, "decimals": 0,
   "suffix": " Md$", "color": "cyan", "pill": "PLUS DE 800 MD$ · + DE 200 FONDS", "desc": NQ + " · " + ST}])
t = cur()
beat(clip("9"),
 [{"type": "stock", "key": "ANT", "name": "Anthropic", "sub": "à détenir par les fonds indiciels", "pct": "OBLIGATOIRE", "up": True, "size": "big", "y": 1480, "at_word": 0},
  {"type": "source", "text": "les fonds détiennent chaque valeur à son poids dans l'indice · " + WS}])
t = cur()
beat(scr("10"),
 [{"type": "screen_counter", "logo": "ANT", "kicker": "ACHATS DES FONDS", "value_from": 0, "value_to": 12, "decimals": 0,
   "prefix": "> ", "suffix": " Md$", "color": "green", "pill": "ESTIMATION JPMORGAN", "desc": "citée par The Motley Fool, via " + FF}])
t = cur()
beat(two("11", "Hilton"),
 [{"type": "tickers", "title": "ENTRENT LUNDI DANS LE NASDAQ-100", "rows": [
    {"key": "ANT", "name": "Anthropic", "pct": "ENTRÉE", "up": True, "at_word": 0},
    {"key": "GM", "name": "General Motors", "pct": "ENTRÉE", "up": True, "at_word": w(t, "General")},
    {"key": "HLT", "name": "Hilton", "pct": "ENTRÉE", "up": True, "at_word": w(t, "Hilton")},
    {"key": "KMB", "name": "Kimberly-Clark", "pct": "ENTRÉE", "up": True, "at_word": w(t, "Kimberly")}]},
  {"type": "source", "text": "+ Medline · " + NQ}])
t = cur()
beat(clip("12"),
 [{"type": "tickers", "title": "SORTENT DU NASDAQ-100", "rows": [
    {"key": "CRWV", "name": "CoreWeave", "pct": "SORTIE", "up": False, "at_word": w(t, "CoreWeave")},
    {"key": "MCHP", "name": "Microchip", "pct": "SORTIE", "up": False, "at_word": w(t, "Microchip")}]},
  {"type": "source", "text": "+ DexCom, Alnylam, Old Dominion · " + NQ}])
t = cur()
beat(scr("13"),
 [{"type": "screen_duo",
   "a": {"kicker": "OBJECTIF ANALYSTES", "logo": "ANT", "value_to": 148.30, "decimals": 2, "suffix": " $", "color": "red", "desc": FF},
   "b_at_word": w(t, "sous"),
   "b": {"kicker": "CLÔTURE DU 18 DÉC.", "logo": "ANT", "value_to": 155.07, "decimals": 2, "suffix": " $", "color": "cyan", "desc": FF + " · " + CC}}])
t = cur()
beat(clip("14"),
 [{"type": "stock", "key": "ANT", "name": "Fin de blocage", "sub": "≈ 303 M d'actions · début janvier", "pct": "300 M", "up": False, "size": "big", "y": 1480, "at_word": w(t, "300")},
  {"type": "source", "text": FF + " · " + WS}])
t = cur()
beat(clip("15"),
 [{"type": "ticket", "at_word": 0, "title": "LUNDI 21 DÉCEMBRE", "subtitle": "Premier jour dans l'indice",
   "rows": [["Ouverture Wall Street", "15 h 30 (Paris)", "NDAQ"], ["Anthropic", "dans le Nasdaq-100", "ANT"]], "total": ["Jeudi 24", "séance écourtée"]},
  {"type": "source", "text": NQ + " · " + FF}])
t = cur()
beat(two("16", "envolée"),
 [{"type": "bigtitle", "lines": ["NOUVELLE REINE…", "OU BULLE DE ROBOTS ?"], "at_word": 1}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Les coulisses de la Bourse, expliquées sans jargon",
   "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
 cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "20 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "logowall", "hook_formula": "contre-intuitif",
 "cta_angle": "Ces mécanismes que personne n'explique au journal de 20 h, je les décortique chaque jour",
 "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": [
  "https://www.nasdaq.com/press-release/nasdaq-announces-annual-reconstitution-nasdaq-100-indexr-2026-12-12",
  "https://www.stocktitan.net/articles/nasdaq-100-reconstitution-december-2026-stocks-added-removed",
  "https://financefeeds.com/anthropic-ant-stock-155-saturday-week-ahead-nasdaq-100-entry-monday-bull-175-bear-137/",
  "https://thecompanychronicle.com/story/anthropic-record-12-8-percent-2-07-trillion-nasdaq-100-monday-december-18-2026",
  "https://247wallst.com/investing/2026/12/18/anthropic-climbs-4-to-a-record-high-as-index-funds-get-ready-to-buy-ahead-of-its-nasdaq-100-debut-its-up-48-in-a-month/"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats ok")
