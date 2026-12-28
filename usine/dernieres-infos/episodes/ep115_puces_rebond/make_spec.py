import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep115_puces_rebond'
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
INSET = {"2": 0.09}
def clip(n): return {"clip": f"b{n}.mp4", "ss": SS.get(n, 1), "cx": CX.get(n, 0.5), "inset": INSET.get(n, 0)}
def scr(n): return {"screen": True, "under": clip(n)}
def two(n, word, k=0): return {"shots": [clip(n), dict(clip(n + "b"), at_word=w(t, word, k))]}
B = []; it = iter(T)
def beat(bg, overlays, **kw):
    text, say = next(it); b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)
MR = "MacRumors · 16 déc. 2026"; RT = "Reuters via Beinsure · 16 déc."; BO = "Reuters via Boursorama · 16 déc. 22h43"
YA = "AP via Yahoo Finance · 16 déc."; HD = "HDFC Sky · 17 déc. 08h52 IST"; EA = "Eurasia Business News · 17 déc."
CE = "CEO Economy · 16 déc."; AL = "AllNews · 14 déc."; FV = "Micron via Finviz"

t = T[0][0]
beat(two("0", "Le"),
     [{"type": "hook_bignum", "value_to": 8500, "prefix": "", "suffix": "", "unit": "MILLIONS DE DOLLARS", "label": "Le contrat Apple × Micron",
       "logos": ["AAPL", "MU", "NVDA", "TSM"], "reveal_at_word": w(t, "Apple"), "count_dur": 1.0},
      {"type": "source", "text": f"accord annoncé le 16 déc. 2026 · {MR} · {RT}"}])
t = T[1][0]
beat(two("1", "l'Asie"),
     [{"type": "date", "text": "JEUDI 17 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
      {"type": "bigtitle", "lines": ["CETTE NUIT,", "L'ASIE A SUIVI"], "at_word": w(t, "nuit")}])
t = T[2][0]
beat(scr("2"),
     [{"type": "screen_counter", "kicker": "INDICE DES SEMI-CONDUCTEURS (SOX)", "value_from": 0, "value_to": 6.0, "decimals": 1,
       "prefix": "+", "suffix": " %", "color": "green", "pill": "MERCREDI 16 DÉC. · CLÔTURE", "desc": f"+5,99 % à 9 369,93 pts · {CE} · {HD}"}])
t = T[3][0]
beat(two("3", "Dow"),
     [{"type": "tickers", "title": "WALL STREET · CLÔTURE DU 16 DÉC.", "rows": [
         {"name": "Nasdaq", "pct": "+1,48 %", "at_word": w(t, "Nasdaq"), "up": True},
         {"name": "S&P 500", "pct": "+1,17 %", "at_word": w(t, "gagne"), "up": True},
         {"name": "Dow Jones", "pct": "+0,43 %", "at_word": w(t, "Dow"), "up": True}]},
      {"type": "source", "text": f"{BO} · {YA}"}])
t = T[4][0]
beat(two("4", "dans"),
     [{"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "clôture du 16 déc. 2026", "pct": "+3,4 %", "up": True, "size": "big", "y": 1480, "at_word": 0},
      {"type": "source", "text": f"{YA} · {HD}"}])
t = T[5][0]
beat(scr("5"),
     [{"type": "screen_duo",
       "a": {"kicker": "TAÏWAN · TAIEX", "value_to": 3.4, "decimals": 1, "prefix": "+", "suffix": " %", "color": "green", "desc": "jeudi 17 déc. · en séance"},
       "b_at_word": w(t, "Tokyo"),
       "b": {"kicker": "TOKYO · NIKKEI 225", "value_to": 2.6, "decimals": 1, "prefix": "+", "suffix": " %", "color": "green", "desc": f"{HD} · Boursorama"}}])
t = T[6][0]
beat(two("6", "signer"),
     [{"type": "bigtitle", "lines": ["QU'A SIGNÉ", "APPLE ?"], "at_word": w(t, "qu'est-ce")},
      {"type": "stock", "key": "AAPL", "name": "Apple", "sub": "accord du 16 déc. 2026", "size": "big", "y": 1480, "at_word": w(t, "Apple")}])
t = T[7][0]
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[8][0]
beat(two("8", "mémoire"),
     [{"type": "news", "at_word": 0, "left": "MACRUMORS", "right": "16 DÉC. 2026", "tag": "APPLE × MICRON",
       "headline": "Apple signe 8,5 milliards de dollars de mémoire « made in USA » pour ses futurs modems", "highlight": "8,5 milliards de dollars",
       "sub": f"mémoire LPDDR5X · {MR} · {RT}"},
      {"type": "stock", "key": "MU", "name": "Micron", "sub": "fournisseur de mémoire", "size": "big", "y": 1500, "at_word": w(t, "Micron")}])
t = T[9][0]
beat(two("9", "Virginie"),
     [{"type": "bigtitle", "lines": ["MADE IN USA", "DÈS 2028"], "at_word": w(t, "2028")},
      {"type": "source", "text": f"usine de Manassas (Virginie) · plus de 3 100 emplois · {MR} · {RT}"}])
t = T[10][0]
beat(two("10", "séance"),
     [{"type": "stock", "key": "MU", "name": "Micron", "sub": "801,79 $ · clôture du 16 déc.", "pct": "+7,9 %", "up": True, "size": "big", "y": 1480, "at_word": w(t, "Micron")},
      {"type": "source", "text": f"{RT} · +8,5 % selon {YA}"}])
t = T[11][0]
beat(two("11", "doutes"),
     [{"type": "news", "at_word": 0, "left": "REUTERS", "right": "16 DÉC. 2026", "tag": "WALL STREET",
       "headline": "Le rebond ne dissipe pas les inquiétudes sur le financement et la rentabilité de l'IA", "highlight": "la rentabilité de l'IA",
       "sub": BO}])
t = T[12][0]
beat(two("12", "attaques"),
     [{"type": "stock", "name": "Pétrole Brent", "sub": "jeudi 17 déc. · le baril", "pct": "≈ 88 $", "up": True, "size": "big", "y": 1480, "at_word": w(t, "Brent")},
      {"type": "source", "text": f"87,7 à 87,96 $ · stocks US en baisse + attaques de pétroliers · {HD} · {EA} · Boursorama"}])
t = T[13][0]
beat(scr("13"),
     [{"type": "screen_counter", "kicker": "FED · HAUSSE DES TAUX EN JANVIER ?", "value_from": 0, "value_to": 82.7, "decimals": 1,
       "suffix": " %", "color": "gold", "pill": "PROBABILITÉ · CME FEDWATCH", "desc": f"hausse de 0,25 pt · {BO}"}])
t = T[14][0]
beat(two("14", "BCE"),
     [{"type": "date", "text": "AUJOURD'HUI · 14 H 15", "until_beat": 0},
      {"type": "bigtitle", "lines": ["BCE : +0,25 PT", "ATTENDU"], "at_word": w(t, "BCE")},
      {"type": "source", "text": f"taux de dépôt 2,50 % → 2,75 % attendu · {AL} · Boursorama"}])
t = T[15][0]
beat(two("15", "Micron"),
     [{"type": "stock", "key": "MU", "name": "Micron", "sub": "résultats du 1er trimestre · ce soir", "size": "big", "y": 1480, "at_word": w(t, "Micron")},
      {"type": "source", "text": f"après la clôture US · {FV} · Beinsure"}])
t = T[16][0]
beat(two("16", "simple"), [{"type": "bigtitle", "lines": ["VRAI RETOUR…", "OU REBOND D'UN SOIR ?"], "at_word": w(t, "vrai")}])
t = T[17][0]
beat({"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Tu l'as lu ici avant tout le monde", "imgs": ["tg_38e4f34b.jpg", "tg_1eaa56f0.jpg", "tg_4b2fa9a8.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
DROP = json.load(open(f'{D}/drop.json')) if os.path.exists(f'{D}/drop.json') else []
B = [b for i, b in enumerate(B) if i not in DROP]
spec = {"id": EP, "date_label": "17 décembre 2026", "brand": "Invest Family Fr", "hook_type": "bignum", "hook_formula": "chiffre choc",
        "cta_angle": "Ce que je viens de te montrer, mes abonnés l'avaient avant tout le monde", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://www.macrumors.com/2026/12/16/apple-strikes-us-memory-deal/",
                    "https://beinsure.com/news/micron-stock-surges-7-9-after-8-5-bn-apple-deal/",
                    "https://www.boursorama.com/bourse/actualites/wall-street-termine-en-hausse-c4c9a418790e4d2d38fe32a483085b48",
                    "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-212030028.html",
                    "https://ceoeconomy.com/article/nyse-market-close-2026-12-16",
                    "https://hdfcsky.com/news/global-markets-today-december-17-2026-asia-rises-after-wall-street-rebound-oil-spikes-india-may-open-lower",
                    "https://eurasiabusinessnews.com/2026/12/17/stock-market-at-close-december-16-2026-nasdaq-jumps-1-5-as-micron-apple-deal-sparks-tech-rebound/",
                    "https://allnews.ch/node/162905",
                    "https://finviz.com/news/425476/micron-technology-to-report-fiscal-first-quarter-results-on-december-17-2026"],
        "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats OK")
