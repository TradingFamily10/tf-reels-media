import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep88_taiwan_nvidia'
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

BL = "Bloomberg via Yahoo Finance · 7 déc. 2026"
GE = "GlobalEye24 · 7 déc. 2026"
TT = "Taipei Times (Bloomberg) · 6-7 déc. 2026"
ND = "NewsAgent Data · 7 déc. 2026"
RT = "Reuters via Boursorama · 7 déc. 2026, 04h05"
SW = "Bloomberg via swissinfo · 7 déc. 2026"
TL = "The Library / Kotak Neo · clôture ven. 4 déc. 2026"
CD = "Chip Dispatch · 6 déc. 2026"

# 0 — accroche breaking, formule « coupable inattendu »
t = "Taïwan plonge jusqu'à 5 % ce matin. Le coupable ? Pas la Chine. Nvidia."
beat(t, "Taïwan plonge jusqu'à cinq pour cent ce matin... Le coupable ? Pas la Chine. Nvidia.",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "coupable"))]},
     [{"type": "date", "text": "LUNDI 7 DÉCEMBRE 2026 · BOURSE DE TAÏPEI", "until_beat": 0},
      {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["TAÏWAN −5 %", "CE MATIN", "LA FAUTE À NVIDIA ?"]},
      {"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "Le coupable", "size": "big", "y": 1520, "at_word": w(t, "Nvidia")}])

t = "Et ce n'est pas le pire : TSMC, le fabricant de ses puces, perd plus de 4 %."
beat(t, "Et ce n'est pas le pire... T.S.M.C., le fabricant de ses puces, perd plus de quatre pour cent.",
     clip("1"),
     [{"type": "stock", "key": "TSM", "name": "TSMC", "sub": "Bourse de Taïpei · lundi matin", "pct": "> −4 %", "up": False,
       "size": "big", "y": 1480, "at_word": w(t, "TSMC")},
      {"type": "source", "text": f"{BL} · {ND}"}])

t = "L'indice de Taïpei finissait vendredi à près de 41 000 points. Ce matin, il tombe vers 38 900."
beat(t, "L'indice de Taïpei finissait vendredi à près de quarante et un mille points... Ce matin, il tombe vers trente-huit mille neuf cents.",
     scr("2"),
     [{"type": "screen_duo",
       "a": {"kicker": "TAIEX · VEN. 4/12 (PTS)", "value_to": 40963, "decimals": 0, "prefix": "", "suffix": "", "color": "gold",
             "desc": TL},
       "b_at_word": w(t, "matin"),
       "b": {"kicker": "TAIEX · LUN. 7/12 (PTS)", "value_to": 38911, "decimals": 0, "prefix": "", "suffix": "", "color": "red",
             "desc": f"≈ −5 % · {GE} · {BL}"}}])

t = "Tout part d'un document déposé vendredi : Nvidia « réévalue » certaines livraisons à Taïwan, pour respecter la loi américaine."
beat(t, "Tout part d'un document déposé vendredi... Nvidia réévalue certaines livraisons à Taïwan, pour respecter la loi américaine.",
     {"shots": [clip("3"), dict(clip("4"), at_word=w(t, "respecter"))]},
     [{"type": "news", "at_word": w(t, "Nvidia"), "left": "DÉPÔT RÉGLEMENTAIRE", "right": "VEN. 4 DÉC.", "tag": "NVIDIA",
       "headline": "Nvidia réévalue certaines livraisons de produits à Taïwan pour vérifier qu'elles respectent la loi américaine",
       "highlight": "réévalue", "sub": f"{TT} · {BL}"}])

t = "Alors, pourquoi toute la Bourse de Taïwan panique-t-elle ?"
beat(t, "Alors... pourquoi toute la Bourse de Taïwan panique-t-elle ?",
     clip("5"),
     [{"type": "bigtitle", "lines": ["POURQUOI", "TAÏWAN PANIQUE ?"], "at_word": w(t, "pourquoi")}])

t = "Cette secousse, je la suis en direct sur mon Telegram. Lien en bio."
beat(t, "Cette secousse, je la suis en direct sur mon Telegram. Lien en bio.", clip("6"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Parce que les clients basés à Taïwan pèsent plus d'un quart des ventes de Nvidia."
beat(t, "Parce que les clients basés à Taïwan pèsent plus d'un quart des ventes de Nvidia.",
     scr("7"),
     [{"type": "screen_counter", "kicker": "NVIDIA · CLIENTS À TAÏWAN", "value_from": 0, "value_to": 30, "decimals": 0,
       "prefix": "", "suffix": " Md$", "color": "gold", "pill": "30,3 Md$ SUR 115,8 Md$ · 1 TRIMESTRE", "desc": TT, "logo": "NVDA"}])

t = "La vraie question : comment ses puces les plus avancées ont-elles fini en Chine ?"
beat(t, "La vraie question : comment ses puces les plus avancées ont-elles fini en Chine ?",
     clip("9"),
     [{"type": "bigtitle", "lines": ["DES PUCES", "EN CHINE ?"], "at_word": w(t, "Chine")}])

t = "Un serveur Nvidia retrouvé à Shanghai a été relié, par son numéro de série, à un fabricant taïwanais."
beat(t, "Un serveur Nvidia retrouvé à Shanghaï a été relié, par son numéro de série, à un fabricant taïwanais.",
     clip("10"),
     [{"type": "news", "at_word": w(t, "Shanghai"), "left": "ENQUÊTE BLOOMBERG", "right": "DÉC. 2026", "tag": "SERVEURS I.A.",
       "headline": "Un rack Nvidia GB300 repéré dans un data center de Shanghai relié à un fabricant taïwanais par son numéro de série",
       "highlight": "numéro de série", "sub": f"{TT} · {CD}"}])

t = "Résultat : vendredi, Nvidia a déjà perdu près de 8 %, à 138 dollars."
beat(t, "Résultat... vendredi, Nvidia a déjà perdu près de huit pour cent, à cent trente-huit dollars.",
     scr("11"),
     [{"type": "tickers", "title": "WALL STREET · CLÔTURE VEN. 4/12", "rows": [
         {"name": "Nvidia", "pct": "−7,8 %", "at_word": w(t, "Nvidia"), "key": "NVDA", "up": False},
         {"name": "Action Nvidia", "pct": "138,81 $", "at_word": w(t, "138"), "key": "NVDA", "up": False}]},
      {"type": "source", "text": f"{RT} · {CD}"}])

t = "Et pour toi ? Avant l'ouverture, les contrats sur l'Euro Stoxx 50 reculent déjà jusqu'à 0,5 %."
beat(t, "Et pour toi ? Avant l'ouverture, les contrats sur l'Euro Stoxx cinquante reculent déjà... jusqu'à un demi pour cent.",
     {"shots": [clip("12"), dict(clip("12b"), at_word=w(t, "contrats"))]},
     [{"type": "tickers", "title": "EUROPE · CONTRATS AVANT L'OUVERTURE", "rows": [
         {"name": "Euro Stoxx 50", "pct": "−0,5 %", "at_word": w(t, "Euro"), "up": False},
         {"name": "Taïwan · Taiex", "pct": "−5 %", "at_word": w(t, "reculent"), "up": False}]},
      {"type": "source", "text": f"{RT} · {SW}"}])

t = "Et mercredi, double rendez-vous : la Fed devrait monter ses taux, et Nvidia doit enfin publier ses comptes."
beat(t, "Et mercredi, double rendez-vous... la Fède devrait monter ses taux, et Nvidia doit enfin publier ses comptes.",
     {"shots": [clip("13"), dict(clip("14"), at_word=w(t, "Nvidia"))]},
     [{"type": "date", "text": "MERCREDI 9 DÉCEMBRE · FED + COMPTES NVIDIA", "at_word": w(t, "mercredi")},
      {"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "Date limite du rapport trimestriel", "y": 1500, "at_word": w(t, "Nvidia")},
      ])

t = "Alors, simple coup de froid sur Taïwan, ou début d'une crise de confiance dans les puces de l'I.A. ?"
beat(t, "Alors... simple coup de froid sur Taïwan, ou début d'une crise de confiance dans les puces de l'I.A. ?",
     clip("15"),
     [{"type": "bigtitle", "lines": ["COUP DE FROID", "OU CRISE ?"], "at_word": w(t, "coup")}])

t = ("Chaque matin, je fais le tri dans le bruit pour toi sur mon Telegram : l'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées et mes opportunités en temps réel, gratuitement. Plus de 22 000 personnes. Entre dans le canal, lien en bio.")
say = ("Chaque matin, je fais le tri dans le bruit pour toi sur mon Telegram... l'actu géopolitique et financière décortiquée, "
       "mes analyses d'actions détaillées et mes opportunités en temps réel, gratuitement. Plus de vingt-deux mille personnes. Entre dans le canal, lien en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Taïwan −5 % : mon point avant l'ouverture", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "7 décembre 2026", "brand": "Invest Family Fr", "hook_type": "breaking",
        "hook_formula": "coupable inattendu", "cta_angle": "Chaque matin, je fais le tri dans le bruit pour toi",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://finance.yahoo.com/markets/stocks/articles/taiwan-stocks-tumble-5-nvidia-013108846.html",
                    "https://globaleye24.com/news/taiwans-taiex-plunges-5-pct-as-asian-stocks-and-us-futures-slide-4433",
                    "https://newsagentdata.com/news/a/1292875722-taiwan-stocks-fall-5-early-after-nvidia-discloses-shipment",
                    "https://seekingalpha.com/news/4679812-taiwan-shares-slide-as-nvidia-shipment-review-deepens-ai-concerns",
                    "https://www.taipeitimes.com/News/front/archives/2026/12/06/2003868960",
                    "https://www.taipeitimes.com/News/biz/archives/2026/12/07/2003868992",
                    "https://www.boursorama.com/bourse/actualites/les-actions-reculent-en-asie-l-affaire-nvidia-maintient-l-attention-sur-les-risques-lies-a-l-ia-eedb06328dc2da7438108fd5fbd7d067",
                    "https://www.swissinfo.ch/eng/asian-stocks-erase-early-gains,-bitcoin-steadies:-markets-wrap/92497430",
                    "https://chipdispatch.com/articles/nvidias-8-plunge-after-delayed-10-q-raises-taiwan-supply-chain-risk",
                    "https://thelibraryestate.com/taiwan-markets-pre-market-briefing-ai-sector-retreat-erases-taiex-gains-dec-7-2026/",
                    "https://www.kotakneo.com/news/global-markets/taiwan-stock-index-plunges-over-1000-points-as-us-chip-export-concerns-drag-tsmc-and-tech-stocks/"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "car.")
