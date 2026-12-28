import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep92_cac_banques_taux'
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

II = "Idéal Investisseur · 8 déc. 2026"
RB = "Boursorama (Reuters) · 8 déc. 2026"
AB = "ABC Bourse · 8 déc. 2026"
UP = "Upside24 (Pretto) · 6 déc. 2026"
CN = "Creditnews (Reuters) · 2 nov. 2026"

t = "Le S&P 500 a perdu 1 % hier soir. Et pourtant, Paris grimpe."
beat(t, "Le S. and P. cinq cents a perdu un pour cent hier soir... Et pourtant, Paris grimpe.",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "pourtant"))]},
     [{"type": "date", "text": "MARDI 8 DÉCEMBRE 2026", "until_beat": 0},
      {"type": "bigtitle", "lines": ["WALL STREET RECULE,", "PARIS GRIMPE"], "at_word": 0},
      {"type": "stock", "key": "GLE", "name": "Société Générale", "sub": "Bourse de Paris · ce mardi matin", "pct": "+3,15 %", "up": True, "size": "big", "y": 1520, "at_word": w(t, "Paris")}])

t = "Ce mardi matin, le CAC 40 touche 8 404 points : son plus haut depuis trois mois."
beat(t, "Ce mardi matin, le CAC quarante touche son niveau le plus haut depuis trois mois.",
     scr("1"),
     [{"type": "screen_counter", "kicker": "CAC 40 · EN SÉANCE", "value_from": 8200, "value_to": 8404, "decimals": 0, "prefix": "", "suffix": "", "color": "green", "pill": "PLUS HAUT DEPUIS 3 MOIS", "desc": f"{II} · {RB}"}])

t = "Et ce n'est pas la tech qui tire Paris. Ce sont les banques."
beat(t, "Et ce n'est pas la tèque qui tire Paris... Ce sont les banques.",
     {"shots": [clip("2"), dict(clip("2b"), at_word=w(t, "banques"))]},
     [{"type": "bigtitle", "lines": ["CE SONT", "LES BANQUES"], "at_word": w(t, "Ce", 1)},
      {"type": "source", "text": f"{RB} · {II}"}])

t = "Société Générale prend plus de 3 %, à 72 euros : la plus forte hausse du CAC."
beat(t, "Société Générale prend plus de trois pour cent... la plus forte hausse du CAC.",
     clip("3"),
     [{"type": "stock", "key": "GLE", "name": "Société Générale", "sub": "72 € · plus forte hausse du CAC 40", "pct": "+3,15 %", "up": True, "y": 1480, "at_word": 0},
      {"type": "source", "text": II}])

t = "BNP Paribas gagne 2 %. Crédit Agricole, près de 2 % aussi."
beat(t, "B.N.P. Paribas gagne deux pour cent. Crédit Agricole, près de deux pour cent aussi.",
     scr("4"),
     [{"type": "tickers", "title": "LES BANQUES FRANÇAISES · CE MATIN", "rows": [
        {"name": "Société Générale · 72 €", "pct": "+3,15 %", "at_word": 0, "key": "GLE", "up": True},
        {"name": "BNP Paribas · 96,13 €", "pct": "+2,01 %", "at_word": 0, "key": "BNP", "up": True},
        {"name": "Crédit Agricole · 16,22 €", "pct": "+1,72 %", "at_word": w(t, "Crédit"), "key": "ACA", "up": True}]},
      {"type": "source", "text": II}])

t = "Et sur les 40 valeurs du CAC, 33 sont dans le vert."
beat(t, "Et sur les quarante valeurs du CAC, trente-trois sont dans le vert.",
     scr("5"),
     [{"type": "screen_logos", "kicker": "VALEURS DU CAC 40 EN HAUSSE", "value_from": 0, "value_to": 33, "decimals": 0, "prefix": "", "suffix": " / 40", "color": "green", "pill": "LES BANQUES EN TÊTE", "keys": ["GLE", "BNP", "ACA"], "desc": II}])

t = "Alors, pourquoi les banques font la fête pendant que la tech recule ?"
beat(t, "Alors... pourquoi les banques font la fête, pendant que la tèque recule ?",
     clip("6"),
     [{"type": "bigtitle", "lines": ["POURQUOI", "LES BANQUES ?"], "at_word": 1}])

t = "Cette séance, je la décrypte en direct sur mon Telegram. Lien en bio."
beat(t, t.replace("Telegram", "Télégrame"), clip("7"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "La réponse tient en un mot : les taux."
beat(t, "La réponse tient en un mot... les taux.",
     clip("8"),
     [{"type": "bigtitle", "lines": ["UN SEUL MOT :", "LES TAUX"], "at_word": w(t, "taux")}])

t = "Mercredi soir, la Fède devrait relever son taux d'un quart de point. Sa deuxième hausse de l'année."
beat(t, "Mercredi soir, la Fède devrait relever son taux d'un quart de point... Sa deuxième hausse de l'année.",
     {"shots": [clip("9"), dict(clip("9b"), at_word=w(t, "deuxième"))]},
     [{"type": "news", "at_word": 0, "left": "FED · RÉUNION", "right": "9 DÉC. 2026", "tag": "TAUX",
       "headline": "Les marchés attendent une hausse de 0,25 point du taux de la Fed",
       "highlight": "hausse de 0,25 point", "sub": f"{II} · {AB} · {RB}"}])

t = "Et le 17 décembre, la BCE pourrait suivre : son taux de dépôt passerait de 2,50 % à 2,75 %."
beat(t, "Et le dix-sept décembre, la B.C.E. pourrait suivre... son taux de dépôt monterait encore d'un quart de point.",
     scr("10"),
     [{"type": "screen_duo", "a": {"kicker": "BCE · AUJOURD'HUI", "value_to": 2.5, "decimals": 2, "prefix": "", "suffix": " %", "color": "gold", "desc": "Relevé en juin et en septembre 2026"},
       "b_at_word": w(t, "dépôt"), "b": {"kicker": "SI HAUSSE LE 17 DÉC.", "value_to": 2.75, "decimals": 2, "prefix": "", "suffix": " %", "color": "red", "desc": f"{CN} · {UP}"}}])

t = "Quand les taux montent, une banque prête plus cher. Sa marge grossit."
beat(t, "Avec des taux plus élevés, une banque fait payer ses crédits plus cher... Et sa marge grossit.",
     {"shots": [clip("11"), dict(clip("11b"), at_word=w(t, "marge"))]},
     [{"type": "bigtitle", "lines": ["TAUX EN HAUSSE =", "MARGES EN HAUSSE"], "at_word": w(t, "marge")}])

t = "Mais pour toi, c'est l'inverse."
beat(t, "Mais pour toi... c'est l'inverse.",
     clip("12"),
     [{"type": "bigtitle", "lines": ["ET POUR TOI ?", "C'EST L'INVERSE"], "at_word": 0}])

t = "Le crédit immobilier sur 20 ans approche déjà les 4 % : 3,80 % en moyenne en décembre."
beat(t, "Le crédit immobilier, sur vingt ans, approche déjà les quatre pour cent.",
     scr("13"),
     [{"type": "screen_counter", "kicker": "CRÉDIT IMMO · 20 ANS · DÉCEMBRE", "value_from": 3.0, "value_to": 3.80, "decimals": 2, "prefix": "", "suffix": " %", "color": "red", "pill": "TAUX MOYEN HORS ASSURANCE", "desc": UP}])

t = "Certaines banques ont déjà monté leurs taux, comme la Caisse d'Épargne Île-de-France."
beat(t, "Certaines banques ont déjà monté leurs taux... comme la Caisse d'Épargne Île-de-France.",
     clip("14"),
     [{"type": "news", "at_word": 0, "left": "PRETTO", "right": "1ER DÉC. 2026", "tag": "CRÉDIT",
       "headline": "Caisse d'Épargne Île-de-France : +0,20 point sur ses taux immobiliers",
       "highlight": "+0,20 point", "sub": UP}])

t = "Sur 250 000 euros sur 20 ans, passer de 3,80 % à 4 %, c'est 26 euros de plus chaque mois."
beat(t, "Sur deux cent cinquante mille euros sur vingt ans, passer à quatre pour cent, c'est vingt-six euros de plus, chaque mois.",
     scr("15"),
     [{"type": "screen_counter", "kicker": "250 000 € SUR 20 ANS", "value_from": 0, "value_to": 26, "decimals": 0, "prefix": "+", "suffix": " €", "color": "red", "pill": "PAR MOIS · +6 292 € D'INTÉRÊTS AU TOTAL", "desc": f"Calcul hors assurance · {UP}"}])

t = "Prochain rendez-vous : mercredi soir, la Fed. Puis la BCE, le 17."
beat(t, "Prochain rendez-vous : mercredi soir, la Fède... Puis la B.C.E., le dix-sept décembre.",
     {"shots": [clip("16"), dict(scr("16b"), at_word=w(t, "Puis"))]},
     [{"type": "tickers", "title": "À SURVEILLER", "rows": [
        {"name": "Mercredi 9 déc. · décision de la Fed", "pct": "J+1", "at_word": w(t, "mercredi"), "key": "BNP", "up": True},
        {"name": "Jeudi 17 déc. · décision de la BCE", "pct": "J+9", "at_word": w(t, "Puis"), "key": "ACA", "up": True}]},
      {"type": "source", "text": f"{AB} · {CN}"}])

t = "Alors, bonne nouvelle pour ta banque… ou mauvaise pour ton crédit ?"
beat(t, "Alors... bonne nouvelle pour ta banque... ou mauvaise pour ton crédit ?",
     clip("17"),
     [{"type": "bigtitle", "lines": ["BONNE POUR TA BANQUE,", "MAUVAISE POUR TON CRÉDIT ?"], "at_word": 1}])

t = ("Les taux vont bouger deux fois en dix jours. Sur mon Telegram, je te dis ce que ça change avant ta banque : "
     "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. "
     "Plus de 22 000 personnes, gratuitement. Entre dans le canal, lien en bio.")
say = ("Les taux vont bouger deux fois en dix jours. Sur mon Télégrame, je te dis ce que ça change, avant ta banque... "
       "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. "
       "Plus de vingt-deux mille personnes, gratuitement. Entre dans le canal, lien en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Fed demain, BCE le 17 : ce qui change pour ton crédit", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "8 décembre 2026", "brand": "Invest Family Fr", "hook_type": "chip", "hook_formula": "contre-intuitif",
        "cta_angle": "Les taux bougent deux fois en dix jours : je te dis ce que ça change avant ta banque", "cta_type": "notif_scroll",
        "voice": {"engine": "supertonic", "voice": "sid 6", "speed": 1.16, "note": "Hedra : 1 crédit restant"},
        "sources": ["https://www.ideal-investisseur.fr/bourse-cryptos/les-banques-en-force-a-l-ouverture-le-cac-40-frole-un-nouveau-record-a-8-404-points-34187.html",
                    "https://www.boursorama.com/bourse/actualites/l-europe-ouvre-dans-le-vert-les-banques-centrales-au-premier-plan-8b3bbee5d2fbf7fba09da77aec9a4edc",
                    "https://www.abcbourse.com/marches/cac-40-la-bourse-de-paris-monte-la-fed-en-ligne-de-mire_707286",
                    "https://www.upside24.com/articles/credit-immobilier-banques-relevent-taux-avant-bce",
                    "https://www.creditnews.fr/bce-une-hausse-des-taux-en-decembre-se-profile/"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats", sum(len(b['say'].split()) for b in B), "mots")
