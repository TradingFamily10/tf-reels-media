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

RT = "Reuters via GMA News · 29 déc. 2026"
AF = "AFREEQUE · 29 déc. 2026"
PQ = "PIQ Markets · 29 déc. 2026"
PC = "prix-carburant.eu · 29 déc. 2026"
# 0 hook headline
t = cur()
beat(two("0", "0b", "réserve"),
 [{"type": "date", "text": "MARDI 29 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "news", "at_word": 0, "left": "ÉTATS-UNIS · PÉTROLE", "right": "25 DÉC. 2026", "tag": "RÉSERVE",
   "headline": "La réserve stratégique de pétrole américaine tombe à 255,7 millions de barils, au plus bas depuis 1982",
   "highlight": "255,7 millions de barils", "sub": "Département de l'Énergie US · " + PC + " · " + PQ},
  {"type": "stock", "key": "USD", "name": "Réserve stratégique US", "sub": "plus bas depuis 1982", "y": 1500, "at_word": w(t, "américaine")}])
# 1
t = cur()
beat(two("1", "1b", "Ormuz"), [{"type": "bigtitle", "lines": ["2 PÉTROLIERS", "TOUCHÉS À ORMUZ"], "at_word": w(t, "pétroliers")},
  {"type": "source", "text": "UKMTO · " + RT}])
# 2
t = cur()
beat(clip("2"), [{"type": "news", "at_word": w(t, "premier"), "left": "UKMTO", "right": "28 DÉC. 2026", "tag": "ORMUZ",
   "headline": "Un pétrolier touché à 9 milles nautiques à l'est de Kumzar, à Oman : un membre d'équipage blessé",
   "highlight": "un membre d'équipage blessé", "sub": RT}])
# 3
t = cur()
beat(clip("3"), [{"type": "bigtitle", "lines": ["PROJECTILE", "D'ORIGINE INCONNUE"], "at_word": w(t, "projectile")},
  {"type": "source", "text": "7 milles au nord de Khasab · " + RT + " · " + AF}])
# 4
t = cur()
beat(scr("4"), [{"type": "screen_counter", "logo": "BRENT", "kicker": "NAVIRES ATTAQUÉS · AU MOINS", "value_from": 0, "value_to": 9, "decimals": 0,
   "prefix": "", "suffix": "", "color": "red", "pill": "GOLFE · ORMUZ · OMAN DEPUIS LE 24 DÉC.", "desc": PQ}])
# 5
t = cur()
beat(clip("5"), [{"type": "stock", "key": "BRENT", "name": "Brent · 91,21 $", "sub": "mardi 29 déc. · 04 h 59 GMT", "pct": "+1,2 %", "up": True, "size": "big", "y": 1500, "at_word": w(t, "Brent")},
  {"type": "source", "text": "Reuters via " + AF + " · " + PQ}])
# 6
t = cur()
beat(clip("6"), [{"type": "bigtitle", "lines": ["UN BOUCLIER", "PRESQUE VIDE ?"], "at_word": 0}])
# 7 CTA court
t = cur()
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 8
t = cur()
beat(scr("8"), [{"type": "screen_counter", "logo": "BRENT", "kicker": "MARS 2026 · 32 PAYS DE L'AIE", "value_from": 0, "value_to": 400, "decimals": 0,
   "prefix": "", "suffix": " M", "color": "gold", "pill": "DE BARILS LÂCHÉS POUR CALMER LES PRIX", "desc": PC}])
# 9
t = cur()
beat(scr("9"), [{"type": "screen_duo",
   "a": {"kicker": "AIE · 32 PAYS", "logo": "BRENT", "value_to": 400, "decimals": 0, "prefix": "", "suffix": " M", "color": "gold", "desc": "barils libérés en mars"},
   "b_at_word": w(t, "172"),
   "b": {"kicker": "DONT ÉTATS-UNIS", "logo": "USD", "value_to": 172, "decimals": 0, "prefix": "", "suffix": " M", "color": "red", "desc": PC}}])
# 10
t = cur()
beat(scr("10"), [{"type": "screen_counter", "logo": "USD", "kicker": "RÉSERVE STRATÉGIQUE US", "value_from": 413, "value_to": 255.7, "decimals": 1,
   "prefix": "", "suffix": " M", "color": "red", "pill": "−37 % EN UN AN", "desc": "il y a un an → 25 déc. 2026 · " + PC}])
# 11
t = cur()
beat(clip("11"), [{"type": "tickers", "title": "RÉSERVE STRATÉGIQUE US", "rows": [
   {"name": "Capacité autorisée", "pct": "714 M", "at_word": w(t, "stocker"), "up": True, "key": "USD"},
   {"name": "Remplissage", "pct": "≈ 36 %", "at_word": w(t, "remplie"), "up": False, "key": "USD"}]},
  {"type": "source", "text": "255,7 M / 714 M · " + PC}])
# 12
t = cur()
beat(scr("12"), [{"type": "screen_counter", "logo": "BRENT", "kicker": "BRENT DEPUIS LE 1ER JANVIER 2026", "value_from": 0, "value_to": 48, "decimals": 0,
   "prefix": "+", "suffix": " %", "color": "green", "pill": "LE COUSSIN N'A JAMAIS ÉTÉ AUSSI MINCE", "desc": PQ}])
# 13
t = cur()
beat(clip("13"), [{"type": "bigtitle", "lines": ["DÉBUT 2027", "LES BARILS REVIENNENT"], "at_word": w(t, "début")},
  {"type": "source", "text": "plus de 216 M de barils prêtés à rendre · " + PC}])
# 14
t = cur()
beat(scr("14"), [{"type": "screen_counter", "logo": "USD", "kicker": "PRÉVISION EIA · 1ER SEMESTRE 2027", "value_from": 255.7, "value_to": 241, "decimals": 0,
   "prefix": "≈ ", "suffix": " M", "color": "red", "pill": "DE BARILS : ENCORE PLUS BAS", "desc": "EIA, décembre 2026 · " + PC}])
# 15
t = cur()
beat(clip("15"), [{"type": "bigtitle", "lines": ["ET SI ORMUZ", "SE FERMAIT VRAIMENT ?"], "at_word": 0}])
# 16 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Ormuz : 9 navires attaqués, réserve US au plus bas depuis 1982. Ce que ça change",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "REJOINS LA FAMILLE"}],
 cta="long", endcard={"duration": 1.2, "button": "REJOINS LA FAMILLE", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep150_ormuz_reserve", "date_label": "29 décembre 2026", "brand": "Invest Family Fr", "hook_type": "headline",
 "hook_formula": "chiffre choc", "cta_angle": "Quand le pétrole s'enflamme, la plupart des gens l'apprennent à la pompe", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.gmanetwork.com/news/topstories/world/1013985/two-tankers-struck-by-projectiles-near-oman-while-transiting-hormuz-ukmto-says/story/",
  "https://afreeque.com/fr/news/le-brent-monte-a-91-21-dollars-apres-des-attaques-de-petroliers-a-hormuz",
  "https://afreeque.com/en/news/strait-of-hormuz-two-oil-tankers-hit-one-sailor-injured",
  "https://piqmarkets.com/story/brent-trades-at-91-21-as-fresh-tanker-attacks-hit-hormuz-shipping",
  "https://prix-carburant.eu/article/reserve-strategique-petrole-usa-plus-bas-1982-decembre-2026",
  "https://intelligenceoriginal.com/2026/12/29/intelligence-briefing-29-december-2026/"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
