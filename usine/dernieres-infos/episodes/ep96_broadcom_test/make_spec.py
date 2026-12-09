import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep96_broadcom_test'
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

CD = "Chip Dispatch · 6 déc. 2026"
HG = "Gotrade · déc. 2026"
TR = "TipRanks · 8 déc. 2026"
JA = "Journal Arta · 8 déc. 2026"
XT = "XTB · 8-9 déc. 2026"
ZB = "Zonebourse (Boursorama) · 9 déc. 2026"
RB = "Reuters (Boursorama) · 4 déc. 2026"

t = "Près de 10 % perdus en deux séances, et Broadcom joue gros ce soir."
beat(t, "Près de dix pour cent perdus en deux séances... et Broadcom joue gros ce soir.",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "Broadcom"))]},
     [{"type": "date", "text": "MERCREDI 9 DÉCEMBRE 2026 · WALL STREET", "until_beat": 0},
      {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["BROADCOM −9,8 %", "EN 2 SÉANCES", "VOICI POURQUOI"]},
      {"type": "stock", "key": "AVGO", "name": "Broadcom", "sub": "344 $ → 310 $ · jeu. 3/12 → lun. 7/12", "pct": "−9,8 %", "up": False, "size": "big", "y": 1520, "at_word": w(t, "Broadcom")}])

t = "Tout le monde regarde la Fed ce soir. Le vrai test de l'IA est ailleurs."
beat(t, "Tout le monde regarde la Fède ce soir... Le vrai test de l'I.A. est ailleurs.",
     {"shots": [clip("1"), dict(clip("1b"), at_word=w(t, "vrai"))]},
     [{"type": "bigtitle", "lines": ["LE VRAI TEST", "EST AILLEURS"], "at_word": w(t, "vrai")}])

t = "Jeudi dernier, l'action Broadcom valait 344 $. Lundi soir, 310 $."
beat(t, "Jeudi dernier, l'action Broadcom valait trois cent quarante-quatre dollars. Lundi soir... trois cent dix.",
     scr("2"),
     [{"type": "screen_duo", "a": {"kicker": "CLÔTURE JEU. 3/12", "value_to": 344, "decimals": 0, "prefix": "", "suffix": " $", "color": "gold", "desc": TR},
       "b_at_word": w(t, "Lundi"), "b": {"kicker": "CLÔTURE LUN. 7/12", "value_to": 310, "decimals": 0, "prefix": "", "suffix": " $", "color": "red", "desc": f"{JA} · {CD}"}}])

t = "Et ce n'est pas le pire : l'action est plus d'un tiers sous son record de juin."
beat(t, "Et ce n'est pas le pire... l'action est plus d'un tiers sous son record de juin.",
     clip("3"),
     [{"type": "stock", "key": "AVGO", "name": "Broadcom", "sub": "Plus haut sur un an : 481,57 $ (2 juin)", "pct": "−35 %", "up": False, "size": "big", "y": 1480, "at_word": w(t, "tiers")},
      {"type": "source", "text": f"{JA} · {CD}"}])

t = "Le coupable ? Un article sur OpenAI, l'un de ses grands clients de puces sur mesure."
beat(t, "Le coupable ? Un article sur Open A.I., l'un de ses grands clients de puces sur mesure.",
     {"shots": [clip("4"), dict(clip("4b"), at_word=w(t, "puces"))]},
     [{"type": "news", "at_word": w(t, "article"), "left": "WALL STREET JOURNAL", "right": "4 DÉC. 2026", "tag": "OPENAI",
       "headline": "Les revenus d'OpenAI plafonnent près de 50 Md$, environ 20 % sous ses objectifs internes",
       "highlight": "20 % sous ses objectifs", "sub": f"{CD} · Motley Fool"}])

t = "Vendredi, Broadcom plonge de 7,8 %. Nvidia aussi, le même jour."
beat(t, "Vendredi, Broadcom plonge de près de huit pour cent... Nvidia aussi, le même jour.",
     scr("5"),
     [{"type": "tickers", "title": "WALL STREET · VENDREDI 4 DÉCEMBRE", "rows": [
         {"name": "Broadcom", "pct": "−7,82 %", "at_word": w(t, "Broadcom"), "key": "AVGO", "up": False},
         {"name": "Nvidia", "pct": "−7,8 %", "at_word": w(t, "Nvidia"), "key": "NVDA", "up": False}]},
      {"type": "source", "text": f"{CD} · {HG} · {RB}"}])

t = "Alors, qui va dire si la fête de l'IA est finie ?"
beat(t, "Alors... qui va dire si la fête de l'I.A. est finie ?", clip("6"),
     [{"type": "bigtitle", "lines": ["LA FÊTE DE L'IA", "EST-ELLE FINIE ?"], "at_word": w(t, "fête")}])

t = "Ces résultats, je les décortique en direct sur mon Telegram. Lien en bio."
beat(t, t.replace("Telegram", "Télégrame"), clip("7"),
     [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Réponse ce soir, après la clôture de Wall Street : Broadcom publie ses comptes."
beat(t, "Réponse ce soir, après la clôture de Wall Street... Broadcom publie ses comptes.",
     {"shots": [clip("8"), dict(clip("8b"), at_word=w(t, "Broadcom"))]},
     [{"type": "bigtitle", "lines": ["CE SOIR,", "APRÈS 22 H"], "at_word": w(t, "soir")},
      {"type": "stock", "key": "AVGO", "name": "Broadcom", "sub": "Résultats du 4e trimestre · conférence à 23 h", "y": 1480, "at_word": w(t, "Broadcom")},
      {"type": "source", "text": f"{XT} · {HG}"}])

t = "Wall Street attend près de 35 milliards de dollars de ventes sur trois mois : presque le double d'il y a un an."
beat(t, "Wall Street attend près de trente-cinq milliards de dollars de ventes sur trois mois... presque le double d'il y a un an.",
     scr("9"),
     [{"type": "screen_counter", "kicker": "VENTES ATTENDUES · 3 MOIS", "value_from": 0, "value_to": 35, "decimals": 0, "prefix": "", "suffix": " Md$", "color": "gold",
       "pill": "34,9 MD$ · +93 % SUR UN AN", "desc": f"{XT} · {TR} · {HG}", "logo": "AVGO"}])

t = "Rien que l'IA : 21,7 milliards promis. Plus de trois fois plus qu'il y a un an."
beat(t, "Rien que l'I.A. : près de vingt-deux milliards promis. Plus de trois fois plus qu'il y a un an.",
     scr("10"),
     [{"type": "screen_counter", "kicker": "PUCES IA · CE TRIMESTRE", "value_from": 0, "value_to": 21.7, "decimals": 1, "prefix": "", "suffix": " Md$", "color": "gold",
       "pill": "+236 % SUR UN AN", "desc": f"{HG} · {XT}", "logo": "AVGO"}])

t = "Mais les options parient sur un mouvement de 10 %, dans un sens ou dans l'autre."
beat(t, "Mais les options parient sur un mouvement de dix pour cent... dans un sens ou dans l'autre.",
     scr("11"),
     [{"type": "screen_duo", "a": {"kicker": "SI LES CHIFFRES RASSURENT", "value_to": 10, "decimals": 0, "prefix": "+", "suffix": " %", "color": "green", "desc": "options · mouvement implicite"},
       "b_at_word": w(t, "sens"), "b": {"kicker": "S'ILS DÉÇOIVENT", "value_to": 10, "decimals": 0, "prefix": "−", "suffix": " %", "color": "red", "desc": f"{TR} · {HG}"}}])

t = "Et le twist : deux heures avant, à 20 h, la Fed devrait relever ses taux."
beat(t, "Et le twist... deux heures avant, à vingt heures, la Fède devrait relever ses taux.",
     scr("12"),
     [{"type": "tickers", "title": "CE SOIR · HEURE DE PARIS", "rows": [
         {"name": "Fed : hausse de taux attendue", "pct": "20 H", "at_word": w(t, "20"), "key": "NDAQ", "up": True},
         {"name": "Résultats de Broadcom", "pct": "22 H", "at_word": w(t, "relever"), "key": "AVGO", "up": True}]},
      {"type": "source", "text": f"{ZB} · {XT}"}])

t = "Et pour toi ? Si tu as un ETF monde ou Nasdaq, Broadcom est dedans."
beat(t, "Et pour toi ? Si tu as un E.T.F. sur le monde, ou sur le Nasdaq... Broadcom est dedans.",
     {"shots": [clip("13"), dict(clip("13b"), at_word=w(t, "Broadcom"))]},
     [{"type": "bigtitle", "lines": ["BROADCOM", "DANS TON ETF ?"], "at_word": w(t, "ETF")}])

t = "Le chiffre à surveiller : l'IA en 2027. La direction vise environ 115 milliards de dollars."
beat(t, "Le chiffre à surveiller : l'I.A. en deux mille vingt-sept. La direction vise environ cent quinze milliards de dollars.",
     scr("14"),
     [{"type": "screen_counter", "kicker": "VENTES IA VISÉES · 2027", "value_from": 0, "value_to": 115, "decimals": 0, "prefix": "", "suffix": " Md$", "color": "gold",
       "pill": "ENVIRON LE DOUBLE DE 2026", "desc": f"{XT} · {TR}", "logo": "AVGO"}])

t = "Alors, simple trou d'air… ou premier vrai craquement de l'IA ?"
beat(t, "Alors... simple trou d'air... ou premier vrai craquement de l'I.A. ?",
     clip("15"),
     [{"type": "bigtitle", "lines": ["TROU D'AIR", "OU CRAQUEMENT ?"], "at_word": w(t, "trou")}])

t = ("Ce que je viens de te montrer, mes abonnés l'ont lu avant tout le monde. Sur mon canal Telegram gratuit : "
     "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. "
     "Plus de 22 000 personnes y sont déjà. Entre, le lien est en bio.")
say = ("Ce que je viens de te montrer, mes abonnés l'ont lu avant tout le monde... Sur mon canal Télégrame gratuit : "
       "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. "
       "Plus de vingt-deux mille personnes y sont déjà. Entre, le lien est en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Broadcom : les résultats décortiqués dès ce soir", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "9 décembre 2026", "brand": "Invest Family Fr", "hook_type": "breaking", "hook_formula": "personne n'en parle",
        "cta_angle": "Ce que je viens de te montrer, mes abonnés l'ont lu avant tout le monde", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://chipdispatch.com/articles/broadcom-falls-7-8-on-openai-fears-ahead-earnings",
                    "https://www.heygotrade.com/en/news/broadcom-earnings-preview-ai-revenue-guidance/",
                    "https://www.tipranks.com/news/broadcom-q4-earnings-preview-heres-what-options-traders-and-analysts-expect-from-avgo-stock?amp=",
                    "https://journalarta.com/en/2026/12/08/broadcom-avgo-stock-tests-300-86-support-a-day-before-its-earnings/",
                    "https://www.xtb.com/int/market-analysis/news-and-research/will-broadcom-earnings-report-help-nasdaq-to-rebound-ai-sector-in-focus",
                    "https://www.xtb.com/fr/analyses-marches/nasdaq-100-fed-broadcom-nvidia-ouverture-09-12-2026",
                    "https://www.boursorama.com/bourse/actualites/paris-et-l-europe-affichent-bonne-mine-avant-la-sentence-de-la-fed-570780c78d41f2dda06913446d4a76de"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats", sum(len(b['say'].split()) for b in B), "mots")
