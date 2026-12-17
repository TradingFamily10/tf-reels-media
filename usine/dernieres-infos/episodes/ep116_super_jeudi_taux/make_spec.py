import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep116_super_jeudi_taux'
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
INSET = {}
def clip(n): return {"clip": f"b{n}.mp4", "ss": SS.get(n, 1), "cx": CX.get(n, 0.5), "inset": INSET.get(n, 0)}
def scr(n): return {"screen": True, "under": clip(n)}
def two(n, word, k=0): return {"shots": [clip(n), dict(clip(n + "b"), at_word=w(t, word, k))]}
B = []; it = iter(T)
def beat(bg, overlays, **kw):
    text, say = next(it); b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)
BO = "Reuters via Boursorama · 17 déc. 09h42"; XT = "XTB · 16 déc. 2026"; XI = "XTB · 1er déc. 2026"
FT = "FranceTransactions · 17 déc. 2026"; FV = "FranceTransactions · 14 déc. 2026"
MT = "Meilleurtaux · 8 déc. 2026"; PR = "Pretto · déc. 2026"

t = T[0][0]
beat(two("0", "banques"),
     [{"type": "date", "text": "JEUDI 17 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 1},
      {"type": "news", "at_word": 0, "left": "REUTERS", "right": "17 DÉC. 2026", "tag": "BANQUES CENTRALES",
       "headline": "BCE et Banque d'Angleterre : hausse de taux attendue ce jeudi, le Japon vendredi", "highlight": "hausse de taux",
       "sub": f"+0,25 point attendu pour chacune · {BO}"}])
t = T[1][0]
beat(two("1", "BCE"),
     [{"type": "bigtitle", "lines": ["LA PREMIÈRE ?", "LA BCE"], "at_word": w(t, "première")}])
t = T[2][0]
beat(scr("2"),
     [{"type": "screen_duo",
       "a": {"kicker": "TAUX DE DÉPÔT · AVANT", "value_to": 2.50, "decimals": 2, "suffix": " %", "color": "gold", "desc": "depuis le 16 sept. 2026"},
       "b_at_word": w(t, "quart"),
       "b": {"kicker": "ATTENDU À 14 H 15", "value_to": 2.75, "decimals": 2, "suffix": " %", "color": "green", "desc": f"+0,25 point · {XT} · {FT}"}}])
t = T[3][0]
beat(two("3", "après"),
     [{"type": "tickers", "title": "BCE · TAUX DE DÉPÔT EN 2026", "rows": [
         {"name": "17 juin", "pct": "2,25 %", "at_word": w(t, "juin"), "up": True},
         {"name": "16 septembre", "pct": "2,50 %", "at_word": w(t, "septembre"), "up": True},
         {"name": "17 décembre ?", "pct": "2,75 %", "at_word": w(t, "troisième"), "up": True}]},
      {"type": "source", "text": f"pause le 29 oct. · {FT} · {XT}"}])
t = T[4][0]
beat(scr("4"),
     [{"type": "screen_counter", "kicker": "ÉCONOMISTES SONDÉS PAR REUTERS", "value_from": 0, "value_to": 73, "decimals": 0,
       "suffix": " / 73", "color": "gold", "pill": "ATTENDENT TOUS 2,75 %", "desc": f"≈ 99 % de probabilité selon les produits dérivés · {XT} · {FV}"}])
t = T[5][0]
beat(two("5", "l'économie"),
     [{"type": "bigtitle", "lines": ["POURQUOI", "SERRER LA VIS ?"], "at_word": w(t, "pourquoi")},
      {"type": "source", "text": f"PMI flash de décembre : secteur privé de la zone euro au plus bas depuis 6 mois · {XT}"}])
t = T[6][0]
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[7][0]
beat(scr("7"),
     [{"type": "screen_counter", "kicker": "INFLATION · ZONE EURO", "value_from": 0, "value_to": 3.7, "decimals": 1,
       "suffix": " %", "color": "red", "pill": "NOVEMBRE 2026 · SUR UN AN", "desc": f"4,0 % en octobre · estimation rapide Eurostat · {XI} · {FT}"}])
t = T[8][0]
beat(two("8", "objectif"),
     [{"type": "bigtitle", "lines": ["PRESQUE LE DOUBLE", "DE L'OBJECTIF : 2 %"], "at_word": w(t, "double")},
      {"type": "source", "text": f"objectif d'inflation de la BCE : 2 % · {XI}"}])
t = T[9][0]
beat(scr("9"),
     [{"type": "screen_counter", "kicker": "PRIX DE L'ÉNERGIE · ZONE EURO", "value_from": 0, "value_to": 18.1, "decimals": 1,
       "prefix": "+", "suffix": " %", "color": "red", "pill": "NOVEMBRE 2026 · SUR UN AN", "desc": f"+21,0 % en octobre · {XI} · {XT}"}])
t = T[10][0]
beat(scr("10"),
     [{"type": "screen_duo",
       "a": {"kicker": "ITALIE · INFLATION", "value_to": 5.6, "decimals": 1, "suffix": " %", "color": "red", "desc": "novembre 2026 · IPCH"},
       "b_at_word": w(t, "France"),
       "b": {"kicker": "FRANCE · INFLATION", "value_to": 3.2, "decimals": 1, "suffix": " %", "color": "gold", "desc": f"contre 3,7 % auparavant · {XI}"}}])
t = T[11][0]
beat(two("11", "hausse"),
     [{"type": "stock", "name": "Londres · BoE", "sub": "taux directeur · 4 % aujourd'hui", "pct": "4,25 % ?", "up": True, "size": "big", "y": 1480, "at_word": w(t, "Banque")},
      {"type": "source", "text": f"≈ 74 % de probabilité au 14 déc. · {FV} · {BO}"}])
t = T[12][0]
beat(two("12", "31"),
     [{"type": "bigtitle", "lines": ["JAPON : PLUS HAUT", "DEPUIS 31 ANS"], "at_word": w(t, "Japon")},
      {"type": "source", "text": f"1,25 % → 1,50 % attendu vendredi 18 déc. · {BO} · {FV}"}])
t = T[13][0]
beat(two("13", "décembre"),
     [{"type": "tickers", "title": "TAUX DIRECTEURS · DÉCEMBRE 2026", "rows": [
         {"name": "Fed · 9 déc.", "pct": "4–4,25 %", "at_word": w(t, "Fed"), "up": True},
         {"name": "BCE · 17 déc. ?", "pct": "2,75 %", "at_word": w(t, "relevé"), "up": True},
         {"name": "BoE · 17 déc. ?", "pct": "4,25 %", "at_word": w(t, "siens"), "up": True},
         {"name": "BoJ · 18 déc. ?", "pct": "1,50 %", "at_word": w(t, "décembre"), "up": True}]},
      {"type": "source", "text": FV}])
t = T[14][0]
beat(scr("14"),
     [{"type": "screen_counter", "kicker": "CRÉDIT IMMOBILIER · 20 ANS", "value_from": 0, "value_to": 3.80, "decimals": 2,
       "suffix": " %", "color": "gold", "pill": "TAUX MOYEN · DÉCEMBRE 2026", "desc": f"3,70 % en novembre · {MT} · {PR}"}])
t = T[15][0]
beat(two("15", "s'éloigne"),
     [{"type": "news", "at_word": 0, "left": "FRANCETRANSACTIONS", "right": "17 DÉC. 2026", "tag": "CRÉDIT IMMOBILIER",
       "headline": "Une baisse significative des taux de crédit en 2027 paraît moins probable", "highlight": "moins probable",
       "sub": f"{FT} · {FV}"}])
t = T[16][0]
beat(two("16", "Livret"),
     [{"type": "bigtitle", "lines": ["1ER FÉVRIER", "LIVRET A"], "at_word": w(t, "février")},
      {"type": "source", "text": f"révision du taux réglementé, sans hausse garantie · {FT}"}])
t = T[17][0]
beat(two("17", "pas"), [{"type": "bigtitle", "lines": ["TROP LOIN…", "OU PAS ASSEZ ?"], "at_word": w(t, "trop")}])
t = T[18][0]
beat({"blur_prev": True},
     [{"type": "cta_telegram", "notif": "La BCE vient de trancher : mon analyse est en ligne", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
DROP = json.load(open(f'{D}/drop.json')) if os.path.exists(f'{D}/drop.json') else []
B = [b for i, b in enumerate(B) if i not in DROP]
spec = {"id": EP, "date_label": "17 décembre 2026", "brand": "Invest Family Fr", "hook_type": "headline", "hook_formula": "compte à rebours",
        "cta_angle": "La prochaine décision qui touche ton argent, tu veux la subir ou la voir venir ?", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://www.boursorama.com/bourse/actualites/l-europe-rebondit-avant-la-bce-et-la-boe-52b3cbe0d6474d42467a9c6f2d4e5c20",
                    "https://www.xtb.com/fr/analyses-marches/bce-hausse-taux-17-decembre-2026",
                    "https://www.xtb.com/fr/analyses-marches/inflation-zone-euro-novembre-2026",
                    "https://www.francetransactions.com/actus/news-taux/jeudi-17-decembre-2026-jour-de-bce.html",
                    "https://www.francetransactions.com/actus/news-taux/vague-hausses-taux-directeurs-decembre-2026.html",
                    "https://www.meilleurtaux.com/credit-immobilier/actualites/2026-decembre/credit-immobilier-les-taux-montent-encore-en-decembre.html",
                    "https://www.pretto.fr/taux-immobilier/historique-taux-immobilier/2026/analyse-taux-immobilier-decembre-2026/"],
        "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats OK")
