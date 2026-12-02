import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep74_ormuz_mines'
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
AJ = "Al Jazeera · 1er déc. 2026"
INV = "Investing.com · 1er déc. 2026"
YF = "Yahoo Finance · 1er déc. 2026"
LB = "Longbridge · 2 déc. 2026"
FO = "Fortune · 1er déc. 2026"
ABC = "ABC News · 1er déc. 2026"
GV = "GV Wire (Reuters) · 1er déc. 2026"
NT = "Nation Thailand · 1er déc. 2026"
FS = "FinScans · 1er déc. 2026"
ABC = "ABC Bourse · 2 déc. 2026"
BO = "Boursorama (Reuters) · 2 déc. 2026"
PO = "Political.org · 2 déc. 2026"
RA = "Rallies.ai · 1er déc. 2026"
EA = "Eurasia Business News · 2 déc. 2026"

# 0 — accroche (breaking, formule « coupable inattendu »)
t = "Ce n'est pas la Fed qui fait trembler les marchés cette semaine. Ce sont des mines."
beat(t, "Ce n'est pas la Fède qui fait trembler les marchés cette semaine... Ce sont des mines.",
     {"shots": [clip("0"), {**clip("0b"), "at_word": w(t, "Ce", 1)}]},
     [{"type": "date", "text": "MARDI 1ER DÉCEMBRE 2026 · DÉTROIT D'ORMUZ", "until_beat": 1},
      {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["3 PÉTROLIERS", "SUR DES MINES", "LE BRENT +4,8 %"]}])

t = "Mardi, 3 pétroliers ont heurté des mines en quittant le détroit d'Ormuz."
beat(t, "Mardi, trois pétroliers ont heurté des mines en quittant le détroit d'Ormuz.",
     clip("1"),
     [{"type": "news", "at_word": w(t, "pétroliers"), "left": "DÉTROIT D'ORMUZ", "right": "1ER DÉC.", "tag": "ALERTE",
       "headline": "Trois pétroliers heurtent des mines en quittant le détroit d'Ormuz : explosions et incendies",
       "highlight": "Trois pétroliers", "sub": f"Gardiens de la révolution, cités par {GV} · {NT}"}])

t = "Explosions, incendies… le 3e a pris feu au large d'Oman."
beat(t, "Explosions, incendies... le troisième a pris feu au large d'Oman.",
     clip("2"),
     [{"type": "source", "text": f"{GV} · {NT}"}])

t = "Résultat : le Brent bondit de près de 5 % en une seule séance."
beat(t, "Résultat... le baril de Brent bondit de près de cinq pour cent en une seule séance.",
     scr("3"),
     [{"type": "screen_counter", "kicker": "BRENT · CLÔTURE DU 1ER DÉCEMBRE", "value_from": 0, "value_to": 4.81, "decimals": 2,
       "prefix": "+", "suffix": " %", "color": "green", "pill": "94,79 $ LE BARIL",
       "desc": f"WTI +4,87 % à 86,41 $ · {GV} · {NT}"}])

t = "Et ce matin, il grimpe encore d'environ 1 %."
beat(t, "Et ce matin... il grimpe encore d'environ un pour cent.",
     clip("4"),
     [{"type": "tickers", "title": "PÉTROLE · CE MATIN", "at_word": w(t, "matin"),
       "rows": [{"name": "Brent · 95,70 $", "pct": "+1 %", "at_word": w(t, "grimpe")},
                {"name": "WTI · 87,31 $", "pct": "+1 %", "at_word": w(t, "environ")}]},
      {"type": "source", "text": f"{ABC} · {BO}"}])

t = "Et Téhéran menace : si l'Iran ne peut pas exporter son pétrole, personne d'autre ne devrait le pouvoir."
beat(t, "Et Téhéran menace... si l'Iran ne peut pas exporter son pétrole, personne d'autre ne devrait le pouvoir.",
     clip("5"),
     [{"type": "news", "at_word": w(t, "menace"), "left": "IRAN · NÉGOCIATEUR EN CHEF", "right": "1ER DÉC.", "tag": "CITATION",
       "headline": "« Si l'Iran ne peut pas exporter son pétrole, personne d'autre ne devrait pouvoir le faire »",
       "highlight": "personne d'autre", "sub": f"Propos rapportés par l'agence Fars · {GV} · {NT}"}])

t = "Depuis fin août, la capacité des pétroliers vides en route vers le Golfe a fondu de 40 %."
beat(t, "Depuis fin août, la capacité des pétroliers vides en route vers le Golfe a fondu de quarante pour cent.",
     scr("7"),
     [{"type": "screen_counter", "kicker": "PÉTROLIERS VIDES VERS LE GOLFE", "value_from": 0, "value_to": 40, "decimals": 0,
       "prefix": "−", "suffix": " %", "color": "red", "pill": "DEPUIS FIN AOÛT",
       "desc": f"Capacité de transport à vide · {GV} · {NT}"}])

t = "Alors, qui va payer la facture ?"
beat(t, "Alors... qui va payer la facture ?",
     clip("8"),
     [{"type": "bigtitle", "lines": ["QUI VA PAYER", "LA FACTURE ?"], "at_word": 1}])

t = "Ormuz, je le surveille en direct sur mon Telegram. Lien en bio."
beat(t, "Ormuz, je le surveille en direct sur mon Telegram. Lien en bio.",
     clip("9"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Toi. Parce qu'un pétrole cher, c'est de l'inflation qui revient… jusqu'à la pompe."
beat(t, "Toi. Parce qu'un pétrole cher, c'est de l'inflation qui revient... jusqu'à la pompe.",
     clip("10"),
     [{"type": "bigtitle", "lines": ["L'INFLATION", "REVIENT À LA POMPE"], "at_word": w(t, "inflation")}])

t = "Et l'inflation, c'est l'ennemi de la Fed, qui devrait remonter ses taux le 9 décembre."
beat(t, "Et l'inflation, c'est l'ennemi de la Fède... qui devrait remonter ses taux le neuf décembre.",
     clip("11"),
     [{"type": "news", "at_word": w(t, "remonter"), "left": "FED · RÉUNION DES 8 ET 9 DÉC.", "right": "CME FEDWATCH", "tag": "TAUX",
       "headline": "Une hausse d'un quart de point reste le scénario central ; un pari sur un demi-point a fait son apparition",
       "highlight": "un quart de point", "sub": f"{PO} · {BO}"}])

t = "Pendant ce temps, le taux américain à 10 ans dépasse déjà 5 %."
beat(t, "Pendant ce temps, le taux américain à dix ans dépasse déjà cinq pour cent.",
     scr("12"),
     [{"type": "screen_duo",
       "a": {"kicker": "TAUX US À 10 ANS", "value_to": 5.07, "decimals": 2, "prefix": "", "suffix": " %", "color": "red", "desc": "Mercredi matin"},
       "b_at_word": w(t, "déjà"),
       "b": {"kicker": "DOLLAR / YEN", "value_to": 160.86, "decimals": 2, "prefix": "", "suffix": " ¥", "color": "gold",
             "desc": f"Au-dessus de 160 · {ABC} · {BO} · {PO}"}}])

t = "Les géants du pétrole, eux, montaient dès l'avant-Bourse mardi : Exxon +1 %, Chevron +1,2 %."
beat(t, "Les géants du pétrole, eux, montaient dès l'avant-Bourse, mardi... Exxon, Chevron.",
     clip("13"),
     [{"type": "tickers", "title": "AVANT-BOURSE · MARDI 1/12",
       "rows": [{"name": "Exxon Mobil", "pct": "+1 %", "at_word": w(t, "Exxon"), "key": "XOM"},
                {"name": "Chevron", "pct": "+1,2 %", "at_word": w(t, "Chevron"), "key": "CVX"}]},
      {"type": "source", "text": RA}])

t = "Le paradoxe ? Riyad s'apprête à baisser ses prix pour l'Asie. Le pétrole ne manque pas : c'est le passage qui fait peur."
beat(t, "Le paradoxe ? Riyad s'apprête à baisser ses prix pour l'Asie. Le pétrole ne manque pas... c'est le passage qui fait peur.",
     clip("14"),
     [{"type": "news", "at_word": w(t, "Riyad"), "left": "ARABIE SAOUDITE · ARAB LIGHT", "right": "JANVIER", "tag": "PARADOXE",
       "headline": "Riyad devrait baisser pour le 3e mois de suite le prix de son brut vendu en Asie, signe d'une offre abondante",
       "highlight": "3e mois de suite", "sub": f"{GV} · {FS}"}])

t = "Prochain test : vendredi avec l'emploi américain, puis la Fed le 9 décembre."
beat(t, "Prochain test... vendredi, avec l'emploi américain. Puis la Fède, le neuf décembre.",
     clip("15"),
     [{"type": "date", "text": "VEN. 4/12 : EMPLOI US · MER. 9/12 : FED", "at_word": 0}])

t = "Et toi : le baril à 100 dollars avant la fin de l'année, scénario possible ? Dis-le en commentaire."
beat(t, "Et toi... le baril à cent dollars avant la fin de l'année, scénario possible ? Dis-le en commentaire.",
     clip("16"),
     [{"type": "bigtitle", "lines": ["100 $ LE BARIL", "AVANT 2027 ?"], "at_word": w(t, "baril")}])

t = ("Ce que je viens de te montrer, mes abonnés l'ont lu avant tout le monde, sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de 22 000 personnes y sont déjà. Le lien est en bio.")
beat(t, t.replace("22 000", "vingt-deux mille").replace("déjà.", "déjà..."),
     {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Ormuz : 3 pétroliers touchés, ce qui change", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "2 décembre 2026", "brand": "Invest Family Fr", "hook_type": "breaking",
        "hook_formula": "coupable inattendu", "cta_angle": "Ce que je viens de te montrer, mes abonnés l'ont lu avant tout le monde", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad", "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://gvwire.com/2026/12/01/oil-prices-rise-nearly-5-as-demand-rebounds-middle-east-supply-disrupted/",
                    "https://www.nationthailand.com/news/world/40074157",
                    "https://finscans.com/fr/news/2026/12/01/le-brent-touche-9191-alors-que-les-attaques-contre-des",
                    "https://www.abcbourse.com/marches/l-europe-attendue-pres-de-l-equilibre-le-petrole-continue-de-monter_706967",
                    "https://www.boursorama.com/bourse/actualites/l-europe-consolide-en-attendant-la-fed-apres-le-rebond-dans-la-tech-4a716b5d82c1c5e0695d4df206963b0d",
                    "https://political.org/2026/12/02/stocks-wobble-as-dollar-holds-near-21-month-high-on-bets-for-a-bigger-fed-rate-hike/",
                    "https://rallies.ai/news/us-energy-stocks-rise-as-oil-prices-gain-on-hormuz-shipping-disruptions-b2cbc3604ae8d097",
                    "https://eurasiabusinessnews.com/2026/12/02/u-s-stock-market-today-december-1-2026-nasdaq-climbs-1-3-oil-price-at-91-gold-at-3654/"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "chars,", sum(len(b["say"].split()) for b in B), "mots")
