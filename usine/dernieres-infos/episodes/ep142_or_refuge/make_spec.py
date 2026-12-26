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



CH = "The Company Chronicle · 24 déc. 2026"
UG = "usagold · 24 déc. 2026"
TU = "Traders Union · 24 déc. 2026"
RT = "The Rio Times · 26 déc. 2026"
# 0 hook chip
t = cur()
beat(two("0", "0b", "et"),
 [{"type": "date", "text": "SAMEDI 26 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "bigtitle", "lines": ["LA GUERRE…", "ET L'OR RECULE"], "at_word": 0},
  {"type": "stock", "key": "XAU", "name": "Or", "sub": "sur un an · au 24 déc. 2026", "pct": "−19 %", "up": False, "size": "big", "y": 1500, "at_word": w(t, "pourtant")}])
# 1
t = cur()
beat(scr("1"), [{"type": "screen_duo", "a": {"kicker": "JEU. 24 DÉC. 2026", "logo": "XAU", "value_to": 3647, "decimals": 0, "prefix": "", "suffix": " $", "color": "red",
   "desc": f"l'once · contrat à terme · {CH}"}, "b_at_word": w(t, "Un"),
   "b": {"kicker": "UN AN PLUS TÔT", "logo": "XAU", "value_to": 4503, "decimals": 0, "prefix": "", "suffix": " $", "color": "green", "desc": f"24 déc. 2025 · {CH}"}}])
# 2 argent
t = cur()
beat(scr("2"), [{"type": "screen_counter", "logo": "XAG", "kicker": "ARGENT · SUR UN AN", "value_from": 0, "value_to": -39.8, "decimals": 1,
   "prefix": "", "suffix": " %", "color": "red", "pill": "71 $ → 42,75 $ L'ONCE", "desc": f"contrat à terme · {CH}"}])
# 4 record
t = cur()
beat(clip("4"), [{"type": "stock", "key": "XAU", "name": "Or", "sub": "sous son record de janvier 2026", "pct": "> −35 %", "up": False, "size": "big", "y": 1500, "at_word": 0},
  {"type": "source", "text": UG}])
# 5
t = cur()
beat(clip("5"), [{"type": "bigtitle", "lines": ["QUI A CASSÉ", "LA VALEUR REFUGE ?"], "at_word": w(t, "qui")}])
# 6 CTA court
t = cur()
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 7 Fed
t = cur()
beat(clip("7"), [{"type": "news", "at_word": w(t, "Deux"), "left": "RÉSERVE FÉDÉRALE", "right": "2026", "tag": "PREMIER COUPABLE",
   "headline": "Deux hausses de taux en 2026, quand le marché attendait deux baisses", "highlight": "Deux hausses", "sub": TU}])
# 8 taux
t = cur()
beat(scr("8"), [{"type": "screen_duo", "a": {"kicker": "TAUX DIRECTEUR DE LA FED", "logo": "USD", "value_to": 4.25, "decimals": 2, "prefix": "4 à ", "suffix": " %", "color": "red",
   "desc": f"depuis le 9 déc. 2026 · {RT}"}, "b_at_word": w(t, "Et"),
   "b": {"kicker": "TAUX À 10 ANS AMÉRICAIN", "logo": "USD", "value_to": 5, "decimals": 0, "prefix": "≈ ", "suffix": " %", "color": "red", "desc": f"Kitco via {CH}"}}])
# 9
t = cur()
beat(clip("9"), [{"type": "bigtitle", "lines": ["0 % D'INTÉRÊT", "POUR L'OR"], "at_word": 0}])
# 10 dollar
t = cur()
beat(scr("10"), [{"type": "screen_counter", "logo": "USD", "kicker": "DOLLAR · SUR UN AN", "value_from": 0, "value_to": 8.5, "decimals": 1,
   "prefix": "+", "suffix": " %", "color": "green", "pill": "DEUXIÈME COUPABLE", "desc": f"indice dollar BullionVault · {CH}"}])
# 11 euros
t = cur()
beat(clip("11"), [{"type": "tickers", "title": "L'OR SUR UN AN · AU 24 DÉC.", "rows": [
   {"name": "Or en dollars", "pct": "−19 %", "at_word": 0, "up": False, "key": "XAU"},
   {"name": "Or en euros", "pct": "−11,6 %", "at_word": w(t, "environ"), "up": False, "key": "EUR"}]},
  {"type": "source", "text": f"BullionVault · {CH}"}])
# 12 minutes
t = cur()
beat(clip("12"), [{"type": "date", "text": "MERCREDI 30 DÉCEMBRE · FED", "until_beat": 0},
  {"type": "bigtitle", "lines": ["30 DÉCEMBRE :", "LE COMPTE RENDU"], "at_word": w(t, "publie")}])
# 13 proba
t = cur()
beat(scr("13"), [{"type": "screen_counter", "logo": "USD", "kicker": "NOUVELLE HAUSSE FIN JANVIER ?", "value_from": 0, "value_to": 85, "decimals": 0,
   "prefix": "", "suffix": " %", "color": "red", "pill": "PROBABILITÉ · CME FEDWATCH", "desc": UG}])
# 14 WGC
t = cur()
beat(clip("14"), [{"type": "ticket", "at_word": 0, "title": "SCÉNARIOS 2027", "subtitle": "Conseil mondial de l'or",
   "rows": [["Ralentissement", "+10 à +20 %", "XAU"], ["Inflation tenace", "−10 %", "XAU"], ["Scénario central", "± 5 %", "XAU"]],
   "total": ["Fed", "fin janvier", "USD"]},
  {"type": "source", "text": f"Joseph Cavatoni (WGC) · {UG}"}])
# 15
t = cur()
beat(clip("15"), [{"type": "bigtitle", "lines": ["REFUGE CASSÉ…", "OU SIMPLE PAUSE ?"], "at_word": 0}])
# 16 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Or, argent, Fed : le point avant le compte rendu du 30 déc.",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
   cta="long", endcard={"duration": 1.2, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
spec = {"id": "ep142_or_refuge", "date_label": "26 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "chip", "hook_formula": "contre-intuitif",
 "cta_angle": "L'or ne prévient jamais quand il se retourne",
 "cta_type": "notif_scroll", "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://thecompanychronicle.com/story/gold-silver-rise-christmas-eve-down-from-year-ago-december-24-2026",
  "https://www.usagold.com/daily-precious-metals-market-report-december-24-2026/",
  "https://tradersunion.com/news/stocks/show/4859558-wall-street-2027-forecasts-rate-valuation-shocks/",
  "https://www.riotimesonline.com/global-economy-briefing-december-26-2026"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
