import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep97_fed_defie_trump'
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
def shots(n, text, word):
    return {"shots": [clip(n), dict(clip(n + "b"), at_word=w(text, word))]}
B = []
def beat(text, say, bg, overlays, **kw):
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return b

ABC = "ABC Bourse · 9 déc. 2026"
FOR = "Fortune · 9 déc. 2026"
RTR = "Reuters (Boursorama) · 9 déc. 2026"
JC = "JeChange · 7 déc. 2026"

t = "Trump exigeait une baisse « géante » des taux. La Fed vient de les monter."
beat(t, "Trump exigeait une baisse géante des taux... La Fed vient de les monter.",
     shots("0", t, "Fed"),
     [{"type": "date", "text": "JEUDI 10 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
      {"type": "bigtitle", "lines": ["POURQUOI LA FED", "DÉFIE TRUMP ?"], "at_word": 0}])

t = "Hier soir, la Fed a relevé ses taux d'un quart de point : de 4 à 4,25 %."
beat(t, "Hier soir, la Fed a relevé ses taux d'un quart de point... jusqu'à quatre et quart pour cent.",
     scr("1"),
     [{"type": "screen_counter", "kicker": "TAUX DIRECTEUR DE LA FED", "value_from": 4, "value_to": 4.25, "decimals": 2,
       "prefix": "4 à ", "suffix": " %", "color": "red", "pill": "+0,25 POINT · 2E HAUSSE DE L'ANNÉE",
       "desc": f"{ABC} · {FOR} · {RTR}"}])

t = "Et ce n'est pas le pire : la décision a été prise à l'unanimité. 12 voix sur 12."
beat(t, "Et ce n'est pas le pire... la décision a été prise à l'unanimité. Douze voix sur douze.",
     scr("2"),
     [{"type": "screen_counter", "kicker": "VOTE DU COMITÉ DE LA FED", "value_from": 0, "value_to": 12, "decimals": 0,
       "prefix": "", "suffix": " / 12", "color": "gold", "pill": "UNANIMITÉ", "desc": f"{FOR} · {ABC}"}])

t = "Quelques jours avant, un proche de Trump avait écrit aux gouverneurs pour réclamer une baisse « géante »."
beat(t, "Quelques jours avant, un proche de Trump avait écrit aux gouverneurs... pour réclamer une baisse géante.",
     {"clip": "b3.mp4", "ss": SS.get("3", 1), "cx": CX.get("3", 0.5)},
     [{"type": "news", "at_word": 0, "left": "MAISON-BLANCHE", "right": "WEEK-END DU 5-6 DÉC.", "tag": "PRESSION",
       "headline": "Un courriel aux gouverneurs de la Fed réclame une baisse « géante » des taux",
       "highlight": "baisse « géante »", "sub": f"{FOR} · {ABC}"}])

t = "La Fed n'a pas cédé. Pire : elle prévoit encore deux hausses en 2027."
beat(t, "La Fed n'a pas cédé... Pire : elle prévoit encore deux hausses en deux mille vingt-sept.",
     scr("4"),
     [{"type": "screen_duo",
       "a": {"kicker": "TAUX FIN 2027 · PRÉVU EN SEPT.", "value_to": 4.1, "decimals": 1, "prefix": "", "suffix": " %",
             "color": "gold", "desc": "projection médiane de la Fed"},
       "b_at_word": w(t, "deux"),
       "b": {"kicker": "TAUX FIN 2027 · PRÉVU HIER", "value_to": 4.6, "decimals": 1, "prefix": "", "suffix": " %",
             "color": "red", "desc": f"2 hausses de 0,25 point · {ABC} · {FOR}"}}])

t = "La raison : l'inflation américaine est à 3,8 %. Presque le double de l'objectif."
beat(t, "La raison : l'inflation américaine est à près de quatre pour cent... Presque le double de l'objectif.",
     scr("5"),
     [{"type": "screen_duo",
       "a": {"kicker": "INFLATION US · OCTOBRE", "value_to": 3.8, "decimals": 1, "prefix": "", "suffix": " %",
             "color": "red", "desc": "indice préféré de la Fed"},
       "b_at_word": w(t, "double"),
       "b": {"kicker": "OBJECTIF DE LA FED", "value_to": 2, "decimals": 0, "prefix": "", "suffix": " %",
             "color": "gold", "desc": f"{FOR} · {ABC}"}}])

t = "Alors… qui va payer ces taux plus hauts ?"
beat(t, "Alors... qui va payer ces taux plus hauts ?",
     {"clip": "b6.mp4", "ss": SS.get("6", 1), "cx": CX.get("6", 0.5)},
     [{"type": "bigtitle", "lines": ["QUI VA PAYER", "CES TAUX ?"], "at_word": 1}])

t = "Ce bras de fer Trump-Fed, je le suis en direct sur mon Telegram. Lien en bio."
beat(t, "Ce bras de fer entre Trump et la Fed, je le suis en direct sur mon Télégrame. Lien en bio.",
     {"clip": "b7.mp4", "ss": SS.get("7", 1), "cx": CX.get("7", 0.5)},
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Wall Street a d'abord perdu 1 % en séance… avant de finir à plat."
beat(t, "Wall Street a d'abord perdu un pour cent en séance... avant de finir à plat.",
     scr("8"),
     [{"type": "tickers", "title": "CLÔTURE DE WALL STREET · 9 DÉC.",
       "rows": [{"name": "Dow Jones", "pct": "0,00 %", "at_word": w(t, "finir"), "up": True},
                {"name": "S&P 500", "pct": "+0,01 %", "at_word": w(t, "finir"), "up": True},
                {"name": "Nasdaq", "pct": "+0,16 %", "at_word": w(t, "plat"), "up": True}]},
      {"type": "source", "text": f"{RTR} (2 dépêches)"}])

t = "Une action s'envole : Coinbase, +8,8 %, portée par le bitcoin."
beat(t, "Une action s'envole : Coinbase, presque neuf pour cent, portée par le bitcoin.",
     shots("9", t, "bitcoin"),
     [{"type": "stock", "key": "COIN", "name": "Coinbase", "sub": "107,39 $ · clôture du 9/12", "pct": "+8,8 %",
       "up": True, "size": "big", "y": 1480, "at_word": w(t, "Coinbase")},
      {"type": "source", "text": f"{RTR}"}])

t = "Et le taux américain à dix ans reste vers 5 %. Ce taux-là pèse sur tous les crédits."
beat(t, "Et le taux américain à dix ans reste vers cinq pour cent... Ce taux-là pèse sur tous les crédits.",
     scr("10"),
     [{"type": "screen_counter", "kicker": "TAUX AMÉRICAIN À 10 ANS", "value_from": 4, "value_to": 5.1, "decimals": 1,
       "prefix": "", "suffix": " %", "color": "red", "pill": "PÈSE SUR TOUS LES CRÉDITS",
       "desc": f"{RTR} · {FOR}"}])

t = "Maintenant, c'est au tour de l'Europe : jeudi 17 décembre, la BCE décide."
beat(t, "Maintenant, c'est au tour de l'Europe... jeudi dix-sept décembre, la B.C.E. décide.",
     shots("11", t, "jeudi"),
     [{"type": "bigtitle", "lines": ["17 DÉCEMBRE", "LA BCE DÉCIDE"], "at_word": w(t, "jeudi")},
      {"type": "source", "text": f"14 h 15 · {JC}"}])

t = "Les 71 économistes sondés par Reuters attendent une hausse : de 2,50 % à 2,75 %."
beat(t, "Les soixante et onze économistes sondés par Reuters attendent tous une hausse... d'un quart de point.",
     scr("12"),
     [{"type": "screen_duo",
       "a": {"kicker": "TAUX DE DÉPÔT BCE · AUJOURD'HUI", "value_to": 2.5, "decimals": 2, "prefix": "", "suffix": " %",
             "color": "gold", "desc": "depuis la dernière hausse"},
       "b_at_word": w(t, "hausse"),
       "b": {"kicker": "ATTENDU LE 17 DÉCEMBRE", "value_to": 2.75, "decimals": 2, "prefix": "", "suffix": " %",
             "color": "red", "desc": f"sondage Reuters · {JC}"}}])

t = "Pour toi, ça se voit déjà : le crédit immobilier est passé à 3,66 % en moyenne."
beat(t, "Pour toi, ça se voit déjà... le crédit immobilier dépasse trois et demi pour cent en moyenne.",
     scr("13"),
     [{"type": "screen_counter", "kicker": "CRÉDIT IMMO · TAUX MOYEN", "value_from": 3.48, "value_to": 3.66,
       "decimals": 2, "prefix": "", "suffix": " %", "color": "red", "pill": "OCTOBRE 3,48 % → NOVEMBRE 3,66 %",
       "desc": f"Observatoire Crédit Logement/CSA · {JC}"}])

t = "Un quart de point de plus, sur 250 000 € et 25 ans, c'est 34 € par mois en plus."
beat(t, "Un quart de point de plus, sur deux cent cinquante mille euros et vingt-cinq ans... c'est trente-quatre euros par mois en plus.",
     scr("14"),
     [{"type": "screen_counter", "kicker": "EN PLUS CHAQUE MOIS", "value_from": 0, "value_to": 34, "decimals": 0,
       "prefix": "+", "suffix": " €", "color": "red", "pill": "+10 262 € D'INTÉRÊTS AU TOTAL",
       "desc": f"prêt de 250 000 € sur 25 ans · simulation · {JC}"}])

t = "Alors, la Fed a raison de tenir bon… ou elle va casser la croissance ?"
beat(t, "Alors... la Fed a raison de tenir bon... ou elle va casser la croissance ?",
     {"clip": "b15.mp4", "ss": SS.get("15", 1), "cx": CX.get("15", 0.5)},
     [{"type": "bigtitle", "lines": ["ELLE TIENT BON…", "OU ELLE CASSE TOUT ?"], "at_word": 2}])

t = ("Si tu veux comprendre avant les autres au lieu de subir, rejoins mon canal Telegram gratuit : l'actu géopolitique "
     "et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de 22 000 "
     "personnes y sont déjà. Le lien est en bio.")
say = ("Si tu veux comprendre avant les autres au lieu de subir... rejoins mon canal Télégrame gratuit : l'actu géopolitique "
       "et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de vingt-deux mille "
       "personnes y sont déjà. Le lien est en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Fed : +0,25 point malgré Trump. Ce que ça change pour ton crédit",
       "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760,
       "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "REJOINS LA FAMILLE"}],
     cta="long", endcard={"duration": 1.8, "button": "REJOINS LA FAMILLE", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "10 décembre 2026", "brand": "Invest Family Fr",
        "hook_type": "question", "hook_formula": "contre-intuitif",
        "cta_angle": "Si tu veux comprendre avant les autres au lieu de subir", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": [
            "https://www.abcbourse.com/marches/la-fed-releve-ses-taux-de-25-points-de-base-et-prevoit-deux-nouvelles-hausses-en_707396",
            "https://fortune.com/2026/12/09/fed-unanimously-hikes-rates-signals-two-more-next-year-defying-trump/",
            "https://www.boursorama.com/bourse/actualites/wall-street-finit-stable-apres-la-hausse-attendue-des-taux-de-la-fed-29058f037b747601db6b65c34305e5f1",
            "https://www.boursorama.com/bourse/actualites/la-fed-met-les-gaz-08efb9ebc01ebba586ec22e0dab74b32",
            "https://www.jechange.fr/credit/news/fed-9-bce-17-banque-du-japon-18-decembre-3-hausses-taux-credit-bourse"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats", sum(len(b["say"].split()) for b in B), "mots")
