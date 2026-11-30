import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep68_novembre_noir'
D = f'/home/claude/kit/episodes/{EP}'
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = {"b0": .56, "b1": .6, "b2": .62, "b6": .45, "b8": .45, "b16": .6}
SS = {}
def clip(n, ss=None, cx=None):
    return {"clip": f"{n}.mp4", "ss": SS.get(n, 1) if ss is None else ss, "cx": CX.get(n, 0.5) if cx is None else cx}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def beat(text, say, bg, overlays, **kw):
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return b
FOOL = "Motley Fool · 28 nov. 2026"
RB = "Reuters, via Boursorama · 30 nov. 2026"
BR = "Reuters, via Business Recorder · 30 nov. 2026"
BG = "BigGo Finance · 29 nov. 2026"
PH = "Phemex · 29 nov. 2026"
RT = "Rio Times · 30 nov. 2026"
ZB = "Zonebourse · 30 nov. 2026"

# 0 — accroche (question, formule « question directe »)
t = "Nvidia, le bitcoin et l'or. Qui les a fait chuter le même mois ?"
beat(t, "Nvidia, le bitcoin et l'or... Qui les a fait chuter le même mois ?",
     {"shots": [clip("b0"), {**clip("b0b"), "at_word": w(t, "Qui")}]},
     [{"type": "date", "text": "LUNDI 30 NOVEMBRE 2026 · DERNIER JOUR DU MOIS", "until_beat": 1},
      {"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "NVDA · novembre 2026", "pct": "−26 %", "up": False,
       "size": "big", "y": 560, "at_word": 0},
      {"type": "bigtitle", "lines": ["QUI LES A FAIT", "CHUTER ENSEMBLE ?"], "at_word": w(t, "Qui")}])

t = "Et ce n'est pas le pire : pour deux d'entre eux, c'est le pire mois depuis 2022."
beat(t, "Et ce n'est pas le pire... pour deux d'entre eux, c'est le pire mois depuis deux mille vingt-deux.",
     clip("b1"),
     [{"type": "bigtitle", "lines": ["LE PIRE MOIS", "DEPUIS 2022"], "at_word": w(t, "pire", 1)},
      {"type": "source", "text": f"Nvidia : pire mois depuis avril 2022 · {FOOL} · Bitcoin : depuis juin 2022 · {BG}"}])

t = "Nvidia d'abord : moins 26 % en novembre."
beat(t, "Nvidia d'abord... moins vingt-six pour cent en novembre.",
     scr("b2"),
     [{"type": "screen_counter", "kicker": "NVIDIA · CLÔTURE VEN. 27/11", "value_from": 204.64, "value_to": 150.49, "decimals": 2,
       "prefix": "", "suffix": " $", "color": "red", "pill": "−26 % EN NOVEMBRE",
       "desc": f"30 oct. : 204,64 $ · {FOOL} · {RB}"}])

t = "Depuis son sommet d'octobre, 2 200 milliards de dollars se sont envolés."
beat(t, "Depuis son sommet d'octobre, deux mille deux cents milliards de dollars se sont envolés.",
     scr("b3"),
     [{"type": "screen_logos", "kicker": "NVIDIA · VALEUR PERDUE DEPUIS OCTOBRE", "value_from": 0, "value_to": 2200, "decimals": 0,
       "prefix": "", "suffix": " Md$", "color": "red", "pill": "SCANDALE + DOUTES SUR L'I.A.",
       "keys": ["NVDA"], "desc": f"Patron entendu au Sénat américain jeudi · {RB}"}])

t = "Le bitcoin, lui, est passé de 77 424 dollars à moins de 60 000."
beat(t, "Le bitcoin, lui, est passé de plus de soixante-dix-sept mille dollars... à moins de soixante mille.",
     scr("b4"),
     [{"type": "screen_duo",
       "a": {"kicker": "BITCOIN · 1ER NOVEMBRE", "value_to": 77424, "decimals": 0, "prefix": "", "suffix": " $", "color": "gold",
             "desc": "Ouverture du mois"},
       "b_at_word": w(t, "moins"),
       "b": {"kicker": "BITCOIN · SAMEDI 28/11", "value_to": 59200, "decimals": 0, "prefix": "≈ ", "suffix": " $", "color": "red",
             "desc": f"≈ −23 % sur le mois · {BG} · {PH}"}}])

t = "L'indice de la peur des cryptos est tombé à 10 sur 100."
beat(t, "L'indice de la peur des cryptos est tombé à dix sur cent.",
     scr("b5"),
     [{"type": "screen_gauge", "kicker": "CRYPTO · PEUR ET AVIDITÉ", "pill": "10 / 100 · PEUR EXTRÊME",
       "desc": f"Entre 10 et 13 depuis huit jours · {BG}"},
      {"type": "stock", "key": "BTC", "name": "Bitcoin", "sub": "BTC · novembre 2026", "pct": "≈ −23 %", "up": False, "y": 1400, "at_word": 2}])

t = "Même l'or, la valeur refuge, recule pour le troisième mois d'affilée."
beat(t, "Même l'or, la valeur refuge, recule pour le troisième mois d'affilée.",
     clip("b6"),
     [{"type": "news", "at_word": 1, "left": "MÉTAUX · OR", "right": "30 NOV.", "tag": "−5,4 %",
       "headline": "L'or se dirige vers un troisième mois de baisse d'affilée, les yeux rivés sur l'emploi américain",
       "highlight": "troisième mois de baisse", "sub": f"Once à 3 674 $ lundi matin · {BR}"}])

t = "Alors, qui a pu faire tomber les trois en même temps ?"
beat(t, "Alors... qui a pu faire tomber les trois en même temps ?",
     clip("b7"),
     [{"type": "bigtitle", "lines": ["QUI A FAIT TOMBER", "LES TROIS ?"], "at_word": 1}])

t = "Ce genre de séisme, je le décortique sur mon Telegram. Lien en bio."
beat(t, "Ce genre de séisme, je le décortique sur mon Telegram. Lien en bio.",
     clip("b8"),
     [{"type": "phone", "mode": "mini", "img": "tg_38e4f34b.jpg", "bio_at_word": w(t, "bio")}],
     cta="short")

t = "Le suspect numéro un ne cote nulle part : c'est la Réserve fédérale américaine."
beat(t, "Le suspect numéro un ne cote nulle part... c'est la Réserve fédérale américaine.",
     clip("b9"),
     [{"type": "bigtitle", "lines": ["SUSPECT N°1 :", "LA FED"], "at_word": w(t, "Réserve")}])

t = "Les marchés donnent 95 % de chances à une hausse de ses taux le 9 décembre."
beat(t, "Les marchés donnent quatre-vingt-quinze pour cent de chances à une hausse de ses taux le neuf décembre.",
     scr("b10"),
     [{"type": "screen_counter", "kicker": "HAUSSE DES TAUX DE LA FED · 9 DÉC.", "value_from": 0, "value_to": 95.5, "decimals": 1,
       "prefix": "", "suffix": " %", "color": "gold", "pill": "TAUX ACTUEL : 3,75 – 4 %",
       "desc": f"Probabilité Polymarket · {RT} · « quasi certaine » selon la CME · {RB}"}])

t = "Résultat : le dollar frôle son plus haut depuis 20 mois."
beat(t, "Résultat... le dollar frôle son plus haut depuis vingt mois.",
     clip("b11"),
     [{"type": "news", "at_word": 2, "left": "CHANGES · DOLLAR", "right": "30 NOV.", "tag": "20 MOIS",
       "headline": "Le dollar près de son plus haut depuis 20 mois, l'once d'or plus chère pour les acheteurs étrangers",
       "highlight": "plus haut depuis 20 mois", "sub": f"{BR} · {RB}"}])

t = "Le taux américain à 10 ans approche les 5 %. Face à ça, la tech et le bitcoin attirent moins."
beat(t, "Le taux américain à dix ans approche les cinq pour cent... Face à ça, la tech et le bitcoin attirent moins.",
     scr("b12"),
     [{"type": "screen_counter", "kicker": "TAUX AMÉRICAIN À 10 ANS", "value_from": 4.5, "value_to": 4.95, "decimals": 2,
       "prefix": "", "suffix": " %", "color": "red", "pill": "LUNDI 30/11 AU MATIN",
       "desc": f"4,9475 % · {RB}"}])

t = "Le paradoxe : le Dow Jones, lui, finit la semaine au-dessus des 50 000 points."
beat(t, "Le paradoxe... le Dow Jones, lui, finit la semaine au-dessus des cinquante mille points.",
     scr("b14"),
     [{"type": "screen_counter", "kicker": "DOW JONES · CLÔTURE VEN. 27/11", "value_from": 49000, "value_to": 50774.94, "decimals": 0,
       "prefix": "", "suffix": "", "color": "green", "pill": "+1,18 % VENDREDI",
       "desc": f"{RB} · {FOOL}"}])

t = "Prochaines dates : l'emploi américain vendredi 4 décembre, puis la Fed le 9."
beat(t, "Prochaines dates... l'emploi américain vendredi quatre décembre, puis la Fed le neuf.",
     clip("b15"),
     [{"type": "date", "text": "VEN. 4/12 : EMPLOI US · MER. 9/12 : DÉCISION DE LA FED", "at_word": 0},
      {"type": "source", "text": f"Calendrier · {BR} · {RT}"}])

t = "Et toi : décembre, rebond ou nouvelle chute ? Dis-le en commentaire."
beat(t, "Et toi... décembre, rebond ou nouvelle chute ? Dis-le en commentaire.",
     clip("b16"),
     [{"type": "bigtitle", "lines": ["DÉCEMBRE :", "REBOND OU CHUTE ?"], "at_word": 2}])

t = ("Tu veux voir venir le prochain mois noir au lieu de le subir ? Mon Telegram est gratuit : l'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées, mes opportunités en temps réel. Plus de 22 000 personnes y sont déjà. Lien en bio.")
beat(t, ("Tu veux voir venir le prochain mois noir au lieu de le subir ? Mon Telegram est gratuit : l'actu géopolitique et financière décortiquée, "
         "mes analyses d'actions détaillées, mes opportunités en temps réel. Plus de vingt-deux mille personnes y sont déjà... Lien en bio."),
     {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Fed, dollar, Nvidia : le point de décembre est en ligne", "imgs": ["tg_4b2fa9a8.jpg", "tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "30 novembre 2026", "brand": "Invest Family Fr", "hook_type": "question",
        "hook_formula": "question directe", "cta_angle": "Voir venir le prochain mois noir au lieu de le subir",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad",
                  "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://www.boursorama.com/bourse/actualites/l-europe-vue-dans-le-vert-nvidia-toujours-au-centre-de-l-attention-actualise-4bedde2ebe0c56dcdc96482dbfd81e98",
                    "https://www.fool.com/investing/2026/11/28/nvidia-is-headed-for-its-worst-month-since-april-2022-history-says-what-the-stock-usually-did-next/",
                    "https://finance.biggo.com/news/eafb370c-01da-428d-8110-e88b76e0341d",
                    "https://phemex.com/news/article/bitcoin-down-227-in-november-poised-for-worst-month-since-june-2022-105105",
                    "https://www.brecorder.com/news/40451271/gold-poised-for-third-monthly-decline-as-focus-shifts-to-us-jobs-data",
                    "https://www.riotimesonline.com/global-economy-briefing-november-30-2026",
                    "https://www.zonebourse.com/actualite-bourse/cac-40-la-bourse-de-paris-progresse-soutenue-par-les-valeurs-technologiques-ce7851deda8eff25"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats", sum(len(b["say"].split()) for b in B), "mots")
