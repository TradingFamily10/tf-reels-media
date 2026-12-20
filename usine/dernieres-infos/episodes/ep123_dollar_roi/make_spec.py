import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep123_dollar_roi'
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
BG = "BigGo Finance · 19 déc. 2026"; FM = "FinancialMarkets · 18 déc. 2026"; FX = "FXStreet · 18 déc. 2026"
SD = "Sesamedisk · 17 déc. 2026 (cours BCE)"; CC = "The Company Chronicle · 19 déc. 2026"

t = cur()
beat(two("0", "dollar"),
 [{"type": "date", "text": "DIMANCHE 20 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "hook_bignum", "value_to": 10, "prefix": "−", "suffix": " %", "unit": "L'EURO FACE AU DOLLAR DEPUIS FIN JANVIER",
   "label": "1,1974 $ → 1,0711 $ (cours BCE)", "logos": ["EUR", "USD"], "reveal_at_word": w(t, "dollar"), "count_dur": 1.0},
  {"type": "source", "text": "cours de référence BCE 28 janv. et 17 déc. 2026 · " + SD}])
t = cur()
beat(scr("1"),
 [{"type": "screen_counter", "logo": "USD", "kicker": "DOLLAR · SEMAINES DE HAUSSE D'AFFILÉE", "value_from": 0, "value_to": 8, "decimals": 0,
   "suffix": "", "color": "green", "pill": "AU 18 DÉC. 2026", "desc": "indice dollar · " + BG + " · " + FM}])
t = cur()
beat(clip("2"),
 [{"type": "bigtitle", "lines": ["PLUS LONGUE SÉRIE", "DEPUIS JUILLET 2023"], "at_word": w(t, "juillet")},
  {"type": "stock", "key": "USD", "name": "Indice dollar", "sub": "106,65 mercredi · plus haut depuis 21 mois", "pct": "21 MOIS", "up": True, "y": 1500, "at_word": w(t, "21")},
  {"type": "source", "text": FM + " · " + FX}])
t = cur()
beat(two("3", "Japon"),
 [{"type": "bigtitle", "lines": ["L'EUROPE ET LE JAPON", "MONTENT LEURS TAUX"], "at_word": w(t, "Europe")}])
t = cur()
beat(scr("4"),
 [{"type": "screen_duo",
   "a": {"kicker": "BCE · JEUDI 17 DÉC.", "logo": "EUR", "value_to": 2.75, "decimals": 2, "suffix": " %", "color": "cyan", "desc": "taux de dépôt · 3e hausse de 2026 · " + SD},
   "b_at_word": w(t, "Tokyo"),
   "b": {"kicker": "BANQUE DU JAPON · VEN. 18 DÉC.", "logo": "JPY", "value_to": 1.5, "decimals": 1, "suffix": " %", "color": "green", "desc": "plus haut depuis 1995 · " + FX + " · " + BG}}])
t = cur()
beat(clip("5"),
 [{"type": "stock", "key": "JPY", "name": "Yen", "sub": "pour 1 dollar · vendredi 18 déc.", "pct": "161,8 ¥", "up": False, "size": "big", "y": 1480, "at_word": w(t, "161")},
  {"type": "source", "text": "4e semaine de baisse du yen · " + BG + " · " + FM}])
t = cur()
beat(clip("6"),
 [{"type": "bigtitle", "lines": ["POURQUOI RIEN", "N'ARRÊTE LE DOLLAR ?"], "at_word": 1}])
t = cur()
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(scr("8"),
 [{"type": "screen_counter", "logo": "USD", "kicker": "DETTE AMÉRICAINE À 10 ANS · RENDEMENT", "value_from": 0, "value_to": 4.98, "decimals": 2,
   "suffix": " %", "color": "gold", "pill": "VENDREDI 18 DÉC. 2026", "desc": "4,88 % une semaine plus tôt · " + CC + " · " + BG}])
t = cur()
beat(clip("9"),
 [{"type": "news", "at_word": 0, "left": "FED", "right": "9 DÉC. 2026", "tag": "TAUX",
   "headline": "La Fed relève ses taux à 4,00-4,25 % et signale deux hausses en 2027",
   "highlight": "deux hausses en 2027", "sub": FX}])
t = cur()
beat(two("10", "dollar"),
 [{"type": "bigtitle", "lines": ["L'ARGENT FILE", "VERS LE DOLLAR"], "at_word": w(t, "dollar")},
  {"type": "source", "text": "écarts de taux favorables au dollar · " + FM}])
t = cur()
beat(clip("11"),
 [{"type": "stock", "key": "XAU", "name": "Or", "sub": "2e semaine de baisse · contrat à terme", "pct": "3 675 $", "up": False, "size": "big", "y": 1480, "at_word": w(t, "recule")},
  {"type": "source", "text": "≈ −2 % sur la semaine · " + CC + " · " + FX}])
t = cur()
beat(clip("12"),
 [{"type": "bigtitle", "lines": ["LE PÉTROLE SE PAIE", "EN DOLLARS"], "at_word": w(t, "pétrole")}])
t = cur()
beat(scr("13"),
 [{"type": "screen_duo",
   "a": {"kicker": "INFLATION ZONE EURO · NOV.", "logo": "EUR", "value_to": 3.7, "decimals": 1, "suffix": " %", "color": "red", "desc": "4,0 % en octobre · " + SD},
   "b_at_word": w(t, "énergie"),
   "b": {"kicker": "ÉNERGIE · SUR UN AN", "logo": "EUR", "value_to": 18.1, "decimals": 1, "prefix": "+", "suffix": " %", "color": "red", "desc": "objectif BCE : 2 % · " + SD}}])
t = cur()
beat(clip("14"),
 [{"type": "ticket", "at_word": 0, "title": "MERCREDI 23 DÉCEMBRE", "subtitle": "La semaine du dollar",
   "rows": [["Inflation PCE (États-Unis)", "l'indicateur de la Fed", "USD"], ["Taux BCE à 2,75 %", "entre en vigueur", "EUR"]], "total": ["Lundi 21", "BoJ à 1,5 % en vigueur"]},
  {"type": "source", "text": FX + " · " + FM}])
t = cur()
beat(two("15", "roi"),
 [{"type": "bigtitle", "lines": ["LE DOLLAR ROI…", "JUSQU'OÙ ?"], "at_word": 1}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Dollar, euro, yen : la secousse expliquée sans jargon",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
 cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "20 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "bignum", "hook_formula": "chiffre choc",
 "cta_angle": "Chaque secousse des monnaies, je te l'explique sans jargon",
 "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": [
  "https://finance.biggo.com/news/ced18b73-63b8-4180-be85-59ed3c1c9d52",
  "https://www.financialmarkets.com/article/three-central-banks-tightened-or-leaned-hawkish-this-week-the-dollar-is-still-he",
  "https://www.fxstreet.com/news/united-states-dollar-index-eyes-eighth-straight-weekly-gain-amid-hawkish-fed-outlook-202612181405",
  "https://sesamedisk.com/euro-currency-slide-france-belgium-budget/",
  "https://thecompanychronicle.com/story/weekend-brief-december-19-2026"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats ok")
