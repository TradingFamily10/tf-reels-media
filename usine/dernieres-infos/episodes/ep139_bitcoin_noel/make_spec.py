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
CD = "CoinDesk · 25 déc. 2026"
SE = "Seoul Economic Daily · 25 déc. 2026"
# 0 hook bignum
t = cur()
beat(two("0", "0b", "bitcoin"),
 [{"type": "hook_bignum", "value_to": 50000, "prefix": "", "suffix": " $", "unit": "LE BITCOIN LE JOUR DE NOËL", "label": "≈ 50 300 $ vendredi 25 déc. 2026, 11 h",
   "logos": ["BTC", "USD"], "reveal_at_word": w(t, "bitcoin"), "count_dur": 1.0},
  {"type": "source", "text": f"{CI} · {CT}"}])
# 1
t = cur()
beat(clip("1"), [{"type": "stock", "key": "BTC", "name": "Bitcoin", "sub": "sur 24 heures · plus haut depuis le 10 déc.", "pct": "+4,4 %", "up": True, "size": "big", "y": 1500, "at_word": 0},
  {"type": "source", "text": f"CoinGecko · {CI}"}])
# 2
beat(scr("2"), [{"type": "screen_counter", "logo": "BTC", "kicker": "BITCOIN · 7 JOURS", "value_from": 0, "value_to": 13.4, "decimals": 1,
   "prefix": "+", "suffix": " %", "color": "green", "pill": "EN UNE SEMAINE", "desc": f"CoinGecko · {CI}"}])
# 3
t = cur()
beat(scr("3"), [{"type": "screen_duo", "a": {"kicker": "MER. 16 DÉCEMBRE", "logo": "BTC", "value_to": 43000, "decimals": 0, "prefix": "< ", "suffix": " $", "color": "red",
   "desc": f"plus bas récent · {CI}"}, "b_at_word": len(tokens(t)) - 2,
   "b": {"kicker": "VEN. 25 DÉCEMBRE", "logo": "BTC", "value_to": 50300, "decimals": 0, "prefix": "≈ ", "suffix": " $", "color": "green", "desc": f"CoinGecko · {CI}"}}])
# 4
beat(clip("4"), [{"type": "news", "at_word": w(t := cur(), "pétrole"), "left": "PÉTROLE", "right": "24 DÉC. 2026", "tag": "1RE RAISON",
   "headline": "Le brut recule pour la 2e séance : Trump dit ne pas prévoir de reprendre les frappes sur l'Iran pour l'instant",
   "highlight": "recule", "sub": f"moins de craintes sur l'inflation · {CD}"},
  {"type": "stock", "key": "BRENT", "name": "Pétrole", "sub": "2e séance de baisse · jeu. 24 déc.", "pct": "EN BAISSE", "up": False, "y": 1500, "at_word": w(t, "Trump")}])
# 5 ETF
t = cur()
beat({"shots": [scr("5"), dict(clip("6"), at_word=w(t, "jamais"))]},
 [{"type": "screen_counter", "logo": "BTC", "kicker": "ETF BITCOIN AU COMPTANT · 24 DÉC.", "value_from": 0, "value_to": 281.7, "decimals": 1,
   "suffix": " M$", "color": "green", "pill": "ENTRÉES NETTES", "desc": f"Farside · {CI}", "until_word": w(t, "jamais")},
  {"type": "bigtitle", "lines": ["MEILLEURE JOURNÉE", "DEPUIS LE 8 DÉC."], "at_word": w(t, "jamais")}])
# 6
t = cur()
beat(clip("7"), [{"type": "bigtitle", "lines": ["QUI A VRAIMENT", "FAIT GRIMPER LE PRIX ?"], "at_word": w(t, "qui")}])
# 7 CTA court
t = cur()
beat(clip("8"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 8 shorts
t = cur()
beat({"shots": [clip("9"), dict(scr("9"), at_word=w(t, "260"))]},
 [{"type": "bigtitle", "lines": ["LES VENDEURS", "À DÉCOUVERT"], "at_word": w(t, "vendeurs"), "until_word": w(t, "260")},
  {"type": "screen_counter", "logo": "BTC", "kicker": "POSITIONS VENDEUSES LIQUIDÉES · 24 H", "value_from": 0, "value_to": 260, "decimals": 0,
   "suffix": " M$", "color": "gold", "pill": "PRIS AU PIÈGE", "desc": f"CoinGlass · {CI}", "at_word": w(t, "260")}])
# 10 options
t = cur()
beat(clip("11"), [{"type": "ticket", "at_word": 0, "title": "ÉCHÉANCE D'OPTIONS", "subtitle": "Deribit · ven. 25 déc., 9 h (Paris)",
   "rows": [["Contrats", "≈ 195 000 BTC", "BTC"], ["Valeur", "≈ 9,5 Md$", "USD"], ["Prix « max pain »", "60 000 $", "BTC"]],
   "total": ["Ratio put / call", "0,58"]},
  {"type": "source", "text": f"{CT} · {SE}"}])
# 11 record
t = cur()
beat(clip("12"), [{"type": "tickers", "title": "BITCOIN · VS RECORD", "rows": [
   {"name": "Record", "pct": "126 000 $", "at_word": w(t, "record"), "up": True, "key": "BTC"},
   {"name": "Aujourd'hui", "pct": "≈ −60 %", "at_word": w(t, "60"), "up": False, "key": "BTC"}]},
  {"type": "source", "text": CT}])
# 12 fear
t = cur()
beat(scr("13"), [{"type": "screen_gauge", "kicker": "PEUR & AVIDITÉ · CRYPTO", "pill": "15 / 100 · PEUR EXTRÊME", "desc": f"Alternative.me · {CT}"}])
# 14
t = cur()
beat(clip("15"), [{"type": "ticket", "at_word": 0, "title": "À SURVEILLER", "subtitle": "le bitcoin après Noël",
   "rows": [["Résistance", "48 700 – 51 000 $", "BTC"], ["Support", "41 000 – 42 500 $", "BTC"], ["Janvier", "Croix baissière ?", "BTC"]],
   "total": ["Moy. 200 sem.", "68 700 $"]},
  {"type": "source", "text": f"Glassnode · {SE} · {CI}"}])
# 15
t = cur()
beat(clip("16"), [{"type": "bigtitle", "lines": ["RALLYE DE NOËL…", "OU PIÈGE ?"], "at_word": 0}])
# 16 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Bitcoin : le rebond de Noël décortiqué",
   "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
   cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
spec = {"id": "ep139_bitcoin_noel", "date_label": "25 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "bignum", "hook_formula": "personne n'en parle",
 "cta_angle": "Ce rebond, tu peux le subir ou le comprendre",
 "cta_type": "notif_scroll", "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://cryptoticker.io/fr/marche-crypto-25-decembre-2026",
  "https://thecircuitry.to/article/bitcoin-returns-to-50000-on-christmas-day-highest-since-dec-10-my2tom03",
  "https://www.coindesk.com/markets/2026/12/25/bitcoin-climbs-toward-usd50-000-as-oil-slides-and-tech-stocks-bounce",
  "https://en.sedaily.com/finance/2026/12/25/bitcoin-jumps-5-percent-on-christmas-nears-50000"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
