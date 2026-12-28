import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep69_tesla_spacex'
D = f'/home/claude/kit/episodes/{EP}'
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = {"b0": .45, "b0b": .48, "b1": .62, "b11": .44, "b10": .45}
SS = {}
def clip(n, ss=None, cx=None):
    return {"clip": f"{n}.mp4", "ss": SS.get(n, 1) if ss is None else ss, "cx": CX.get(n, 0.5) if cx is None else cx}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def beat(text, say, bg, overlays, **kw):
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return b
BIG = "BigGo Finance · 30 nov. 2026"
INV = "Investing.com · 29 nov. 2026"
IP = "AFP, via Insider Paper · 30 nov. 2026"
FIN = "Finimize · 30 nov. 2026"
FOR = "Forbes · 30 nov. 2026"

t = "3 400 milliards de dollars. La plus grosse fusion de l'histoire se prépare."
beat(t, "Trois mille quatre cents milliards de dollars... La plus grosse fusion de l'histoire se prépare.",
     {"shots": [clip("b0"), {**clip("b0b"), "at_word": w(t, "La")}]},
     [{"type": "hook_bignum", "value_to": 3400, "prefix": "", "suffix": " Md$", "unit": "VALEUR COMBINÉE",
       "label": "Tesla + SpaceX, en une seule société", "logos": ["TSLA", "SPCX"],
       "reveal_at_word": w(t, "fusion"), "count_dur": 1.1}])

t = "Et ce n'est pas un rachat : Tesla et SpaceX pourraient fusionner en échangeant leurs actions."
beat(t, "Et ce n'est pas un rachat... Tesla et SpaceX pourraient fusionner en échangeant leurs actions.",
     clip("b1"),
     [{"type": "date", "text": "LUNDI 30 NOVEMBRE 2026 · AVANT WALL STREET", "until_beat": 1},
      {"type": "bigtitle", "lines": ["UNE FUSION", "100 % EN ACTIONS"], "at_word": w(t, "Tesla")}])

t = "SpaceX pèse environ 1 800 milliards de dollars, Tesla environ 1 600."
beat(t, "SpaceX pèse environ mille huit cents milliards de dollars... Tesla, environ mille six cents.",
     scr("b2"),
     [{"type": "screen_duo",
       "a": {"kicker": "SPACEX · EN MILLIARDS DE $", "value_to": 1800, "decimals": 0, "prefix": "≈ ", "suffix": "", "color": "gold",
             "desc": "Fusées, satellites Starlink"},
       "b_at_word": w(t, "Tesla"),
       "b": {"kicker": "TESLA · EN MILLIARDS DE $", "value_to": 1600, "decimals": 0, "prefix": "≈ ", "suffix": "", "color": "gold",
             "desc": f"{BIG} · {IP}"}}])

t = "Selon le Wall Street Journal, un accord pourrait tomber d'ici la fin de l'année."
beat(t, "Selon le Wall Street Journal, un accord pourrait tomber d'ici la fin de l'année.",
     clip("b3"),
     [{"type": "news", "at_word": 1, "left": "FUSION · TESLA × SPACEX", "right": "29 NOV.", "tag": "WSJ",
       "headline": "SpaceX et Tesla se rapprochent d'une fusion par échange d'actions, accord possible avant la fin de l'année ou juste après",
       "highlight": "avant la fin de l'année", "sub": f"{INV} · {IP} · {FIN}"}])

t = "Vendredi, l'action Tesla a bondi de plus de 5 %, à 400 dollars."
beat(t, "Vendredi, l'action Tesla a bondi de plus de cinq pour cent... à quatre cents dollars.",
     scr("b4"),
     [{"type": "screen_counter", "kicker": "TESLA · CLÔTURE VEN. 27/11", "value_from": 380, "value_to": 400, "decimals": 0,
       "prefix": "", "suffix": " $", "color": "green", "pill": "+5,22 % SUR LA SÉANCE",
       "desc": f"SpaceX +4,83 % à 133,59 $ · {BIG} · {INV}"},
      {"type": "stock", "key": "TSLA", "name": "Tesla", "sub": "TSLA · vendredi 27/11", "pct": "+5,22 %", "up": True, "y": 1400, "at_word": 2}])

t = "Alors, qui va vraiment payer la note de cette fusion ?"
beat(t, "Alors... qui va vraiment payer la note de cette fusion ?",
     clip("b5"),
     [{"type": "bigtitle", "lines": ["QUI VA PAYER", "LA NOTE ?"], "at_word": 1}])

t = "Ce dossier, je le suis en temps réel sur mon Telegram. Lien en bio."
beat(t, "Ce dossier, je le suis en temps réel sur mon Telegram. Lien en bio.",
     clip("b6"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}],
     cta="short")

t = "Tout se joue sur un chiffre : combien d'actions SpaceX pour une action Tesla."
beat(t, "Tout se joue sur un chiffre... combien d'actions SpaceX pour une action Tesla.",
     scr("b7"),
     [{"type": "screen_logos", "kicker": "LA PARITÉ D'ÉCHANGE", "value_from": 0, "value_to": 2, "decimals": 0,
       "prefix": "", "suffix": " GÉANTS", "color": "gold", "pill": "PARITÉ : PAS ENCORE FIXÉE",
       "keys": ["SPCX", "TSLA"], "desc": f"Principal point de blocage · {BIG} · {FIN}"}])

t = "Les investisseurs attendent une prime d'au moins 20 % pour les actionnaires de Tesla."
beat(t, "Les investisseurs attendent une prime d'au moins vingt pour cent pour les actionnaires de Tesla.",
     scr("b8"),
     [{"type": "screen_counter", "kicker": "PRIME ATTENDUE · ACTIONNAIRES TESLA", "value_from": 0, "value_to": 20, "decimals": 0,
       "prefix": "+", "suffix": " %", "color": "gold", "pill": "AU MOINS",
       "desc": f"Selon investisseurs et conseillers · {BIG} · {FIN}"}])

t = "Des comités d'administrateurs indépendants négocient, épaulés par Goldman Sachs, Morgan Stanley et Evercore."
beat(t, "Des comités d'administrateurs indépendants négocient... épaulés par Goldman Sachs, Morgan Stanley et Evercore.",
     {"shots": [clip("b10"), {**clip("b10b"), "at_word": w(t, "épaulés")}]},
     [{"type": "news", "at_word": 3, "left": "NÉGOCIATIONS", "right": "30 NOV.", "tag": "COMITÉS SPÉCIAUX",
       "headline": "Goldman Sachs et Morgan Stanley conseillent SpaceX, Evercore conseille Tesla",
       "highlight": "Evercore conseille Tesla", "sub": f"{BIG} · {FIN}"}])

t = "Et il faudra convaincre les actionnaires de Tesla : Musk lui-même parle d'un obstacle « assez élevé »."
beat(t, "Et il faudra convaincre les actionnaires de Tesla... Musk lui-même parle d'un obstacle assez élevé.",
     clip("b11"),
     [{"type": "bigtitle", "lines": ["UN VOTE", "« ASSEZ ÉLEVÉ »"], "at_word": w(t, "obstacle")},
      {"type": "source", "text": f"Majorité des actions Tesla requise · {BIG} · {IP}"}])

t = "Autre obstacle : les régulateurs du monde entier devront valider ce mariage."
beat(t, "Autre obstacle... les régulateurs du monde entier devront valider ce mariage.",
     clip("b12"),
     [{"type": "news", "at_word": 2, "left": "RÉGULATION", "right": "30 NOV.", "tag": "RISQUE",
       "headline": "Les autorités du monde entier pourraient examiner l'opération, qui peut encore traîner ou échouer",
       "highlight": "traîner ou échouer", "sub": f"{IP} · {BIG}"}])

t = "Ce matin avant l'ouverture, Tesla gagne 1,6 % et SpaceX recule d'environ 1 %."
beat(t, "Ce matin avant l'ouverture, Tesla gagne près de deux pour cent... et SpaceX recule d'environ un pour cent.",
     scr("b13"),
     [{"type": "tickers", "title": "AVANT-BOURSE · LUNDI", "rows": [
         {"key": "TSLA", "name": "Tesla · 406 $", "pct": "+1,6 %", "up": True, "at_word": w(t, "Tesla")},
         {"key": "SPCX", "name": "SpaceX · 132 $", "pct": "≈ −1 %", "up": False, "at_word": w(t, "SpaceX")}],
       "at_word": 0},
      {"type": "source", "text": f"Avant l'ouverture de Wall Street · {FOR}"}])

t = "Prochain rendez-vous : l'ouverture de Wall Street à 15 h 30, puis l'assemblée des actionnaires de Tesla, jeudi."
beat(t, "Prochain rendez-vous... l'ouverture de Wall Street à quinze heures trente, puis l'assemblée des actionnaires de Tesla, jeudi.",
     clip("b14"),
     [{"type": "date", "text": "LUN. 15 H 30 : WALL STREET · JEU. 3/12 : AG DE TESLA", "at_word": 0},
      {"type": "source", "text": f"Assemblée jeudi selon le site de Tesla · {IP}"}])

t = "Et toi : Tesla et SpaceX ensemble, bonne idée ou pari risqué ? Dis-le en commentaire."
beat(t, "Et toi... Tesla et SpaceX ensemble, bonne idée ou pari risqué ? Dis-le en commentaire.",
     clip("b15"),
     [{"type": "bigtitle", "lines": ["BONNE IDÉE", "OU PARI RISQUÉ ?"], "at_word": 2}])

t = ("Plus de 22 000 personnes suivent déjà ce dossier avec une longueur d'avance. Il ne manque que toi. Mon Telegram est gratuit : "
     "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées, mes opportunités en temps réel. Lien en bio.")
beat(t, ("Plus de vingt-deux mille personnes suivent déjà ce dossier avec une longueur d'avance... Il ne manque que toi. Mon Telegram est gratuit : "
         "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées, mes opportunités en temps réel. Lien en bio."),
     {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Tesla × SpaceX : ce que la fusion change, en 3 points", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "30 novembre 2026", "brand": "Invest Family Fr", "hook_type": "bignum",
        "hook_formula": "chiffre choc", "cta_angle": "22 000 personnes ont déjà la longueur d'avance, il ne manque que toi",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad",
                  "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://finance.biggo.com/news/5cb99b27-29af-4d1d-a95f-3eb530b09974",
                    "https://www.investing.com/news/stock-market-news/spacex-and-tesla-near-allstock-merger-deal-wsj-reports-5054864",
                    "https://insiderpaper.com/spacex-and-tesla-near-merger-deal-wsj/",
                    "https://finimize.com/content/spacex-and-tesla-explore-an-all-stock-merger",
                    "https://www.forbes.com/sites/siladityaray/2026/11/30/stock-futures-rise-as-ai-shares-extend-recovery-but-nvidia-dips-ahead-of-ceo-congressional-testimony/"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats", sum(len(b["say"].split()) for b in B), "mots")
