import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep72_crypto_rebond'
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
TP = "TokenPost · 1er déc. 2026"
PA = "PANews · 1er déc. 2026"
BB = "Bloomingbit · 1er déc. 2026"
RTR = "Reuters, via KFGO · 1er déc. 2026"
YF = "Yahoo Finance · 1er déc. 2026"
BG = "BigGo Finance · 29 nov. 2026"
PH = "Phemex · 29 nov. 2026"

# 0 — accroche (logowall, formule « contre-intuitif »)
t = "La Fed s'apprête à remonter ses taux. Et pourtant, ce matin, les valeurs crypto bondissent avant Wall Street."
beat(t, "La Fède s'apprête à remonter ses taux... Et pourtant, ce matin, les valeurs crypto bondissent avant Wall Street.",
     scr("0"),
     [{"type": "date", "text": "Mardi 1er décembre 2026 · avant-Bourse", "until_beat": 1},
      {"type": "screen_logos", "kicker": "STRATEGY · AVANT-BOURSE", "value_from": 0, "value_to": 7, "decimals": 0,
       "prefix": "+", "suffix": " %", "color": "green", "pill": "PLUS DE 7 % AVANT L'OUVERTURE",
       "keys": ["MSTR", "COIN", "HOOD", "BTC"], "desc": f"{TP} · {BB} · {PA}"}])

t = "Et ce n'est pas un détail : le bitcoin reprend plus de 3 % en une matinée."
beat(t, "Et ce n'est pas un détail... le bitcoin reprend plus de trois pour cent en une matinée.",
     scr("1"),
     [{"type": "screen_counter", "kicker": "BITCOIN · MARDI 1ER DÉC.", "value_from": 59000, "value_to": 61301, "decimals": 0,
       "prefix": "", "suffix": " $", "color": "green", "pill": "+3,3 %",
       "desc": f"{YF} · {TP} · {PA}"}])

t = "Strategy, la société au trésor en bitcoin, prend plus de 7 % avant l'ouverture."
beat(t, "Strategy, la société au trésor en bitcoin, prend plus de sept pour cent avant l'ouverture.",
     clip("2"),
     [{"type": "stock", "key": "MSTR", "name": "Strategy", "sub": "MSTR · avant-Bourse", "pct": "+8,11 %", "up": True, "at_word": 0},
      {"type": "source", "text": f"De +7 % à +8,9 % selon l'heure · {TP} · {BB} · {RTR}"}])

t = "Coinbase et Robinhood suivent : plus de 5 % chacune."
beat(t, "Coinbase et Robinhood suivent... plus de cinq pour cent chacune.",
     clip("3"),
     [{"type": "tickers", "title": "AVANT-BOURSE · 1ER DÉC.",
       "rows": [{"key": "COIN", "name": "Coinbase", "pct": "+6,07 %", "up": True, "at_word": w(t, "Coinbase")},
                {"key": "HOOD", "name": "Robinhood", "pct": "+6,48 %", "up": True, "at_word": w(t, "Robinhood")}]},
      {"type": "source", "text": f"{TP} · {BB} · {PA}"}])

t = "Il y a trois jours pourtant, le bitcoin sortait de son pire mois depuis juin 2022 : moins 23 %."
beat(t, "Il y a trois jours pourtant, le bitcoin sortait de son pire mois depuis juin deux mille vingt-deux... moins vingt-trois pour cent.",
     scr("4"),
     [{"type": "screen_duo",
       "a": {"kicker": "BITCOIN · 1ER NOVEMBRE", "value_to": 77424, "decimals": 0, "prefix": "", "suffix": " $", "color": "gold",
             "desc": "Ouverture du mois"},
       "b_at_word": w(t, "23"),
       "b": {"kicker": "BITCOIN · SAMEDI 28/11", "value_to": 59200, "decimals": 0, "prefix": "≈ ", "suffix": " $", "color": "red",
             "desc": f"≈ −23 % sur le mois · {BG} · {PH}"}}])

t = "L'indice de la peur sur les cryptos était tombé à 10 sur 100."
beat(t, "L'indice de la peur sur les cryptos était tombé à dix sur cent.",
     scr("5"),
     [{"type": "screen_gauge", "kicker": "CRYPTO · PEUR ET AVIDITÉ", "pill": "10 / 100 · PEUR EXTRÊME", "desc": f"Fin novembre · {BG}"}])

t = "Alors, qui a rallumé la mèche en plein mois de peur ?"
beat(t, "Alors... qui a rallumé la mèche, en plein mois de peur ?",
     clip("6"),
     [{"type": "bigtitle", "lines": ["QUI A RALLUMÉ", "LA MÈCHE ?"], "at_word": 1}])

t = "Ce rebond, je le suis en direct sur mon Telegram. Lien en bio."
beat(t, "Ce rebond, je le suis en direct sur mon Telegram. Lien en bio.",
     clip("7"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Ce n'est pas la Fed qui a changé d'avis. C'est l'appétit pour le risque qui revient, IA en tête."
beat(t, "Ce n'est pas la Fède qui a changé d'avis... C'est l'appétit pour le risque qui revient, I.A. en tête.",
     clip("8"),
     [{"type": "news", "at_word": w(t, "appétit"), "left": "WALL STREET · AVANT-BOURSE", "right": "1ER DÉC.", "tag": "REBOND",
       "headline": "Les contrats sur Wall Street montent, les valeurs de l'IA prolongent leur reprise",
       "highlight": "prolongent leur reprise", "sub": f"{RTR} · {YF}"}])

t = "Avant l'ouverture, AMD gagne 1,3 % et Broadcom 2,2 %."
beat(t, "Avant l'ouverture, A.M.D. gagne plus d'un pour cent, et Broadcom plus de deux pour cent.",
     clip("9"),
     [{"type": "tickers", "title": "PUCES · AVANT-BOURSE",
       "rows": [{"key": "AMD", "name": "AMD", "pct": "+1,3 %", "up": True, "at_word": w(t, "AMD")},
                {"key": "AVGO", "name": "Broadcom", "pct": "+2,2 %", "up": True, "at_word": w(t, "Broadcom")}]},
      {"type": "source", "text": f"{RTR}"}])

t = "Mais la Fed reste en embuscade : une hausse de taux en décembre est jouée à près de 95 %."
beat(t, "Mais la Fède reste en embuscade... une hausse de taux en décembre est jouée à près de quatre-vingt-quinze pour cent.",
     scr("11"),
     [{"type": "screen_counter", "kicker": "FED · HAUSSE DE 0,25 POINT", "value_from": 50, "value_to": 95, "decimals": 0,
       "prefix": "≈ ", "suffix": " %", "color": "red", "pill": "DÉCISION LA SEMAINE PROCHAINE",
       "desc": f"CME FedWatch · {RTR}"}])

t = "Et selon le Financial Times, OpenAI peine à boucler une levée de 20 milliards de dollars."
beat(t, "Et selon le Financial Times, Open A.I. peine à boucler une levée de vingt milliards de dollars.",
     clip("12"),
     [{"type": "news", "at_word": w(t, "OpenAI"), "left": "IA · FINANCEMENT", "right": "1ER DÉC.", "tag": "ALERTE",
       "headline": "OpenAI a du mal à boucler sa levée de 20 milliards de dollars, les investisseurs s'inquiètent de sa valorisation",
       "highlight": "du mal à boucler", "sub": f"Financial Times, cité par {RTR}"}])

t = "Prochaine date : à 16 h, l'indice ISM de l'industrie américaine. Puis vendredi, l'emploi."
beat(t, "Prochaine date... à seize heures, l'indice I.S.M. de l'industrie américaine. Puis vendredi, l'emploi.",
     clip("13"),
     [{"type": "date", "text": "Mar. 1/12 · 16 h : ISM industrie US · ven. 4/12 : emploi US", "at_word": 0},
      {"type": "source", "text": f"ISM attendu à 54,9 (55,5 en octobre) · {YF} · {RTR}"}])

t = "Et toi : simple rebond de soulagement ou vrai retournement ? Dis-le en commentaire."
beat(t, "Et toi... simple rebond de soulagement, ou vrai retournement ? Dis-le en commentaire.",
     clip("14"),
     [{"type": "bigtitle", "lines": ["REBOND OU", "RETOURNEMENT ?"], "at_word": 2}])

t = "La prochaine secousse, tu veux l'apprendre ici ou la voir venir ? Sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de 22 000 personnes y sont déjà. Le lien est en bio."
beat(t, "La prochaine secousse, tu veux l'apprendre ici... ou la voir venir ? Sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de vingt-deux mille personnes y sont déjà... Le lien est en bio.",
     {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Crypto : le rebond décrypté en direct", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "1er décembre 2026", "brand": "Invest Family Fr", "hook_type": "logowall",
        "hook_formula": "contre-intuitif", "cta_angle": "La prochaine secousse, tu veux l'apprendre ici ou la voir venir ?", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad", "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://kfgo.com/2026/12/01/wall-st-futures-gain-as-ai-stocks-extend-recovery/",
                    "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-december-1-dow-sp-500-nasdaq-nvidia-091513322.html",
                    "https://www.tokenpost.com/news/investing/65847",
                    "https://www.tokenpost.com/news/investing/65835",
                    "https://en.bloomingbit.io/feed/news/125598",
                    "https://www.panews.io/articles/01a230f0-8c28-774e-881e-9d582469cdf0",
                    "https://finance.biggo.com/news/eafb370c-01da-428d-8110-e88b76e0341d",
                    "https://phemex.com/news/article/bitcoin-down-227-in-november-poised-for-worst-month-since-june-2022-105105"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "chars")
