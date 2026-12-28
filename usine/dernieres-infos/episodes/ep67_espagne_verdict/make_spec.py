import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep67_espagne_verdict'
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
NP = "NationPress · 30 nov. 2026"
NL = "Nile Post · 30 nov. 2026"
TL = "The Local · 29 nov. 2026"
PF = "Perfil · 29 nov. 2026"
IG = "IG · 26 nov. 2026"
OB = "Option Beast · 27 nov. 2026"
RTR = "Reuters, via KFGO · 30 nov. 2026"

# 0 — accroche (logowall, formule « contre-intuitif »)
t = "La droite a gagné en Espagne. Et pourtant, ce matin, la Bourse de Madrid a de quoi trembler."
beat(t, "La droite a gagné en Espagne... Et pourtant, ce matin, la Bourse de Madrid a de quoi trembler.",
     scr("0"),
     [{"type": "date", "text": "Lundi 30 novembre 2026 · Madrid", "until_beat": 1},
      {"type": "screen_logos", "kicker": "PP + VOX · SIÈGES", "value_from": 0, "value_to": 184, "decimals": 0,
       "prefix": "", "suffix": "", "color": "gold", "pill": "SUR 350 · MAJORITÉ À 176",
       "keys": ["SAN", "BBVA", "CABK", "SAB"], "desc": f"Résultats à plus de 99 % dépouillés · {NP} · {NL}"}])

t = "Et ce n'est pas le pire : sur les 10 dernières législatives, l'Ibex 35 n'a monté qu'une seule fois le lendemain."
beat(t, "Et ce n'est pas le pire... sur les dix dernières législatives, l'Ibex trente-cinq n'a monté qu'une seule fois le lendemain.",
     clip("1"),
     [{"type": "bigtitle", "lines": ["1 SEULE HAUSSE", "EN 10 ÉLECTIONS"], "at_word": w(t, "10")},
      {"type": "source", "text": f"Ibex 35 au lendemain du vote, depuis 1996 · {PF}"}])

t = "Hier soir, le Parti populaire d'Alberto Núñez Feijóo est arrivé en tête : 132 sièges."
beat(t, "Hier soir, le Parti populaire d'Alberto Nunez Feijoo est arrivé en tête... cent trente-deux sièges.",
     scr("2"),
     [{"type": "screen_counter", "kicker": "PARTI POPULAIRE (PP) · SIÈGES", "value_from": 100, "value_to": 132, "decimals": 0,
       "prefix": "", "suffix": "", "color": "gold", "pill": "32,5 % DES VOIX",
       "desc": f"Socialistes (PSOE) : 116 sièges · {NP} · {NL}"}])

t = "L'extrême droite de Vox bondit de 33 à 52 sièges."
beat(t, "L'extrême droite de Vox bondit de trente-trois à cinquante-deux sièges.",
     scr("3"),
     [{"type": "screen_duo",
       "a": {"kicker": "VOX · JUILLET 2023", "value_to": 33, "decimals": 0, "prefix": "", "suffix": " sièges", "color": "red",
             "desc": "Législatives du 23 juillet 2023"},
       "b_at_word": w(t, "52"),
       "b": {"kicker": "VOX · 29 NOVEMBRE 2026", "value_to": 52, "decimals": 0, "prefix": "", "suffix": " sièges", "color": "green",
             "desc": f"16,1 % des voix · {NL} · {NP}"}}])

t = "Pedro Sánchez a reconnu sa défaite : « une triste soirée pour notre pays »."
beat(t, "Pedro Sanchez a reconnu sa défaite... une triste soirée pour notre pays.",
     clip("4"),
     [{"type": "news", "at_word": w(t, "reconnu"), "left": "ESPAGNE · LÉGISLATIVES", "right": "29 NOV. · 23 H", "tag": "DÉFAITE",
       "headline": "Sánchez appelle Feijóo pour le féliciter : « Ce soir est une triste soirée pour notre pays »",
       "highlight": "triste soirée", "sub": f"{TL} · {NP}"}])

t = "Alors, pourquoi la Bourse craindrait-elle une victoire qu'elle attendait ?"
beat(t, "Alors... pourquoi la Bourse craindrait-elle une victoire qu'elle attendait ?",
     clip("5"),
     [{"type": "bigtitle", "lines": ["UNE VICTOIRE", "DÉJÀ DANS LES PRIX ?"], "at_word": 1}])

t = "L'ouverture de Madrid, je la suis en direct sur mon Telegram. Lien en bio."
beat(t, "L'ouverture de Madrid, je la suis en direct sur mon Telegram. Lien en bio.",
     clip("6"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Parce qu'elle a déjà pris de l'avance : vendredi, l'Ibex a fini à 19 386 points, plus 12 % depuis janvier."
beat(t, "Parce qu'elle a déjà pris de l'avance... vendredi, l'Ibex a fini à plus de dix-neuf mille points, plus douze pour cent depuis janvier.",
     scr("7"),
     [{"type": "screen_counter", "kicker": "IBEX 35 · CLÔTURE VEN. 27/11", "value_from": 18000, "value_to": 19386.6, "decimals": 1,
       "prefix": "", "suffix": "", "color": "green", "pill": "+12,01 % EN 2026",
       "desc": f"+2,72 % sur la semaine · {PF}"}])

t = "En première ligne : Santander, BBVA, CaixaBank et Sabadell. Feijóo a promis de revoir leur taxe exceptionnelle."
beat(t, "En première ligne... Santander, B.B.V.A., CaixaBank et Sabadell. Feijoo a promis de revoir leur taxe exceptionnelle.",
     clip("8"),
     [{"type": "tickers", "title": "LES BANQUES ESPAGNOLES",
       "rows": [{"key": "SAN", "name": "Banco Santander", "pct": "", "up": True, "at_word": w(t, "Santander")},
                {"key": "BBVA", "name": "BBVA", "pct": "", "up": True, "at_word": w(t, "BBVA")},
                {"key": "CABK", "name": "CaixaBank", "pct": "", "up": True, "at_word": w(t, "CaixaBank")},
                {"key": "SAB", "name": "Banco Sabadell", "pct": "", "up": True, "at_word": w(t, "Sabadell")}]},
      {"type": "source", "text": f"Promesse de revoir les taxes bancaires · {IG}"}])

t = "Cette taxe frappe à 7 % les plus grosses banques. 1,35 milliard d'euros encaissés en neuf mois."
beat(t, "Cette taxe frappe à sept pour cent les plus grosses banques... Plus d'un milliard d'euros encaissés en neuf mois.",
     scr("9"),
     [{"type": "screen_duo",
       "a": {"kicker": "TAXE SUR LES BANQUES", "value_to": 7, "decimals": 0, "prefix": "", "suffix": " %", "color": "red",
             "desc": "Banques au-delà de 5 Md€ d'encours"},
       "b_at_word": w(t, "1,35"),
       "b": {"kicker": "ENCAISSÉ JANV.-SEPT. 2026", "value_to": 1.35, "decimals": 2, "prefix": "", "suffix": " Md€", "color": "gold",
             "desc": f"Agence fiscale espagnole, via {OB}"}}])

t = "Mais le vrai test, c'est Vox : sans eux, Feijóo ne gouverne pas."
beat(t, "Mais le vrai test, c'est Vox... sans eux, Feijoo ne gouverne pas.",
     clip("10"),
     [{"type": "news", "at_word": w(t, "test"), "left": "ESPAGNE · GOUVERNEMENT", "right": "30 NOV.", "tag": "NÉGOCIATIONS",
       "headline": "Feijóo en position de former le gouvernement, mais des négociations avec Vox seront nécessaires",
       "highlight": "négociations avec Vox", "sub": f"{NL} · {NP}"}])

t = "Et cette nuit, la Banque du Japon a ouvert la porte à une hausse de taux en décembre."
beat(t, "Et cette nuit, la Banque du Japon a ouvert la porte à une hausse de taux en décembre.",
     clip("11"),
     [{"type": "news", "at_word": w(t, "Banque"), "left": "JAPON · BANQUE CENTRALE", "right": "30 NOV.", "tag": "TAUX",
       "headline": "Ueda : décision « appropriée » à chaque réunion, y compris la prochaine, les 17 et 18 décembre",
       "highlight": "y compris la prochaine", "sub": f"Taux à 1,25 %, 1,5 % envisagé · {RTR}"}])

t = "Prochaine date : le Parlement se réunit le 23 décembre. Mais le premier verdict tombe à 9 h."
beat(t, "Prochaine date... le Parlement se réunit le vingt-trois décembre. Mais le premier verdict tombe à neuf heures.",
     clip("12"),
     [{"type": "date", "text": "Lun. 30/11 · 9 h : ouverture de l'Ibex 35 · 23/12 : Parlement", "at_word": 0},
      {"type": "source", "text": f"Convocation des Cortes · {NP}"}])

t = "Et toi : ce matin, l'Ibex monte ou décroche ? Dis-le en commentaire."
beat(t, "Et toi... ce matin, l'Ibex monte ou décroche ? Dis-le en commentaire.",
     clip("13"),
     [{"type": "bigtitle", "lines": ["L'IBEX MONTE", "OU DÉCROCHE ?"], "at_word": 4}])

t = "Les élections passent, les marchés restent. Sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de 22 000 personnes y sont déjà. Le lien est en bio."
beat(t, "Les élections passent... les marchés restent. Sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de vingt-deux mille personnes y sont déjà... Le lien est en bio.",
     {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Madrid : l'ouverture décryptée en direct", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "REJOINS LA FAMILLE"}],
     cta="long", endcard={"duration": 1.8, "button": "REJOINS LA FAMILLE", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "30 novembre 2026", "brand": "Invest Family Fr", "hook_type": "logowall",
        "hook_formula": "contre-intuitif", "cta_angle": "Les élections passent, les marchés restent", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad", "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://www.nationpress.com/international/spains-right-wins-184-seats-sanchez-concedes",
                    "https://nilepost.co.ug/news/391685/spains-conservatives-win-election-as-sanchez-concedes-defeat",
                    "https://www.thelocal.es/20261129/live-spain-awaits-results-of-general-election-vote",
                    "https://perfil.com/economia/la-bolsa-espanola-ante-las-urnas-que-esperar-de-los-mercados-tras-las-elecciones-en-espana-aOBo55O4MiPw",
                    "https://www.ig.com/uk/news-and-trade-ideas/how-to-trade-the-spanish-election--from-banks-to-bonds-261126",
                    "https://wp.optionbeast.com/2026/11/27/spains-banks-are-priced-for-a-pp-win-what-if-polls-are-wrong/",
                    "https://kfgo.com/2026/11/29/boj-will-make-appropriate-rate-decision-including-at-next-meeting-ueda-says/"],
        "broll_credits": "broll/credits.json", "beats": B}
DROP = set(int(x) for x in os.environ.get("DROP", "").split(",") if x)
spec["beats"] = [b for i, b in enumerate(B) if i not in DROP]
B = spec["beats"]
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "chars")
