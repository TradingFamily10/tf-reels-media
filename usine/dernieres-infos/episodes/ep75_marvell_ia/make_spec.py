import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep75_marvell_ia'
D = f'/home/claude/kit/episodes/{EP}'
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = json.load(open(f'{D}/cx.json')) if os.path.exists(f'{D}/cx.json') else {}
SS = json.load(open(f'{D}/ss.json')) if os.path.exists(f'{D}/ss.json') else {}
INS = json.load(open(f'{D}/inset.json')) if os.path.exists(f'{D}/inset.json') else {}
def clip(n, ss=None, cx=None):
    d = {"clip": f"b{n}.mp4", "ss": SS.get(n, 1) if ss is None else ss, "cx": CX.get(n, 0.5) if cx is None else cx}
    if n in INS: d["inset"] = INS[n]
    return d
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def beat(text, say, bg, overlays, **kw):
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return b

RE = "Reuters (Investing.com) · 2 déc. 2026"
PQ = "PiQ Markets · 2 déc. 2026"
TS = "TheStreet · 1er déc. 2026"
LB = "Longbridge · 1er déc. 2026"
OI = "Oninvest · 2 déc. 2026"
PM = "PreMarket Daily · 2 déc. 2026"
FO = "Motley Fool · 1er déc. 2026"

# 0 — accroche (question, formule « question directe »)
t = "Tu crois qu'un record suffit à faire grimper une action ? Marvell vient de prouver le contraire."
beat(t, "Tu crois qu'un record suffit à faire grimper une action ? Marvelle vient de prouver le contraire.",
     {"shots": [clip("0"), {**clip("0b"), "at_word": w(t, "Marvell")}]},
     [{"type": "date", "text": "MERCREDI 2 DÉCEMBRE 2026 · AVANT WALL STREET", "until_beat": 1},
      {"type": "bigtitle", "lines": ["UN RECORD…", "ET ÇA CHUTE ?"], "at_word": 1},
      {"type": "stock", "key": "MRVL", "name": "Marvell", "sub": "MRVL · avant-Bourse", "pct": "−8,4 %", "up": False,
       "size": "big", "y": 560, "at_word": w(t, "Marvell")}])

t = "Et ce n'est pas le pire : ce matin, c'est toute l'I.A. qui recule avant Wall Street."
beat(t, "Et ce n'est pas le pire... ce matin, c'est toute l'I.A. qui recule avant Wall Street.",
     clip("1"),
     [{"type": "bigtitle", "lines": ["TOUTE L'I.A.", "RECULE"], "at_word": w(t, "toute")},
      {"type": "source", "text": f"{RE} · {PQ}"}])

t = "Avant l'ouverture, l'action Marvell perd 8,4 %."
beat(t, "Avant l'ouverture, l'action Marvelle perd plus de huit pour cent.",
     scr("2"),
     [{"type": "screen_counter", "kicker": "MARVELL · AVANT-BOURSE MER. 2/12", "value_from": 0, "value_to": 8.4, "decimals": 1,
       "prefix": "−", "suffix": " %", "color": "red", "pill": "MALGRÉ DES RÉSULTATS RECORD",
       "desc": f"{RE} · {PQ}"}])

t = "Pourtant, son chiffre d'affaires bondit de 52 %, à 3,16 milliards de dollars."
beat(t, "Pourtant, son chiffre d'affaires bondit de cinquante-deux pour cent... à plus de trois milliards de dollars.",
     scr("3"),
     [{"type": "screen_duo",
       "a": {"kicker": "CHIFFRE D'AFFAIRES · SUR UN AN", "value_to": 52, "decimals": 0, "prefix": "+", "suffix": " %", "color": "green",
             "desc": "3e trimestre de l'exercice"},
       "b_at_word": w(t, "3,16"),
       "b": {"kicker": "TRIMESTRE RECORD", "value_to": 3.16, "decimals": 2, "prefix": "", "suffix": " Md$", "color": "gold",
             "desc": f"Attendu : 3,15 Md$ · {TS} · {LB}"}}])

t = "Et elle vise 3,9 milliards ce trimestre. Plus que prévu par les analystes."
beat(t, "Et elle vise près de quatre milliards ce trimestre... Plus que prévu par les analystes.",
     clip("4"),
     [{"type": "news", "at_word": w(t, "vise"), "left": "MARVELL · PRÉVISIONS", "right": "1ER DÉC.", "tag": "RÉSULTATS",
       "headline": "Marvell prévoit 3,9 milliards de dollars de ventes ce trimestre, au-dessus du consensus d'environ 3,7 milliards",
       "highlight": "3,9 milliards", "sub": f"{LB} · {OI}"}])

t = "Mardi, l'action avait même bondi de 6 % juste avant les résultats."
beat(t, "Mardi, l'action avait même bondi de six pour cent... juste avant les résultats.",
     clip("5"),
     [{"type": "stock", "key": "MRVL", "name": "Marvell", "sub": "Clôture mar. 1/12 · 153,67 $", "pct": "+6 %", "up": True,
       "at_word": w(t, "action")},
      {"type": "source", "text": f"{PM} · {FO}"}])

t = "Alors, qu'est-ce qui coince ?"
beat(t, "Alors... qu'est-ce qui coince ?",
     clip("6"),
     [{"type": "bigtitle", "lines": ["QU'EST-CE", "QUI COINCE ?"], "at_word": 1}])

t = "Ce feuilleton de l'I.A., je le décrypte en direct sur mon Telegram. Lien en bio."
beat(t, "Ce feuilleton de l'I.A., je le décrypte en direct sur mon Telegram. Lien en bio.",
     clip("7"),
     [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Un nom : Lumentum. Marvell veut racheter ce spécialiste de l'optique… en payant uniquement en actions."
beat(t, "Un nom... Lumentum. Marvelle veut racheter ce spécialiste de l'optique... en payant uniquement en actions.",
     clip("8"),
     [{"type": "stock", "key": "LITE", "name": "Lumentum", "sub": "Rachat 100 % en actions", "at_word": w(t, "Lumentum")},
      {"type": "source", "text": f"{RE} · {LB} · {TS}"}])

t = "4,5 actions Marvell par action Lumentum : les actionnaires craignent la dilution."
beat(t, "Quatre actions et demie Marvelle par action Lumentum... les actionnaires craignent la dilution.",
     scr("9"),
     [{"type": "screen_counter", "kicker": "PARITÉ DE L'OFFRE", "value_from": 0, "value_to": 4.5, "decimals": 1,
       "prefix": "", "suffix": "", "color": "gold", "pill": "ACTIONS MARVELL POUR 1 LUMENTUM",
       "desc": f"Inquiétude sur la dilution · {LB} · {RE}"}])

t = "Et la contagion gagne le secteur : Nvidia −2,4 %, AMD −4 %, Micron −3,7 %, Broadcom −2,2 %."
beat(t, "Et la contagion gagne le secteur... Nvidia, A.M.D., Micron, Broadcom.",
     clip("10"),
     [{"type": "tickers", "title": "AVANT-BOURSE · MER. 2/12",
       "rows": [{"name": "Nvidia", "pct": "−2,4 %", "at_word": w(t, "Nvidia"), "key": "NVDA"},
                {"name": "AMD", "pct": "−4 %", "at_word": w(t, "AMD"), "key": "AMD"},
                {"name": "Micron", "pct": "−3,7 %", "at_word": w(t, "Micron"), "key": "MU"},
                {"name": "Broadcom", "pct": "−2,2 %", "at_word": w(t, "Broadcom"), "key": "AVGO"}]},
      {"type": "source", "text": RE}])

t = "Les contrats sur le Nasdaq 100 reculent d'environ 1 % avant l'ouverture."
beat(t, "Les contrats sur le Nasdaq cent reculent d'environ un pour cent avant l'ouverture.",
     scr("11"),
     [{"type": "screen_logos", "kicker": "CONTRATS NASDAQ 100 · AVANT-BOURSE", "value_from": 0, "value_to": 1, "decimals": 0,
       "prefix": "≈ −", "suffix": " %", "color": "red", "pill": "LE REBOND DE L'I.A. CALE",
       "keys": ["MRVL", "NVDA", "AMD", "MU", "AVGO", "CRWV"], "desc": f"{RE} · {PQ} · {PM}"}])

t = "En toile de fond, la Fed : une hausse de taux est quasi acquise le 9 décembre."
beat(t, "En toile de fond, la Fède... une hausse de taux est quasi acquise le neuf décembre.",
     clip("12"),
     [{"type": "news", "at_word": w(t, "hausse"), "left": "FED · RÉUNION DES 8 ET 9 DÉC.", "right": "CME FEDWATCH", "tag": "TAUX",
       "headline": "Une hausse d'un quart de point en décembre est quasiment entièrement intégrée par les marchés",
       "highlight": "quasiment entièrement", "sub": f"{PM} · {RE}"}])

t = "Et le pari d'une hausse d'un demi-point a doublé, à 10 %. Le taux à 10 ans reste au-dessus de 5 %."
beat(t, "Et le pari d'une hausse d'un demi-point a doublé, à dix pour cent... Le taux à dix ans reste au-dessus de cinq pour cent.",
     scr("13"),
     [{"type": "screen_duo",
       "a": {"kicker": "PARI : HAUSSE DE 0,50 PT", "value_to": 10, "decimals": 0, "prefix": "", "suffix": " %", "color": "red",
             "desc": "Doublé en une séance"},
       "b_at_word": w(t, "taux"),
       "b": {"kicker": "TAUX US À 10 ANS", "value_to": 5.07, "decimals": 2, "prefix": "", "suffix": " %", "color": "gold",
             "desc": f"{RE} · {PQ} · {PM}"}}])

t = "Prochains tests : Nvidia au Sénat jeudi, puis l'emploi américain vendredi."
beat(t, "Prochains tests... Nvidia au Sénat, jeudi. Puis l'emploi américain, vendredi.",
     clip("14"),
     [{"type": "date", "text": "JEU. 3/12 : NVIDIA AU SÉNAT · VEN. 4/12 : EMPLOI US", "at_word": 0}])

t = "Et toi : simple trou d'air, ou début d'une vraie correction de l'I.A. ? Dis-le en commentaire."
beat(t, "Et toi... simple trou d'air, ou début d'une vraie correction de l'I.A. ? Dis-le en commentaire.",
     clip("15"),
     [{"type": "bigtitle", "lines": ["TROU D'AIR", "OU CORRECTION ?"], "at_word": w(t, "trou")}])

t = ("Les chiffres, tout le monde les lit. Ce qu'il y a derrière, je te l'explique chaque jour sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de 22 000 personnes y sont déjà. Le lien est en bio.")
beat(t, t.replace("22 000", "vingt-deux mille").replace("déjà.", "déjà...").replace("lit.", "lit..."),
     {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Marvell −8 % malgré un record : ce qui coince", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "2 décembre 2026", "brand": "Invest Family Fr", "hook_type": "question",
        "hook_formula": "question directe", "cta_angle": "Les chiffres, tout le monde les lit ; ce qu'il y a derrière, je l'explique sur Telegram", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad", "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://za.investing.com/news/economy-news/nasdaq-futures-slip-as-ai-rebound-loses-momentum-4605695",
                    "https://piqmarkets.com/story/nasdaq-100-futures-fall-1-as-ai-share-rebound-stalls",
                    "https://premarketdaily.com/2026/12/02/marvells-soft-outlook-and-95-oil-put-nasdaq-futures-on-the-defensive/",
                    "https://www.thestreet.com/latest-news/marvell-technology-mrvl-stock-q3-2027-earnings-call-updates",
                    "https://longbridge.com/en/news/307400725",
                    "https://en.oninvest.com/article/morning-in-new-york-the-ai-sector-s-rally-is-set-to-pause",
                    "https://www.fool.com/coverage/stock-market-today/2026/12/01/stock-market-today-dec-1-marvell-technology-surges-6-ahead-of-earnings-on-ai-infrastructure-demand/"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "chars,", sum(len(b["say"].split()) for b in B), "mots")
