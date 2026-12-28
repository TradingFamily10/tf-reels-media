import json, sys
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep70_cuivre_alerte'
D = f'/home/claude/kit/episodes/{EP}'
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
try: CX = json.load(open(f'{D}/cx.json'))
except Exception: CX = {}
SS = CX.pop('_ss', {}) if isinstance(CX.get('_ss'), dict) else {}
def clip(n, ss=None, cx=None):
    return {"clip": f"{n}.mp4", "ss": SS.get(n, 1) if ss is None else ss, "cx": CX.get(n, 0.5) if cx is None else cx}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def beat(text, say, bg, overlays, **kw):
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return b
BIG = "BigGo Finance · 30 nov. 2026"
LB = "Wallstreetcn, via Longbridge · 30 nov. 2026"
BR = "Reuters, via Business Recorder · 30 nov. 2026"
BR1 = "Reuters, via Business Recorder · 1er déc. 2026"
SAXO = "Saxo Bank · 1er déc. 2026"
FOOL = "The Motley Fool · 30 nov. 2026"
FOX = "Fox Business · 30 nov. 2026"

t = "Tout le monde regarde Nvidia. Le vrai signal d'alarme, c'est le cuivre."
beat(t, "Tout le monde regarde Nvidia... Le vrai signal d'alarme, c'est le cuivre.",
     {"shots": [clip("b0"), {**clip("b0b"), "at_word": w(t, "vrai")}]},
     [{"type": "date", "text": "MARDI 1ER DÉCEMBRE 2026 · AVANT L'OUVERTURE", "until_beat": 0},
      {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["CUIVRE : SON PIRE", "MOIS DEPUIS 2011", "LME · CLÔTURE 30/11"]},
      {"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "NVDA · ce n'est pas lui le signal", "pct": "", "up": True, "y": 380, "at_word": 0, "strike_at_word": w(t, "vrai")}])

t = "−14,55 % en novembre. Son pire mois depuis septembre 2011."
beat(t, "Plus de quatorze pour cent de chute en novembre... Son pire mois depuis septembre deux mille onze.",
     scr("b1"),
     [{"type": "screen_counter", "kicker": "CUIVRE · LME · NOVEMBRE 2026", "value_from": 0, "value_to": 14.55, "decimals": 2,
       "prefix": "−", "suffix": " %", "color": "red", "pill": "PIRE MOIS DEPUIS SEPT. 2011", "desc": f"{BIG} · {LB}"}])

t = "Et ce n'est pas le seul : l'étain perd plus de 17 %, l'aluminium plus de 9 %."
beat(t, "Et ce n'est pas le seul... l'étain perd plus de dix-sept pour cent, l'aluminium plus de neuf.",
     scr("b2"),
     [{"type": "screen_duo",
       "a": {"kicker": "ÉTAIN · LME · NOVEMBRE", "value_to": 17.48, "decimals": 2, "prefix": "−", "suffix": " %", "color": "red",
             "desc": "40 329 $ la tonne"},
       "b_at_word": w(t, "l'aluminium"),
       "b": {"kicker": "ALUMINIUM · LME · NOVEMBRE", "value_to": 9.09, "decimals": 2, "prefix": "−", "suffix": " %", "color": "red",
             "desc": f"2 790 $ la tonne · {BIG} · {LB}"}}])

t = "À Londres, la tonne de cuivre finit à 12 094 dollars."
beat(t, "À Londres, la tonne de cuivre finit à un peu plus de douze mille dollars.",
     clip("b3"),
     [{"type": "news", "at_word": 1, "left": "MÉTAUX · LONDON METAL EXCHANGE", "right": "30 NOV.", "tag": "CLÔTURE",
       "headline": "Le cuivre termine à 12 094 $ la tonne, en baisse de 156 $ sur la séance",
       "highlight": "12 094 $ la tonne", "sub": f"{BIG} · {LB}"}])

t = "Les traders l'appellent « Docteur Cuivre » : il est partout, des câbles aux data centers."
beat(t, "Les traders l'appellent Docteur Cuivre... il est partout, des câbles aux data centers.",
     {"shots": [clip("b4"), {**clip("b4b"), "at_word": w(t, "partout")}]},
     [{"type": "bigtitle", "lines": ["« DOCTEUR", "CUIVRE »"], "at_word": w(t, "Docteur")}])

t = "Freeport, BHP, Rio Tinto : les géants du cuivre vivent au rythme de son prix."
beat(t, "Freeport, B.H.P., Rio Tinto... les géants du cuivre vivent au rythme de son prix.",
     scr("b5"),
     [{"type": "screen_logos", "kicker": "LES GÉANTS DU CUIVRE", "value_from": 0, "value_to": 3, "decimals": 0,
       "prefix": "", "suffix": " GÉANTS", "color": "gold", "pill": "UN MÉTAL CLÉ POUR L'ÉCONOMIE",
       "keys": ["FCX", "BHP", "RIO"], "desc": "Freeport-McMoRan · BHP · Rio Tinto"}])

t = "Alors, qui l'a fait plonger cette fois ?"
beat(t, "Alors... qui l'a fait plonger, cette fois ?",
     clip("b6"),
     [{"type": "bigtitle", "lines": ["QUI L'A FAIT", "PLONGER ?"], "at_word": 1}])

t = "Ce signal, je le décortique en direct sur mon Telegram. Lien en bio."
beat(t, "Ce signal, je le décortique en direct sur mon Telegram. Lien en bio.",
     clip("b7"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Premier suspect : l'enthousiasme pour les dépenses dans l'I.A. qui retombe."
beat(t, "Premier suspect... l'enthousiasme pour les dépenses dans l'I.A., qui retombe.",
     clip("b8"),
     [{"type": "news", "at_word": 2, "left": "MÉTAUX · LES RAISONS", "right": "30 NOV.", "tag": "SUSPECT N°1",
       "headline": "Le cuivre recule avec le refroidissement de l'enthousiasme pour les dépenses d'investissement dans l'IA",
       "highlight": "dépenses d'investissement dans l'IA", "sub": f"{BIG} · {LB}"}])

t = "Selon Bloomberg, le cuivre colle de plus en plus aux valeurs tech américaines."
beat(t, "Selon Bloomberg, le cuivre colle de plus en plus aux valeurs tech américaines.",
     clip("b9"),
     [{"type": "bigtitle", "lines": ["LE CUIVRE SUIT", "LA TECH US"], "at_word": w(t, "colle")},
      {"type": "source", "text": f"Corrélation « nettement renforcée » selon Bloomberg · {LB}"}])

t = "Deuxième suspect : le dollar, au plus haut depuis plus d'un an et demi."
beat(t, "Deuxième suspect... le dollar, au plus haut depuis plus d'un an et demi.",
     scr("b10"),
     [{"type": "screen_counter", "kicker": "INDICE DOLLAR · LUNDI 30/11", "value_from": 102, "value_to": 104.59, "decimals": 2,
       "prefix": "", "suffix": "", "color": "green", "pill": "+2,4 % EN NOVEMBRE",
       "desc": f"Plus haut de 20 mois · {BR1} · {SAXO}"}])

t = "Même le pétrole lâche plus de 18 % sur le mois."
beat(t, "Même le pétrole lâche plus de dix-huit pour cent sur le mois.",
     scr("b12"),
     [{"type": "screen_counter", "kicker": "PÉTROLE WTI · NOVEMBRE 2026", "value_from": 0, "value_to": 18.2, "decimals": 1,
       "prefix": "−", "suffix": " %", "color": "red", "pill": "82,74 $ LE BARIL",
       "desc": f"1re baisse mensuelle depuis juin · {BIG} · {LB}"}])

t = "Pourtant hier soir, le Nasdaq rebondit et Alphabet s'envole de plus de 7 %."
beat(t, "Pourtant hier soir, le Nasdaq rebondit... et Alphabet s'envole de plus de sept pour cent.",
     scr("b13"),
     [{"type": "tickers", "title": "WALL STREET · LUNDI 30/11", "rows": [
         {"key": "GOOGL", "name": "Alphabet", "pct": "+7,35 %", "up": True, "at_word": w(t, "Alphabet")}], "at_word": 0},
      {"type": "source", "text": f"Nasdaq +1,45 % à 24 479 points · {FOOL} · {FOX}"}])

t = "Mais Wall Street signe quand même son pire mois de novembre depuis 2008."
beat(t, "Mais Wall Street signe quand même son pire mois de novembre depuis deux mille huit.",
     clip("b14"),
     [{"type": "bigtitle", "lines": ["PIRE NOVEMBRE", "DEPUIS 2008"], "at_word": w(t, "pire")},
      {"type": "source", "text": f"S&P 500 et Nasdaq : pire novembre depuis 2008 · {FOOL} · Yahoo Finance · 30 nov. 2026"}])

t = "À surveiller : l'emploi américain vendredi, puis la Fed le 9 décembre."
beat(t, "À surveiller... l'emploi américain vendredi, puis la Fed, le neuf décembre.",
     clip("b15"),
     [{"type": "date", "text": "VEN. 4/12 : EMPLOI US · MER. 9/12 : FED", "at_word": 0},
      {"type": "source", "text": f"Hausse des taux attendue le 9/12 · {BR1} · {SAXO}"}])

t = "Alors, simple trou d'air… ou premier symptôme d'un coup de froid mondial ? Dis-le en commentaire."
beat(t, "Alors... simple trou d'air, ou premier symptôme d'un coup de froid mondial ? Dis-le en commentaire.",
     clip("b16"),
     [{"type": "bigtitle", "lines": ["TROU D'AIR OU", "COUP DE FROID ?"], "at_word": 1}])

t = ("Si tu veux comprendre ces signaux avant les autres au lieu de les subir, rejoins plus de 22 000 personnes sur mon Telegram gratuit : "
     "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées, mes opportunités en temps réel. Lien en bio.")
beat(t, ("Si tu veux comprendre ces signaux avant les autres, au lieu de les subir... rejoins plus de vingt-deux mille personnes sur mon Telegram gratuit : "
         "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées, mes opportunités en temps réel. Lien en bio."),
     {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Cuivre, dollar, pétrole : le signal à ne pas rater", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "1er décembre 2026", "brand": "Invest Family Fr", "hook_type": "breaking",
        "hook_formula": "personne n'en parle", "cta_angle": "Comprendre ces signaux avant les autres au lieu de les subir",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad",
                  "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://finance.biggo.com/news/4d9d11f2-8c43-4e4b-8dfa-955821e3cb9a",
                    "https://longbridge.com/en/news/307257823",
                    "https://www.brecorder.com/news/40451287/copper-edges-higher-but-heads-for-worst-month-in-15-years",
                    "https://www.brecorder.com/news/40451497/asia-stocks-pause-dollar-supported-as-ai-fed-risks-in-focus",
                    "https://www.home.saxo/en-sg/content/articles/macro/asia-market-quick-take-1-december-2026-01122026",
                    "https://www.fool.com/coverage/stock-market-today/2026/11/30/stock-market-today-nov-30-ai-stocks-rebound-but-s-and-p-500-and-nasdaq-post-worst-november-since-2008/",
                    "https://www.foxbusiness.com/markets/stocks-11-30-2026"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats", sum(len(b["say"].split()) for b in B), "mots")
