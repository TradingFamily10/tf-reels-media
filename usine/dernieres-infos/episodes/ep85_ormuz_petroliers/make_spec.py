import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep85_ormuz_petroliers'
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

RT = "Reuters · 5 déc. 2026"
MM = "AFP via Malay Mail · 5 déc. 2026"
DP = "Daily Pakistan · 30 sept. 2026"
RIO = "The Rio Times · 5 déc. 2026"

AFP = "AFP via Marine & Océans · 5 déc. 2026"
AP = "AP via GSM · 5 déc. 2026"
MD = "Morgan Downey Commodity News · 5 déc. 2026"
AJ = "Al Jazeera · 5 déc. 2026"
TOI = "Times of Israel / WSJ · 5 déc. 2026"
RO = "Roole (données 7 h) · 4 déc. 2026"

# 0 — accroche bignum, formule « chiffre choc »
t = "5 pétroliers en feu en une seule journée, à Ormuz."
beat(t, "Cinq pétroliers en feu... en une seule journée, à Ormuz.",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "journée"))]},
     [{"type": "hook_bignum", "value_to": 5, "prefix": "", "suffix": "", "unit": "PÉTROLIERS EN FEU · ORMUZ",
       "label": "Samedi 5 décembre 2026 · selon les Gardiens de la révolution", "logos": ["TTE", "SHEL", "ARAMCO", "XOM"],
       "reveal_at_word": w(t, "journée"), "count_dur": 0.8}])

t = "Et ce n'est pas le pire : la veille, un F-16 américain s'est abîmé près du détroit."
beat(t, "Et ce n'est pas le pire... la veille, un F seize américain s'est abîmé près du détroit.",
     clip("1"),
     [{"type": "bigtitle", "lines": ["UN F-16 AMÉRICAIN", "TOMBÉ PRÈS D'ORMUZ"], "at_word": w(t, "F-16")},
      {"type": "source", "text": f"{AJ} · {TOI}"}])

t = "Samedi, les Gardiens de la révolution iraniens ont revendiqué ces explosions, à l'est d'Ormuz."
beat(t, "Samedi, les Gardiens de la révolution iraniens ont revendiqué ces explosions, à l'est d'Ormuz.",
     clip("2"),
     [{"type": "date", "text": "SAMEDI 5 DÉCEMBRE 2026 · DÉTROIT D'ORMUZ", "until_beat": 2},
      {"type": "news", "at_word": w(t, "revendiqué"), "left": "IRAN · ORMUZ", "right": "5 DÉC.", "tag": "PÉTROLIERS",
       "headline": "Les Gardiens annoncent cinq pétroliers « en infraction » en feu à l'est d'Ormuz",
       "highlight": "cinq pétroliers", "sub": f"{AFP} · {AP}"}])

t = "Côté britannique, l'UKMTO confirme trois navires touchés, dont deux en feu près de Fujaïrah."
beat(t, "Côté britannique, l'agence U.K.M.T.O. confirme trois navires touchés... dont deux en feu près de Foujaïra.",
     scr("3"),
     [{"type": "screen_counter", "kicker": "UKMTO · NAVIRES TOUCHÉS", "value_from": 0, "value_to": 3, "decimals": 0,
       "prefix": "", "suffix": "", "color": "red", "pill": "DONT 2 EN FEU · FUJAÏRAH (ÉMIRATS)", "desc": f"{AP}"}])

t = "Parmi eux, un pétrolier indien frappé au mouillage. Ses 33 marins sont sains et saufs."
beat(t, "Parmi eux, un pétrolier indien frappé au mouillage... Ses trente-trois marins sont sains et saufs.",
     {"shots": [clip("4"), dict(clip("4b"), at_word=w(t, "marins"))]},
     [{"type": "bigtitle", "lines": ["33 MARINS", "SAINS ET SAUFS"], "at_word": w(t, "marins")},
      {"type": "source", "text": f"{MD} · {AFP}"}])

t = "Pourquoi ? Téhéran accuse ces navires de charger du pétrole par une route interdite."
beat(t, "Pourquoi ?... Téhéran accuse ces navires de charger du pétrole par une route interdite.",
     clip("5"),
     [{"type": "bigtitle", "lines": ["UNE ROUTE", "« INTERDITE »"], "at_word": w(t, "route")},
      {"type": "source", "text": f"{AFP} · {AP}"}])

t = "Alors, qui va payer la facture de ce bras de fer ?"
beat(t, "Alors... qui va payer la facture de ce bras de fer ?",
     clip("6"),
     [{"type": "bigtitle", "lines": ["QUI VA PAYER", "LA FACTURE ?"], "at_word": w(t, "payer")}])

t = "Ormuz, je le suis heure par heure sur mon Telegram. Lien en bio."
beat(t, "Ormuz, je le suis heure par heure sur mon Telegram. Lien en bio.", clip("7"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Toi, à la pompe. Vendredi, le gazole coûtait déjà plus de 2 euros le litre en moyenne."
beat(t, "Toi, à la pompe... Vendredi, le gazole coûtait déjà plus de deux euros le litre, en moyenne.",
     scr("8"),
     [{"type": "screen_duo",
       "a": {"kicker": "GAZOLE · FRANCE", "value_to": 2.048, "decimals": 3, "prefix": "", "suffix": " €/L", "color": "red",
             "desc": "moyenne nationale ven. 4/12"},
       "b_at_word": w(t, "litre"),
       "b": {"kicker": "SP95-E10 · FRANCE", "value_to": 1.913, "decimals": 3, "prefix": "", "suffix": " €/L", "color": "gold",
             "desc": f"{RO}"}}])

t = "Avant la guerre, un cinquième des hydrocarbures du monde passait par ce détroit."
beat(t, "Avant la guerre, un cinquième des hydrocarbures du monde passait par ce détroit.",
     scr("9"),
     [{"type": "screen_counter", "kicker": "VIA ORMUZ AVANT GUERRE", "value_from": 0, "value_to": 20, "decimals": 0,
       "prefix": "≈ ", "suffix": " %", "color": "gold", "pill": "DES HYDROCARBURES MONDIAUX", "desc": f"{AFP}"}])

t = "Et selon l'Iran, c'est déjà la troisième annonce de ce genre en une semaine."
beat(t, "Et selon l'Iran, c'est déjà la troisième annonce de ce genre en une semaine.",
     {"shots": [clip("10"), dict(clip("10b"), at_word=w(t, "troisième"))]},
     [{"type": "bigtitle", "lines": ["3e ANNONCE", "EN UNE SEMAINE"], "at_word": w(t, "troisième")},
      {"type": "source", "text": f"{AP}"}])

t = "Et pourtant, vendredi, le Brent a reculé de 1,4 %, à 91,63 dollars le baril."
beat(t, "Et pourtant, vendredi, le Brent a reculé... à plus de quatre-vingt-onze dollars le baril.",
     scr("11"),
     [{"type": "screen_logos", "kicker": "BRENT · VEN. 4/12", "value_from": 80, "value_to": 91.63, "decimals": 2,
       "prefix": "", "suffix": " $", "color": "red", "pill": "−1,4 % · AVANT LES EXPLOSIONS DE SAMEDI",
       "keys": ["TTE", "SHEL", "BP", "XOM", "CVX", "ARAMCO"], "desc": f"{MD}"}])

t = "Le piège : ces explosions sont arrivées samedi, marchés fermés."
beat(t, "Le piège... ces explosions sont arrivées samedi, marchés fermés.",
     clip("12"),
     [{"type": "bigtitle", "lines": ["SAMEDI,", "MARCHÉS FERMÉS"], "at_word": w(t, "samedi")}])

t = "Les banques, elles, voient encore un surplus de 3 millions de barils par jour en 2027."
beat(t, "Les banques, elles, voient encore un surplus de trois millions de barils par jour en deux mille vingt-sept.",
     scr("13"),
     [{"type": "screen_counter", "kicker": "SURPLUS ATTENDU 2027", "value_from": 0, "value_to": 3, "decimals": 0,
       "prefix": "", "suffix": " M b/j", "color": "gold", "pill": "PRÉVISION MACQUARIE", "desc": f"{MD}"}])

t = "Verdict dans la nuit de dimanche à lundi, quand le pétrole rouvre. TotalEnergies et Shell seront scrutés."
beat(t, "Verdict dans la nuit de dimanche à lundi, quand le pétrole rouvre... TotalEnergies et Shell seront scrutés.",
     clip("14"),
     [{"type": "date", "text": "NUIT DE DIMANCHE À LUNDI : LE PÉTROLE ROUVRE", "at_word": 0},
      {"type": "stock", "key": "TTE", "name": "TotalEnergies", "sub": "À suivre dès la réouverture", "y": 1440, "at_word": w(t, "TotalEnergies")},
      {"type": "stock", "key": "SHEL", "name": "Shell", "sub": "À suivre dès la réouverture", "y": 1620, "at_word": w(t, "Shell")}])

t = "Et toi : simple coup de pression de Téhéran, ou vraie menace pour ton plein ?"
beat(t, "Et toi... simple coup de pression de Téhéran, ou vraie menace pour ton plein ?",
     clip("15"),
     [{"type": "bigtitle", "lines": ["COUP DE PRESSION", "OU VRAIE MENACE ?"], "at_word": w(t, "coup")}])

t = ("Ce que je viens de te montrer, mes abonnés l'ont lu avant tout le monde. Sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de 22 000 personnes. Le lien est en bio.")
say = ("Ce que je viens de te montrer, mes abonnés l'ont lu avant tout le monde... Sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, "
       "mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de vingt-deux mille personnes. Le lien est en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Ormuz : ce que je surveille à la réouverture", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "6 décembre 2026", "brand": "Invest Family Fr", "hook_type": "bignum",
        "hook_formula": "chiffre choc", "cta_angle": "Ce que je viens de te montrer, mes abonnés l'ont lu avant tout le monde",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://marine-oceans.com/actualites/cinq-petroliers-touches-en-tentant-de-traverser-le-detroit-dormuz-gardiens/",
                    "https://gsmglobalnews.com/article/d20261205-hormuzsat1.html",
                    "https://libnanews.com/ormuz-liran-dit-que-cinq-petroliers-ont-pris-feu-sans-confirmation-independante/",
                    "https://commoditynews.morgandowney.com/news/2026-12-05",
                    "https://www.aljazeera.com/news/2026/12/5/us-f-16-aircraft-downed-near-hormuz-what-happened-and-how",
                    "https://www.timesofisrael.com/liveblog-december-05-2026/",
                    "https://media.roole.fr/quotidien/au-volant/prix-des-carburants-voici-les-tarifs-en-france-ce-vendredi-4-decembre-2026"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "car.")
