import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep109_oracle_asie'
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
def clip(n, ss=None, cx=None):
    return {"clip": f"b{n}.mp4", "ss": SS.get(n, 1) if ss is None else ss, "cx": CX.get(n, 0.5) if cx is None else cx}
def scr(n): return {"screen": True, "under": clip(n)}
def two(n, word, k=0):
    return {"shots": [clip(n), dict(clip(n + "b"), at_word=w(t, word, k))]}
B = []; it = iter(T)
def beat(bg, overlays, **kw):
    text, say = next(it)
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)
RT = "Reuters via Boursorama · 15 déc. 2026"; INV = "Investing.com · 15 déc. 2026"; INVO = "Investing.com · 14 déc. 2026"
BO = "Reuters via Boursorama · 14 déc. 2026"; FOOL = "The Motley Fool · 14 déc. 2026"; AFP = "AFP via Boursorama · 14 déc. 2026"

t = T[0][0]
beat(two("0", "Et"),
     [{"type": "date", "text": "MARDI 15 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
      {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["ORACLE RASSURE…", "L'ASIE PLONGE", "VOICI POURQUOI"]},
      {"type": "stock", "key": "ORCL", "name": "Oracle", "sub": "après Bourse · ventes 22,1 Md$ vs 21,3 attendus", "pct": "+3 %", "up": True, "size": "big", "y": 1520, "at_word": 0}])
t = T[1][0]
beat(scr("1"),
     [{"type": "tickers", "title": "ASIE · CE MARDI MATIN", "rows": [
         {"name": "Kospi · Séoul", "pct": "≈ −3 %", "at_word": w(t, "Séoul"), "up": False},
         {"name": "Taïex · Taïwan", "pct": "−2,1 %", "at_word": w(t, "Taïwan"), "up": False},
         {"name": "Nikkei · Tokyo", "pct": "−0,8 %", "at_word": w(t, "Taïwan") + 2, "up": False}]},
      {"type": "source", "text": f"{INV} (04h01) · {RT} (02h56)"}])
t = T[2][0]
beat(two("2", "TSMC"),
     [{"type": "tickers", "title": "LES PUCES TRINQUENT", "rows": [
         {"key": "SKH", "name": "SK hynix", "pct": "−4,5 %", "at_word": w(t, "Hynix"), "up": False},
         {"key": "TSM", "name": "TSMC", "pct": "−2,3 %", "at_word": w(t, "TSMC"), "up": False}]},
      {"type": "source", "text": f"{INV} · {RT}"}])
t = T[3][0]
beat(scr("3"),
     [{"type": "screen_counter", "kicker": "ORACLE · CHIFFRE D'AFFAIRES T2", "logo": "ORCL", "value_from": 0, "value_to": 22.1, "decimals": 1,
       "prefix": "", "suffix": " Md$", "color": "green", "pill": "+38 % EN UN AN · 21,3 Md$ ATTENDUS", "desc": f"publié lun. 14 déc. après la clôture · {INVO} · {BO} · {FOOL}"}])
t = T[4][0]
beat(two("4", "à"),
     [{"type": "bigtitle", "lines": ["CLOUD POUR L'IA", "+146 % EN UN AN"], "at_word": w(t, "explose")},
      {"type": "source", "text": f"infrastructure cloud : 10 Md$ au T2 · {FOOL} · {INVO} · {BO}"}])
t = T[5][0]
beat(two("5", "Alors"),
     [{"type": "stock", "key": "ORCL", "name": "Oracle", "sub": "après la clôture de Wall Street · lun. 14 déc.", "pct": "+3 %", "up": True, "size": "big", "y": 1480, "at_word": 0},
      {"type": "bigtitle", "lines": ["POURQUOI", "PAS DE FÊTE ?"], "at_word": w(t, "Alors")},
      {"type": "source", "text": f"+3 % à +3,5 % après Bourse · {INVO} · {BO}"}])
t = T[6][0]
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[7][0]
beat(scr("7"),
     [{"type": "screen_duo",
       "a": {"kicker": "CARNET ATTENDU", "logo": "ORCL", "value_to": 692, "decimals": 0, "prefix": "", "suffix": " Md$", "color": "gold", "desc": "consensus des analystes"},
       "b_at_word": w(t, "638"),
       "b": {"kicker": "CARNET PUBLIÉ", "value_to": 638, "decimals": 0, "prefix": "", "suffix": " Md$", "color": "red", "desc": f"−4 % sur un trimestre · {BO} · {FOOL} · {INVO}"}}])
t = T[8][0]
beat(two("8", "puces"),
     [{"type": "bigtitle", "lines": ["NOUVELLES RÈGLES US", "SUR LES PUCES D'IA"], "at_word": w(t, "règles")},
      {"type": "source", "text": f"accès à distance aux puces d'IA avancées · {RT} · {INV}"}])
t = T[9][0]
beat(scr("9"),
     [{"type": "screen_counter", "kicker": "TRÉSORERIE DISPONIBLE · T2", "logo": "ORCL", "value_from": 0, "value_to": -24, "decimals": 0,
       "prefix": "", "suffix": " Md$", "color": "red", "pill": "INVESTISSEMENTS 2027 : 90 À 95 Md$", "desc": f"−24,4 Md$ · flux de trésorerie disponible du trimestre · {FOOL} · {INVO}"}])
t = T[10][0]
beat(two("10", "retombée"),
     [{"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "123,62 $ · clôture lun. 14 déc. · sous son niveau du 20 nov.", "pct": "−3,1 %", "up": False, "size": "big", "y": 1480, "at_word": 1},
      {"type": "source", "text": f"{AFP} · {RT} · {INV}"}])
t = T[11][0]
beat(two("11", "Paris"),
     [{"type": "tickers", "title": "LUNDI SOIR · CE MATIN", "rows": [
         {"name": "S&P 500 · lundi", "pct": "−1,15 %", "at_word": w(t, "Wall"), "up": False},
         {"name": "Nasdaq · lundi", "pct": "−1,18 %", "at_word": w(t, "baisse"), "up": False},
         {"name": "CAC 40 · à terme", "pct": "−0,35 %", "at_word": w(t, "Paris"), "up": False}]},
      {"type": "source", "text": f"{AFP} · {RT}"}])
t = T[12][0]
beat(two("12", "Washington"),
     [{"type": "date", "text": "JEUDI 17 DÉCEMBRE · JOURNÉE À HAUT RISQUE", "at_word": 0},
      {"type": "tickers", "title": "JEUDI", "rows": [
         {"name": "BCE · décision sur les taux", "pct": "jeu. 17 déc.", "at_word": w(t, "BCE"), "up": True},
         {"key": "MU", "name": "Micron · résultats", "pct": "jeu. 17 déc.", "at_word": w(t, "Micron"), "up": True},
         {"name": "Sénat US · puces d'IA et Chine", "pct": "jeu. 17 déc.", "at_word": w(t, "Washington"), "up": True}]},
      {"type": "source", "text": f"{RT} · {INV} · {AFP}"}])
t = T[13][0]
beat(two("13", "ou"),
     [{"type": "bigtitle", "lines": ["L'IA SAUVÉE…", "OU DU TEMPS GAGNÉ ?"], "at_word": 1}])
t = T[14][0]
beat({"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Oracle, Asie, BCE : la semaine qui peut tout changer", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
spec = {"id": EP, "date_label": "15 décembre 2026", "brand": "Invest Family Fr", "hook_type": "breaking", "hook_formula": "contre-intuitif",
        "cta_angle": "La prochaine secousse, tu veux l'apprendre ici ou la voir venir ?", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://fr.investing.com/news/stock-market-news/laction-oracle-grimpe-apres-des-resultats-trimestriels-superieurs-aux-attentes-3735776",
                    "https://fr.investing.com/news/stock-market-news/mouvements-aprescloture--orcl-net-rlay-play-432SI-3735811",
                    "https://www.boursorama.com/bourse/actualites/le-cloud-d-oracle-tourne-a-plein-regime-befc3b440be20cd1f54d3c393b354059",
                    "https://www.fool.com/coverage/stock-market-today/2026/12/14/stock-market-today-dec-14-oracle-s-ai-revenue-surges-146-but-massive-spending-raises-questions/",
                    "https://www.boursorama.com/bourse/actualites/les-marches-boursiers-asiatiques-frolent-leur-plus-bas-niveau-depuis-trois-semaines-oracle-n-apportant-guere-de-repit-face-aux-inquietudes-liees-a-l-ia-3a6e9bfcd258589a6f6fcdbe61242619",
                    "https://fr.investing.com/news/stock-market-news/les-marches-asiatiques-chutent-les-fabricants-de-puces-plombent-les-indices-3735908",
                    "https://www.boursorama.com/bourse/actualites/wall-street-termine-en-recul-toujours-minee-par-une-accumulation-d-inquietudes-3f787b6933da3b44509e152e5fb54337"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats OK")
