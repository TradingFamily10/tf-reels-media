import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
D = '/home/claude/kit/episodes/ep127_alphabet_helium'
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

YH = "24/7 Wall St. via Yahoo Finance · 19 déc. 2026"; FF = "FinanceFeeds · 20 déc. 2026"; MS = "MarketScreener · 18 déc. 2026"
GE = "GlobalEye24 · 21 déc. 2026"; TR = "TipRanks · 21 déc. 2026"; CC = "The Company Chronicle · 21 déc. 2026"

t = cur()
beat(two("0", "0b", "Alphabet"),
 [{"type": "date", "text": "LUNDI 21 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "hook_bignum", "value_to": 30, "prefix": "≈ −", "suffix": " %", "unit": "ALPHABET SOUS SON RECORD DE MAI",
   "label": "402,62 $ → 282,49 $ (clôtures)", "logos": ["GOOGL"], "reveal_at_word": w(t, "Alphabet"), "count_dur": 1.0},
  {"type": "stock", "key": "GOOGL", "name": "Alphabet", "sub": "préouverture · lundi 21 déc.", "pct": "+3,8 %", "up": True, "y": 1500, "at_word": w(t, "grimpe")},
  {"type": "source", "text": YH + " · " + GE}])
t = cur()
beat(clip("1"),
 [{"type": "news", "at_word": 0, "left": "GOOGLE", "right": "18 DÉC. 2026", "tag": "NOUVELLE IA",
   "headline": "Google lance Gemini Helium, son nouveau modèle d'IA pour le code",
   "highlight": "Gemini Helium", "sub": MS + " · " + GE}])
t = cur()
beat(clip("2"),
 [{"type": "ticket", "at_word": 0, "title": "GEMINI HELIUM", "subtitle": "prix par million de tokens",
   "rows": [["Entrée", "1,50 $", "GOOGL"], ["Sortie", "7,50 $", "GOOGL"], ["Rivaux", "OpenAI, Anthropic", "ANT"]],
   "total": ["Selon CNBC", "≈ −25 %"]},
  {"type": "source", "text": FF}])
t = cur()
beat(scr("3"),
 [{"type": "screen_duo", "a": {"kicker": "HELIUM · PAR TÂCHE", "logo": "GOOGL", "value_to": 3.80, "decimals": 2, "suffix": " $", "color": "green", "desc": "score 55 · Artificial Analysis"},
   "b_at_word": w(t, "trois"), "b": {"kicker": "ANTHROPIC · PAR TÂCHE", "logo": "ANT", "value_to": 11.99, "decimals": 2, "suffix": " $", "color": "red", "desc": "même score 55 · " + FF}}])
t = cur()
beat(clip("4"),
 [{"type": "stock", "key": "GOOGL", "name": "Alphabet", "sub": "clôture ven. 18 déc. · 282,49 $", "pct": "≈ −30 %", "up": False, "size": "big", "y": 1440, "at_word": w(t, "action")},
  {"type": "source", "text": "record de clôture 402,62 $ en mai · " + YH}])
t = cur()
beat(scr("5"),
 [{"type": "screen_counter", "logo": "GOOGL", "kicker": "INVESTISSEMENTS · T3", "value_from": 0, "value_to": 51, "decimals": 0, "suffix": " Md$",
   "color": "gold", "pill": "51,36 MD$ DE CAPEX", "desc": "data centers, puces, IA · " + YH + " · " + FF}])
t = cur()
beat(scr("6"),
 [{"type": "screen_counter", "logo": "GOOGL", "kicker": "CASH FLOW LIBRE · T3", "value_from": 0, "value_to": 9, "decimals": 0, "prefix": "−", "suffix": " Md$",
   "color": "red", "pill": "−9,07 MD$ · 2E TRIMESTRE NÉGATIF", "desc": "capex 51,36 Md$ > cash opérationnel 42,29 Md$ · " + YH}])
t = cur()
beat(clip("7"),
 [{"type": "bigtitle", "lines": ["VRAI DANGER…", "OU ANOMALIE ?"], "at_word": w(t, "danger")}])
t = cur()
beat(clip("8"),
 [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(scr("9"),
 [{"type": "screen_counter", "logo": "GOOGL", "kicker": "PRIX / BÉNÉFICES (PER)", "value_from": 27, "value_to": 15, "decimals": 0, "suffix": "",
   "color": "gold", "pill": "HORS GAINS EXCEPTIONNELS : ≈ 24", "desc": "médiane 10 ans : 27 · plus bas : 14 · au 18 déc. 2026 · " + YH}])
t = cur()
beat(scr("12"),
 [{"type": "screen_logos", "kicker": "PART DANS ANTHROPIC", "value_from": 0, "value_to": 13.3, "decimals": 1,
   "prefix": "≈ ", "suffix": " %", "color": "gold", "pill": "≈ 1,77 MILLIARD D'ACTIONS",
   "keys": ["GOOGL", "ANT"], "desc": YH}])
t = cur()
beat(clip("13"),
 [{"type": "stock", "key": "ANT", "name": "Anthropic", "sub": "entre au Nasdaq-100 ce lundi 21 déc.", "pct": "≈ 275 Md$", "up": True, "size": "big", "y": 1440, "at_word": 0},
  {"type": "source", "text": "valeur de la part d'Alphabet au cours de 155,07 $ · " + YH + " · " + CC}])
t = cur()
beat(clip("14"),
 [{"type": "ticket", "at_word": 0, "title": "LA SUITE POUR ALPHABET", "subtitle": "semaine de Noël écourtée",
   "rows": [["Mercredi 23", "inflation PCE + PIB US", "USD"], ["Jeudi 24", "clôture à 19 h (Paris)", "NDAQ"], ["Vendredi 25", "Wall Street fermée", "NDAQ"]],
   "total": ["Résultats", "≈ 3 février 2027"]},
  {"type": "source", "text": FF + " · " + CC + " · " + YH}])
t = cur()
beat(two("15", "15b", "rallumer"),
 [{"type": "bigtitle", "lines": ["L'IA QUI RALLUME…", "OU LE CASH D'ABORD ?"], "at_word": 2},
  {"type": "stock", "key": "GOOGL", "name": "Alphabet", "sub": "Gemini Helium · lancé le 18 déc.", "pct": "+3,8 % préouv.", "up": True, "y": 1500, "at_word": w(t, "Alphabet")}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Alphabet : le puzzle Gemini + Anthropic décortiqué", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
   "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
 cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep127_alphabet_helium", "date_label": "21 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "bignum", "hook_formula": "contre-intuitif",
 "cta_angle": "Une IA moins chère, une action boudée, un pari caché sur un rival : ce puzzle, je le reconstitue chaque jour", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://globaleye24.com/news/google-launches-gemini-helium-shares-rise-3-8-pct-premarket-6395",
  "https://www.marketscreener.com/news/google-launches-gemini-helium-ai-model-ce7850d2da8cfe23",
  "https://financefeeds.com/alphabet-goog-stock-278-sunday-gemini-helium-undercuts-rivals-christmas-week-bull-290-bear-259/",
  "https://finance.yahoo.com/markets/stocks/articles/alphabet-stock-30-off-high-124737463.html",
  "https://www.tipranks.com/news/stock-market-today-dec-21-holiday-shortened-week-kicks-off-with-pce-data-ahead",
  "https://thecompanychronicle.com/story/before-the-bell-december-21-2026"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
