import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
D = '/home/claude/kit/episodes/ep118_micron_nuit'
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
def two(n, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(f"{n}b"), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)
def cur(): return T[len(B)][0]
FOOL = "Motley Fool · 17 déc. 2026"; AP = "AP via Yahoo Finance · 17 déc. 2026"; SA = "StockAnalysis · 17 déc. 2026"
INV = "Investing.com · 17 déc. 2026"; UW = "Unusual Whales · 17 déc. 2026"; BB = "Bloomberg via Swissinfo · 18 déc. 2026"

t = cur()
beat(two("0", "vrai"),
 [{"type": "date", "text": "VENDREDI 18 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["NVIDIA +12 %", "WALL STREET BONDIT", "MAIS CETTE NUIT…"]},
  {"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "jeudi 17 déc. · clôture ≈ 137,77 $", "pct": "+11,75 %", "up": True, "size": "big", "y": 1520, "at_word": 0}])
t = cur()
beat(clip(1),
 [{"type": "tickers", "title": "WALL STREET · JEUDI", "rows": [
    {"key": "NDAQ", "name": "Nasdaq", "pct": "+4,14 %", "up": True, "at_word": w(t, "Nasdaq")},
    {"name": "S&P 500", "pct": "+3,19 %", "up": True, "at_word": w(t, "quatre") if False else w(t, "bondi")},
    {"name": "Dow Jones", "pct": "+1 057 pts", "up": True, "at_word": w(t, "Dow")}]},
  {"type": "source", "text": "Dow Jones +2,21 % · " + FOOL}])
t = cur()
beat(scr(2),
 [{"type": "screen_counter", "logo": "ANT", "kicker": "ANTHROPIC CHERCHERAIT", "value_from": 0, "value_to": 17, "decimals": 0, "suffix": " Md$",
   "color": "gold", "pill": "POUR ACHETER DES PUCES NVIDIA", "desc": "financement à l'étude, selon Bloomberg · " + AP}])
t = cur()
beat(clip(3),
 [{"type": "tickers", "title": "JEUDI 17 DÉCEMBRE · CLÔTURE", "rows": [
    {"key": "ARM", "name": "Arm", "pct": "+12,77 %", "up": True, "at_word": w(t, "Arm")},
    {"key": "NVDA", "name": "Nvidia", "pct": "+11,75 %", "up": True, "at_word": w(t, "envole")}]},
  {"type": "source", "text": "nouvelle collaboration Arm × Anthropic · " + FOOL}])
t = cur()
beat(clip(4), [{"type": "bigtitle", "lines": ["CETTE NUIT,", "LA FÊTE S'ARRÊTE NET"], "at_word": 2}])
t = cur()
beat(clip(5), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(two("6", "géant"),
 [{"type": "stock", "key": "MU", "name": "Micron", "sub": "jeudi 17 déc. · clôture 859,81 $", "pct": "+7,2 %", "up": True, "y": 1450, "at_word": w(t, "Micron")},
  {"type": "source", "text": "séance régulière avant les résultats · " + UW}])
t = cur()
beat(scr(7),
 [{"type": "screen_counter", "logo": "MU", "kicker": "CHIFFRE D'AFFAIRES SUR UN AN", "value_from": 0, "value_to": 366, "decimals": 0, "prefix": "+", "suffix": " %",
   "color": "green", "pill": "63,61 MD$ EN UN TRIMESTRE", "desc": "1er trimestre 2027 (clos le 3 déc.) vs 13,64 Md$ un an plus tôt · " + SA}])
t = cur()
beat(scr(8),
 [{"type": "screen_duo",
   "a": {"kicker": "BÉNÉFICE PAR ACTION ATTENDU", "value_to": 38.44, "decimals": 2, "suffix": " $", "color": "gold", "desc": "consensus · " + INV},
   "b_at_word": w(t, "bat"),
   "b": {"kicker": "PUBLIÉ JEUDI SOIR", "logo": "MU", "value_to": 39.93, "decimals": 2, "suffix": " $", "color": "green", "desc": "ajusté · " + INV}}])
t = cur()
beat(clip(9),
 [{"type": "stock", "key": "MU", "name": "Micron", "sub": "après la clôture · 18 h 40 (New York) · 781,73 $", "pct": "−9,1 %", "up": False, "size": "big", "y": 1480, "at_word": w(t, "perd")},
  {"type": "source", "text": "échanges après la clôture · " + UW}])
t = cur()
beat(scr(10),
 [{"type": "screen_duo",
   "a": {"kicker": "ESPÉRÉ PAR CERTAINS", "value_to": 70, "decimals": 0, "prefix": "> ", "suffix": " Md$", "color": "gold", "desc": "CA du 2e trimestre · certains analystes · " + BB},
   "b_at_word": w(t, "annonce"),
   "b": {"kicker": "PRÉVISION DE MICRON", "logo": "MU", "value_to": 68, "decimals": 0, "suffix": " Md$", "color": "red", "desc": "± 1,5 Md$ · consensus 67,4 Md$ · " + INV}}])
t = cur()
beat(two("11", "consommateurs"),
 [{"type": "news", "at_word": 0, "left": "MICRON", "right": "17 DÉC. 2026", "tag": "PRÉVISIONS",
   "headline": "Licences d'exportation, règles et financement des data centers, consommation faible : « ont pesé sur nos perspectives de demande »",
   "highlight": "ont pesé", "sub": "le groupe juge l'offre de mémoire toujours très tendue · " + SA}])
t = cur()
beat(two("12", "relever"),
 [{"type": "ticket", "at_word": w(t, "Banque"), "title": "BANQUE DU JAPON", "subtitle": "Décision · vendredi 18 décembre",
   "rows": [["Avant", "1,25 %"], ["Maintenant", "1,50 %"]], "total": ["Hausse", "+0,25 pt"]},
  {"type": "source", "text": BB}])
t = cur()
beat(scr(13),
 [{"type": "screen_counter", "kicker": "HAUSSES DE TAUX EN 2026", "value_from": 0, "value_to": 3, "decimals": 0, "suffix": "",
   "color": "gold", "pill": "UNE PREMIÈRE EN 37 ANS", "desc": "taux à 1,5 % : plus haut depuis 1995 · " + BB}])
t = cur()
beat(clip(14),
 [{"type": "tickers", "title": "CE MATIN · CONTRATS À TERME", "rows": [
    {"key": "NDAQ", "name": "Nasdaq 100", "pct": "−1 %", "up": False, "at_word": w(t, "Nasdaq")},
    {"name": "S&P 500", "pct": "−0,5 %", "up": False, "at_word": w(t, "reculent")}]},
  {"type": "source", "text": "vers 11 h 59 à Tokyo · " + BB}])
t = cur()
beat(two("15", "confirmera"),
 [{"type": "bigtitle", "lines": ["15 H 30 :", "CONFIRMER…", "OU EFFACER ?"], "at_word": 0}])
t = cur()
beat(two("16", "carburant"),
 [{"type": "bigtitle", "lines": ["LA COURSE À L'IA", "A-T-ELLE ENCORE", "DU CARBURANT ?"], "at_word": 2}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Micron, Nvidia, Banque du Japon : le tri de la nuit est en ligne",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
 cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": "ep118_micron_nuit", "date_label": "18 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "breaking", "hook_formula": "personne n'en parle",
 "cta_angle": "Chaque matin, je fais le tri dans le bruit pour toi",
 "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": [
  "https://www.fool.com/coverage/stock-market-today/2026/12/17/stock-market-today-dec-17-stocks-surge-as-nvidia-jumps-nearly-12-is-wall-street-s-ai-sell-off-over/",
  "https://ca.finance.yahoo.com/news/asian-shares-advance-led-tech-075427149.html",
  "https://stockanalysis.com/news/mu-q1-fy2027-earnings-beat/",
  "https://www.investing.com/news/stock-market-news/micron-shares-slip-5-despite-record-quarter-strong-outlook-5093542",
  "https://unusualwhales.com/news/micron-stock-rises-ahead-of-earnings-falls-after-hours-2026-12-17",
  "https://www.swissinfo.ch/eng/asian-stocks-rise,-yen-pares-gain-as-boj-hikes:-markets-wrap/92564074",
  "https://mlq.ai/news/taiex-gains-16-and-nikkei-12-as-microns-slide-cools-asias-chip-rally/"],
 "broll_credits": "broll_credits.json", "beats": [b for i, b in enumerate(B) if i not in (3, 8)]}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats ok")
