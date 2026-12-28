import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep106_bp_mer_du_nord'
D = f'/home/claude/kit/episodes/{EP}'
exec(open(f'{D}/beats_text.py').read())
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = json.load(open(f'{D}/cx.json')); SS = json.load(open(f'{D}/ss.json')) if os.path.exists(f'{D}/ss.json') else {}
def clip(n, ss=None, cx=None):
    return {"clip": f"b{n}.mp4", "ss": SS.get(n, 1) if ss is None else ss, "cx": CX.get(n, 0.5) if cx is None else cx}
def scr(n): return {"screen": True, "under": clip(n)}
DROP = {4, 9, 13}; B = []; i = iter(enumerate(T))
def beat(bg, overlays, **kw):
    k, (text, say) = next(i)
    if k in DROP: return text
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return text
MT = "taux BCE · Médiaterranée · 10 déc. 2026"; XR = "Exchange-Rates.org"; CE = "Continuum Economics · 11 déc. 2026"; WV = "Wisevoter · 11 déc. 2026"
FS = "FinScans / FXStreet · 11 déc. 2026"; TE = "Trading Economics · 11 déc. 2026"; AB = "ABC Bourse / Fortune · 9 déc. 2026"; LL = "La Libre · 11 déc. 2026"

t = T[0][0]
FO = "Fortune · 13 déc. 2026"; NR = "ThisNewsroom · 13 déc. 2026"; EN = "EnergyNow · 13 déc. 2026"; FT = "Financial Times via Reuters / Boursorama · 14 déc. 2026"
IA = "Inside AI · 14 déc. 2026"; SX = "Saxo · 14 déc. 2026"; EB = "Energy News Beat · 13 déc. 2026"

t = T[0][0]
beat({"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "62"))]},
     [{"type": "date", "text": "LUNDI 14 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
      {"type": "hook_bignum", "value_to": 62, "prefix": "", "suffix": " ANS", "unit": "EN MER DU NORD", "label": "BP vend ses champs britanniques",
       "logos": ["BP", "BP", "BP", "BP"], "reveal_at_word": w(t, "hier"), "count_dur": 1.0}])
t = T[1][0]
beat({"shots": [clip("1"), dict(clip("1b"), at_word=w(t, "3,6"))]},
     [{"type": "stock", "key": "BP", "name": "BP", "sub": "cède la mer du Nord britannique", "size": "big", "y": 1480, "at_word": w(t, "géant")},
      {"type": "bigtitle", "lines": ["JUSQU'À", "3,6 MILLIARDS $"], "at_word": w(t, "3,6")},
      {"type": "source", "text": f"acheteur : Serica Energy (Londres) · {FO} · {EN}"}])
t = T[2][0]
beat(scr("2"),
     [{"type": "screen_duo", "a": {"kicker": "PRIX MAXIMUM", "value_to": 3.6, "decimals": 1, "prefix": "", "suffix": " Md$", "color": "gold", "desc": "avec les paiements conditionnels"},
       "b_at_word": w(t, "2,45"), "b": {"kicker": "PAYÉ À LA FINALISATION", "value_to": 2.45, "decimals": 2, "prefix": "", "suffix": " Md$", "color": "red", "desc": f"{FO} · {NR}"}}])
t = T[3][0]
beat({"shots": [clip("3"), dict(clip("3b"), at_word=w(t, "impôts"))]},
     [{"type": "bigtitle", "lines": ["1,15 MD$", "SOUS CONDITIONS"], "at_word": w(t, "1,15")},
      {"type": "source", "text": f"production future + taxe britannique sur les profits exceptionnels · {NR}"}])
t = T[4][0]
beat({"shots": [clip("4"), dict(clip("4b"), at_word=w(t, "salariés"))]},
     [{"type": "tickers", "title": "CE QUI CHANGE DE MAIN", "rows": [
         {"name": "Champs cédés", "pct": "4", "at_word": w(t, "Quatre"), "up": False},
         {"name": "Clair · Glen Lyon · ETAP", "pct": "UK", "at_word": w(t, "Clair"), "up": False},
         {"name": "Salariés transférés", "pct": "≈ 1 000", "at_word": w(t, "000"), "up": False}]},
      {"type": "source", "text": f"{NR} · {FO}"}])
t = T[5][0]
beat({"shots": [clip("5"), dict(clip("5b"), at_word=w(t, "qualité"))]},
     [{"type": "news", "at_word": 0, "left": "MEG O'NEILL", "right": "DIM. 13 DÉC.", "tag": "DIRECTRICE GÉNÉRALE DE BP",
       "headline": "« Un grand bassin, avec des ressources pétrolières et gazières de grande qualité »", "highlight": "grande qualité", "sub": f"{NR}"}])
t = T[6][0]
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[7][0]
beat({"shots": [clip("7"), dict(clip("7b"), at_word=w(t, "capital"))]},
     [{"type": "bigtitle", "lines": ["« NE RIVALISE PLUS", "POUR LE CAPITAL »"], "at_word": w(t, "rivalise")},
      {"type": "source", "text": f"Meg O'Neill, DG de BP · {FO} · {NR}"}])
t = T[8][0]
beat(scr("8"),
     [{"type": "screen_duo", "a": {"kicker": "MER DU NORD", "value_to": 10, "decimals": 0, "prefix": "< ", "suffix": " %", "color": "red", "desc": "de la production de BP"},
       "b_at_word": w(t, "États-Unis"), "b": {"kicker": "ÉTATS-UNIS", "value_to": 40, "decimals": 0, "prefix": "≈ ", "suffix": " %", "color": "gold", "desc": f"{FO}"}}])
t = T[9][0]
beat({"shots": [clip("9"), dict(clip("9b"), at_word=w(t, "mardi"))]},
     [{"type": "date", "text": "MARDI 15 DÉCEMBRE · NEW YORK", "at_word": w(t, "mardi")},
      {"type": "bigtitle", "lines": ["LE GRAND ORAL", "DE BP"], "at_word": w(t, "oral")},
      {"type": "source", "text": f"présentation de stratégie aux investisseurs · {FO}"}])
t = T[10][0]
beat(scr("10"),
     [{"type": "screen_logos", "kicker": "CAPITALISATION DE BP", "value_from": 0, "value_to": 107, "decimals": 0, "suffix": " Md$", "color": "gold",
       "pill": "TOTALENERGIES 178 · EXXON 622", "keys": ["BP", "TTE", "XOM"], "desc": f"BP · TotalEnergies · ExxonMobil · {FO}"}])
t = T[11][0]
beat({"shots": [clip("11"), dict(clip("11b"), at_word=w(t, "gaz"))]},
     [{"type": "stock", "key": "XOM", "name": "ExxonMobil", "sub": "offensive dans le gaz naturel liquéfié", "size": "big", "y": 1480, "at_word": w(t, "Exxon")},
      {"type": "bigtitle", "lines": ["45 MILLIARDS $", "POUR LE GAZ"], "at_word": w(t, "45")},
      {"type": "source", "text": f"usines de GNL au Mozambique et en Papouasie · {FT}"}])
t = T[12][0]
beat(scr("12"),
     [{"type": "screen_counter", "kicker": "BRENT · LE BARIL", "value_from": 92, "value_to": 85, "decimals": 0, "prefix": "", "suffix": " $", "color": "red",
       "pill": "−7,5 % LA SEMAINE DERNIÈRE", "desc": f"≈ 85 $ ce lundi matin · {IA} · {SX}"}])
t = T[13][0]
beat({"shots": [clip("13"), dict(clip("13b"), at_word=w(t, "géants"))]},
     [{"type": "bigtitle", "lines": ["TON PLEIN ?", "PLUTÔT UN RÉPIT"], "at_word": w(t, "plein")}])
t = T[14][0]
beat({"shots": [clip("14"), dict(clip("14b"), at_word=w(t, "vente"))]},
     [{"type": "date", "text": "MARDI 15 DÉC. · STRATÉGIE DE BP", "at_word": 0},
      {"type": "bigtitle", "lines": ["VENTE BOUCLÉE", "FIN 2027"], "at_word": w(t, "bouclée")},
      {"type": "source", "text": f"sous réserve des autorisations · {NR}"}])
t = T[15][0]
beat(clip("15"), [{"type": "bigtitle", "lines": ["GRAND MÉNAGE…", "OU DÉBUT DE LA FIN ?"], "at_word": 1}])
t = T[16][0]
beat({"blur_prev": True},
     [{"type": "cta_telegram", "notif": "BP quitte la mer du Nord : ce que ça cache", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
POS = [0,1,2,3,4,6,7,5,8,9,10,11,12,13]; B = [B[p] for p in POS]
spec = {"id": EP, "date_label": "14 décembre 2026", "brand": "Invest Family Fr", "hook_type": "bignum", "hook_formula": "le jour où",
        "cta_angle": "Les géants bougent leurs pions sans prévenir : je te montre l'échiquier", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://fortune.com/2026/12/13/bp-exits-historic-uk-north-sea-60-years/",
                    "https://thisnewsroom.com/bp-north-sea-sale-serica-energy/",
                    "https://energynow.com/2026/12/north-sea-divestiture-bp-sells-north-sea-business-to-serica-energy-in-deal-worth-up-to-3-6-billion/",
                    "https://www.boursorama.com/bourse/actualites/resume-de-presse-financial-times-14-decembre-155bcd2f0501faffb9894001ec1caa52",
                    "https://insideai.news/news/ai-hardware-infrastructure/nvidia-stock-ai-selloff-central-banks/17055/",
                    "https://www.home.saxo/en-mena/content/articles/macro/asia-market-quick-take--14-december-2026-14122026",
                    "https://energynewsbeat.co/crude-oil/iran-says-mines-hit-five-tankers-in-hormuz-and-israels-new-prime-minister-faces-his-first-test/"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
