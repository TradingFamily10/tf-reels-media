import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep91_tesla_krach'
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


BO = "Boursorama (AFP) · 7 déc. 2026"
BR = "Boursorama (Reuters) · 7 déc. 2026"
MF = "Motley Fool · 7 déc. 2026"
NB = "NBC Palm Springs · 7 déc. 2026"
BL = "Bloomberg (swissinfo) · 8 déc. 2026"
BA = "Boursorama (Reuters) · 8 déc. 2026"
SEC = "SEC · 8-K Tesla · 7 déc. 2026"

t = "Pas de mauvais chiffres. Et pourtant, Tesla perd plus de 10 % en une séance."
beat(t, "Pas de mauvais chiffres... Et pourtant, Tèssla, perd plus de dix pour cent, en une seule séance.",
     scr("0"),
     [{"type": "date", "text": "LUNDI 7 DÉCEMBRE 2026 · CLÔTURE DE WALL STREET", "until_beat": 0},
      {"type": "screen_logos", "kicker": "TESLA · VALEUR EFFACÉE", "value_from": 0, "value_to": 150, "decimals": 0,
       "prefix": "−", "suffix": " MD$", "color": "red", "pill": "−10,4 % EN UNE SÉANCE", "keys": ["TSLA", "SPCX", "NVDA", "NDAQ"],
       "desc": f"{BO} · {MF}"}])

t = "Plus de 150 milliards de dollars de valeur, effacés lundi. Et ce n'est pas le pire."
beat(t, "Plus de cent cinquante milliards de dollars de valeur... effacés lundi. Et ce n'est pas le pire.",
     clip("1"),
     [{"type": "stock", "key": "TSLA", "name": "Tesla", "sub": "Clôture lun. 7/12 · 368,08 $", "pct": "−10,4 %", "up": False, "size": "big", "y": 1480, "at_word": w(t, "150")},
      {"type": "source", "text": f"{BO} · {MF}"}])

t = "L'action finit à 368 dollars, son plus bas depuis le 20 novembre."
beat(t, "L'action finit à trois cent soixante-huit dollars... son plus bas depuis le vingt novembre.",
     scr("2"),
     [{"type": "screen_counter", "kicker": "TESLA · CLÔTURE DU 7 DÉC.", "value_from": 410, "value_to": 368, "decimals": 0,
       "prefix": "", "suffix": " $", "color": "red", "pill": "PLUS BAS DEPUIS LE 20 NOVEMBRE", "desc": f"{MF} · {BR}", "logo": "TSLA"}])

t = "En deux semaines, elle avait bondi de 23 %. Plus de la moitié s'est envolée en une journée."
beat(t, "En deux semaines, elle avait bondi de vingt-trois pour cent... Plus de la moitié s'est envolée, en une journée.",
     scr("3"),
     [{"type": "screen_duo",
       "a": {"kicker": "DU 20 NOV. AU 3 DÉC.", "value_to": 23, "decimals": 0, "prefix": "+", "suffix": " %", "color": "green", "desc": "Tesla, hausse en deux semaines"},
       "b_at_word": w(t, "moitié"),
       "b": {"kicker": "LUNDI 7 DÉC.", "value_to": 10.4, "decimals": 1, "prefix": "−", "suffix": " %", "color": "red", "desc": MF}}])

t = "Le coupable tient en une ligne, déposée lundi au gendarme de la Bourse américaine."
beat(t, "Le coupable tient en une ligne... déposée lundi au gendarme de la Bourse américaine.",
     clip("4"),
     [{"type": "news", "at_word": w(t, "ligne"), "left": "8-K · SEC", "right": "7 DÉC. 2026", "tag": "TESLA",
       "headline": "Tesla et SpaceX mettent fin à leurs discussions de fusion",
       "highlight": "mettent fin", "sub": f"{SEC} · {BR}"}])

t = "La fusion avec SpaceX est abandonnée, faute d'accord sur le prix."
beat(t, "La fusion avec SpaceX est abandonnée... faute d'accord sur le prix.",
     clip("5"),
     [{"type": "bigtitle", "lines": ["FUSION", "ABANDONNÉE"], "at_word": w(t, "abandonnée")},
      {"type": "stock", "key": "SPCX", "name": "SpaceX", "sub": "Désaccord sur la valorisation", "y": 1480, "at_word": w(t, "SpaceX")},
      {"type": "source", "text": f"{BR} · {MF}"}])

t = "Alors, pourquoi un simple projet annulé fait-il aussi mal ?"
beat(t, "Alors... pourquoi un simple projet annulé fait-il aussi mal ?",
     clip("6"),
     [{"type": "bigtitle", "lines": ["POURQUOI", "AUSSI MAL ?"], "at_word": w(t, "pourquoi")}])

t = "Ce genre de secousse, je la décortique en direct sur mon Telegram. Lien en bio."
beat(t, "Ce genre de secousse, je la décortique en direct sur mon Telegram. Lien en bio.",
     clip("7"),
     [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Parce qu'une partie de la hausse misait sur ce mariage. Sans lui, l'action vaut plus de 200 fois ses bénéfices."
beat(t, "Parce qu'une partie de la hausse misait sur ce mariage. Sans lui... l'action vaut plus de deux cents fois ses bénéfices.",
     scr("8"),
     [{"type": "screen_counter", "kicker": "TESLA · COURS / BÉNÉFICES", "value_from": 0, "value_to": 200, "decimals": 0,
       "prefix": "> ", "suffix": "x", "color": "gold", "pill": "BÉNÉFICE AJUSTÉ SUR 4 TRIMESTRES", "desc": MF, "logo": "TSLA",
       "at_word": w(t, "Sans")}])

t = "Résultat : deux analystes baissent déjà leur objectif, à 375 et 380 dollars."
beat(t, "Résultat... deux analystes baissent déjà leur objectif, à trois cent soixante-quinze, et trois cent quatre-vingts dollars.",
     scr("9"),
     [{"type": "screen_duo",
       "a": {"kicker": "BAIRD · OBJECTIF", "value_to": 375, "decimals": 0, "prefix": "", "suffix": " $", "color": "red", "desc": "Avant : 475 $"},
       "b_at_word": w(t, "380"),
       "b": {"kicker": "JPMORGAN · OBJECTIF", "value_to": 380, "decimals": 0, "prefix": "", "suffix": " $", "color": "red", "desc": f"Avant : 430 $ · {MF}"}}])

t = "Soit à peine 3 % au-dessus du cours de lundi."
beat(t, "Soit à peine trois pour cent au-dessus du cours de lundi.",
     clip("10"),
     [{"type": "bigtitle", "lines": ["À PEINE 3 %", "DE MARGE"], "at_word": w(t, "peine")},
      {"type": "source", "text": MF}])

t = "Et Tesla n'a pas chuté seule : Nvidia perd encore près de 6 %, le Nasdaq recule de 1,5 %."
beat(t, "Et Tèssla n'a pas chuté seule... Nvidia perd encore près de six pour cent, et le Nasdaq, près d'un pour cent et demi.",
     scr("11"),
     [{"type": "tickers", "title": "WALL STREET · LUNDI 7 DÉCEMBRE", "rows": [
         {"name": "Tesla", "pct": "−10,4 %", "at_word": w(t, "Tesla"), "key": "TSLA", "up": False},
         {"name": "Nvidia", "pct": "−5,7 %", "at_word": w(t, "Nvidia"), "key": "NVDA", "up": False},
         {"name": "Nasdaq", "pct": "−1,49 %", "at_word": w(t, "Nasdaq"), "key": "NDAQ", "up": False}]},
      {"type": "source", "text": f"{BR} · {NB}"}])

t = "Nvidia reconnaît des failles dans ses contrôles internes, et repousse son rapport trimestriel."
beat(t, "Nvidia reconnaît des failles dans ses contrôles internes... et repousse son rapport trimestriel.",
     clip("12"),
     [{"type": "news", "at_word": w(t, "failles"), "left": "NVIDIA", "right": "7 DÉC. 2026", "tag": "ALERTE",
       "headline": "Nvidia repousse son rapport trimestriel et admet des faiblesses dans ses contrôles internes",
       "highlight": "faiblesses", "sub": f"{BR} · {BO}"},
      {"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "Clôture lun. 7/12 · 130,87 $", "pct": "−5,7 %", "up": False, "y": 1480, "at_word": w(t, "repousse")}])

t = "Et pour toi ? Si tu as un ETF monde ou Nasdaq, Tesla et Nvidia sont dedans."
beat(t, "Et pour toi ? Si tu as un E.T.F. sur le monde, ou sur le Nasdaq... Tèssla et Nvidia sont dedans.",
     {"shots": [clip("13"), dict(clip("13b"), at_word=w(t, "Tesla"))]},
     [{"type": "bigtitle", "lines": ["TON ETF", "EST DEDANS"], "at_word": w(t, "ETF")}])

t = "Mercredi soir, la Fède devrait relever ses taux. Jeudi, le patron de Nvidia retourne devant les élus américains."
beat(t, "Mercredi soir, la Fède devrait relever ses taux. Jeudi, le patron de Nvidia retourne devant les élus américains.",
     {"shots": [scr("14"), dict(scr("14b"), at_word=w(t, "Jeudi"))]},
     [{"type": "tickers", "title": "À SURVEILLER CETTE SEMAINE", "rows": [
         {"name": "Mer. 9 déc. · décision de la Fed", "pct": "J+1", "at_word": w(t, "Mercredi"), "key": "NDAQ", "up": False},
         {"name": "Jeu. 10 déc. · Nvidia devant le Congrès", "pct": "J+2", "at_word": w(t, "Jeudi"), "key": "NVDA", "up": False}]},
      {"type": "source", "text": f"{BR} · {BL} · {BA}"}])

t = "Simple coup de froid sur la tech, ou début d'une vraie correction ?"
beat(t, "Simple coup de froid sur la tech... ou début d'une vraie correction ?",
     clip("15"),
     [{"type": "bigtitle", "lines": ["COUP DE FROID", "OU CORRECTION ?"], "at_word": w(t, "coup")}])

t = ("Les marchés ne préviennent jamais. Mon Telegram, si : l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées "
     "et mes opportunités en temps réel. Plus de 22 000 personnes y sont déjà, gratuitement. Entre dans le canal, lien en bio.")
say = ("Les marchés ne préviennent jamais. Mon Telegram, si... l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées "
       "et mes opportunités en temps réel. Plus de vingt-deux mille personnes y sont déjà, gratuitement. Entre dans le canal, lien en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Tesla −10 % : ce que le marché sanctionne vraiment", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

DROP = set(int(x) for x in os.environ.get("DROP", "").split(",") if x)
B = [b for i, b in enumerate(B) if i not in DROP]
spec = {"id": EP, "date_label": "8 décembre 2026", "brand": "Invest Family Fr", "hook_type": "logowall",
        "hook_formula": "contre-intuitif", "cta_angle": "Les marchés ne préviennent jamais. Mon Telegram, si.",
        "cta_type": "notif_scroll",
        "voice": {"engine": "supertonic3", "sid": 6, "speed": 1.16, "note": "Hedra : 1 crédit restant, voix de secours"},
        "sources": ["https://www.boursorama.com/bourse/actualites/wall-street-termine-dans-le-rouge-la-pression-sur-la-tech-ne-faiblit-pas-cd4905ee01c81cde2a399275b7e0019b",
                    "https://www.boursorama.com/bourse/actualites/wall-street-cloture-en-baisse-nvidia-pese-une-nouvelle-fois-sur-la-tech-2a29f86fc23c45155b94126a0f64ea19",
                    "https://www.fool.com/investing/2026/12/07/tesla-lost-usd170-billion-in-value-as-spacex-deal-collapsed-and-analysts-cut-price-targets-by-up-to-21-should-you-sell/",
                    "https://www.nbcpalmsprings.com/business-finance-and-tech/2026/12/07/wall-street-closes-lower-as-dow-sp-500-and-nasdaq-decline",
                    "https://www.swissinfo.ch/eng/asian-stocks-drop-on-ai-trade-woes,-bitcoin-slides:-markets-wrap/92503536",
                    "https://www.boursorama.com/bourse/actualites/les-marches-boursiers-asiatiques-poursuivent-leur-baisse-sous-l-effet-des-inquietudes-liees-a-l-ia-le-petrole-et-le-dollar-australien-reculent-177229b87d6da31a08cad294932e78fb"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "car.")
