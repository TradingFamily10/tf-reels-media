import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep90_tesla_spacex'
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

AI = "Auto Infos · 7 déc. 2026"
PM = "Politique Matin · 7 déc. 2026"
UP = "Upside24 · 6 déc. 2026"
SC = "SpazioCrypto · 6 déc. 2026"
BO = "Boursorama (Reuters) · 7 déc. 2026"
SEC = "SEC · 8-K Tesla · 7 déc. 2026"
WI = "Wiseek · 7 déc. 2026"
PV = "Perivis · 7 déc. 2026"
BO = "Boursorama (Reuters) · 4 déc. 2026"
PC = "Presse-citron · 4 déc. 2026"
FB = "Forbes · 4 déc. 2026"
FF = "FinanceFeeds · 7 déc. 2026"
YF = "Yahoo Finance · 7 déc. 2026"

t = "Le jour où la fusion Tesla-SpaceX à 3 500 milliards est tombée à l'eau."
beat(t, "Le jour où la fusion Tesla-SpaceX, à trois mille cinq cents milliards de dollars... est tombée à l'eau.",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "tombée"))]},
     [{"type": "date", "text": "LUNDI 7 DÉCEMBRE 2026"},
      {"type": "news", "at_word": 1, "left": "8-K · SEC", "right": "7 DÉC. 2026", "tag": "TESLA",
       "headline": "Tesla et SpaceX mettent fin à leurs discussions de fusion",
       "highlight": "mettent fin", "sub": f"{SEC} · {WI}"}])

t = "C'est officiel : ce lundi, Tesla l'a écrit noir sur blanc au gendarme de la Bourse américaine."
beat(t, "C'est officiel... ce lundi, Tesla l'a écrit noir sur blanc au gendarme de la Bourse américaine.",
     clip("1"),
     [{"type": "stock", "key": "TSLA", "name": "Tesla", "sub": "Document déposé à la SEC ce lundi", "size": "big", "y": 1480, "at_word": w(t, "Tesla")},
      {"type": "source", "text": f"{SEC} · {PV}"}])

t = "La raison : les deux camps n'ont pas réussi à s'entendre sur le prix."
beat(t, "La raison... les deux camps n'ont pas réussi à s'entendre sur le prix.",
     clip("2"),
     [{"type": "bigtitle", "lines": ["DÉSACCORD", "SUR LE PRIX"], "at_word": w(t, "camps")},
      {"type": "source", "text": f"{SEC} · {WI}"}])

t = "Et ce n'est pas tout : le comité spécial qui négociait chez Tesla est dissous."
beat(t, "Et ce n'est pas tout... le comité spécial qui négociait chez Tesla est dissous.",
     clip("3"),
     [{"type": "news", "at_word": w(t, "comité"), "left": "TESLA", "right": "8-K", "tag": "OFFICIEL",
       "headline": "Le comité spécial de Tesla est dissous, ses conseillers remerciés",
       "highlight": "dissous", "sub": f"{SEC} · {PV}"}])

t = "Le projet : réunir SpaceX, valorisée environ 1 900 milliards de dollars, et Tesla, environ 1 700 milliards."
beat(t, "Le projet... réunir SpaceX, valorisée environ mille neuf cents milliards de dollars, et Tesla, environ mille sept cents milliards.",
     scr("4"),
     [{"type": "screen_duo",
       "a": {"kicker": "SPACEX · VALORISATION", "value_to": 1900, "decimals": 0, "prefix": "", "suffix": " Md$", "color": "gold", "desc": "Environ, selon Presse-citron"},
       "b_at_word": w(t, "Tesla"),
       "b": {"kicker": "TESLA · VALORISATION", "value_to": 1700, "decimals": 0, "prefix": "", "suffix": " Md$", "color": "gold", "desc": f"{PC} · {BO}"}}])

t = "Les discussions étaient officielles depuis octobre, avec un objectif : un accord avant Noël."
beat(t, "Les discussions étaient officielles depuis octobre... avec un objectif : un accord avant Noël.",
     scr("5"),
     [{"type": "screen_logos", "kicker": "LA MÉGA-FUSION PRÉVUE · ENVIRON", "value_from": 0, "value_to": 3500, "decimals": 0, "prefix": "", "suffix": " Md$", "color": "gold", "pill": "OBJECTIF : UN ACCORD AVANT NOËL", "keys": ["TSLA", "SPCX"],
       "desc": f"{BO} · {PC} · {FB}"}])

t = "Alors, pourquoi tout s'arrête maintenant ?"
beat(t, "Alors... pourquoi tout s'arrête maintenant ?",
     clip("6"),
     [{"type": "bigtitle", "lines": ["POURQUOI TOUT", "S'ARRÊTE ?"], "at_word": w(t, "pourquoi")}])

t = "Ce feuilleton, je le suis en direct sur mon Telegram. Lien en bio."
beat(t, "Ce feuilleton, je le suis en direct sur mon Telegram. Lien en bio.",
     clip("7"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Parce que les actionnaires de SpaceX avaient peur d'être dilués."
beat(t, "Parce que les actionnaires de SpaceX avaient peur d'être dilués.",
     clip("8"),
     [{"type": "stock", "key": "SPCX", "name": "SpaceX", "sub": "Crainte de dilution chez ses actionnaires", "y": 1480, "at_word": w(t, "SpaceX")},
      {"type": "source", "text": f"{PC} · {FB}"}])

t = "Et vendredi, l'action SpaceX a fini à 132 dollars, sous son prix d'introduction de 135 dollars."
beat(t, "Et vendredi, l'action SpaceX a fini à cent trente-deux dollars... sous son prix d'introduction, à cent trente-cinq.",
     scr("9"),
     [{"type": "screen_duo",
       "a": {"kicker": "PRIX D'INTRODUCTION", "value_to": 135, "decimals": 0, "prefix": "", "suffix": " $", "color": "gold", "desc": "Introduction en Bourse de SpaceX"},
       "b_at_word": w(t, "132"),
       "b": {"kicker": "CLÔTURE DU 4 DÉC.", "value_to": 132, "decimals": 0, "prefix": "", "suffix": " $", "color": "red", "desc": f"{FF} · {FB}"}}])

t = "Le même jour, Elon Musk a perdu plus de 36 milliards de dollars en une seule séance."
beat(t, "Le même jour, Elon Musk a perdu plus de trente-six milliards de dollars, en une seule séance.",
     scr("10"),
     [{"type": "screen_counter", "kicker": "FORTUNE DE MUSK · VENDREDI", "value_from": 0, "value_to": 36, "decimals": 0,
       "prefix": "−", "suffix": " Md$", "color": "red", "pill": "TESLA −3 % · SPACEX −5 %", "desc": FB, "logo": "TSLA"}])

t = "Tesla, lui, avait pris près de 14 % depuis la confirmation des discussions."
beat(t, "Tesla, lui, avait pris près de quatorze pour cent depuis la confirmation des discussions.",
     scr("11"),
     [{"type": "tickers", "title": "DEPUIS LA CONFIRMATION DES DISCUSSIONS", "rows": [
         {"name": "Tesla", "pct": "+14 %", "at_word": w(t, "14"), "key": "TSLA", "up": True},
         {"name": "SpaceX", "pct": "−6 %", "at_word": w(t, "confirmation"), "key": "SPCX", "up": False}]},
      {"type": "source", "text": f"{BO} · {PC}"}])

t = "Autre obstacle : une fusion aurait pu obliger Tesla à céder ses activités en Chine."
beat(t, "Autre obstacle... une fusion aurait pu obliger Tesla à céder ses activités en Chine.",
     {"shots": [clip("12"), dict(clip("12b"), at_word=w(t, "céder"))]},
     [{"type": "news", "at_word": w(t, "fusion"), "left": "SÉCURITÉ NATIONALE", "right": "CHINE", "tag": "TESLA",
       "headline": "Une fusion avec SpaceX aurait pu forcer Tesla à se séparer de ses activités chinoises",
       "highlight": "activités chinoises", "sub": f"{PC} · {FB}"}])

t = "Et la semaine est chargée : demain, des actions SpaceX bloquées depuis l'introduction peuvent être vendues. Mercredi, la Fed."
beat(t, "Et la semaine est chargée... demain, des actions SpaceX bloquées depuis l'introduction peuvent être vendues. Mercredi, la Fed.",
     {"shots": [clip("13"), dict(scr("13b"), at_word=w(t, "Mercredi"))]},
     [{"type": "tickers", "title": "À SURVEILLER CETTE SEMAINE", "rows": [
         {"name": "Mardi 8 déc. · fin du blocage SpaceX", "pct": "J+1", "at_word": w(t, "demain"), "key": "SPCX", "up": False},
         {"name": "Mercredi 9 déc. · décision de la Fed", "pct": "J+2", "at_word": w(t, "Mercredi"), "key": "TSLA", "up": False}]},
      {"type": "source", "text": f"{FF} · {YF}"}])

t = "Et pour toi ? Tesla fait partie du S&P 500 et du Nasdaq : via un ETF, ton épargne y est peut-être exposée."
beat(t, "Et pour toi ? Tesla fait partie du S&P cinq cents et du Nasdaq... via un E.T.F., ton épargne y est peut-être exposée.",
     {"shots": [clip("14"), dict(clip("14b"), at_word=w(t, "ETF"))]},
     [{"type": "bigtitle", "lines": ["TON ETF", "EST CONCERNÉ"], "at_word": w(t, "ETF")}])

t = "Alors, coup dur pour Tesla, ou simple partie remise pour Elon Musk ?"
beat(t, "Alors... coup dur pour Tesla, ou simple partie remise pour Elon Musk ?",
     clip("15"),
     [{"type": "bigtitle", "lines": ["COUP DUR", "OU PARTIE REMISE ?"], "at_word": w(t, "coup")}])

t = ("Cette annonce est tombée à midi quarante-six, heure de Paris. Sur mon Telegram, tu l'avais dans la minute : l'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de 22 000 personnes, gratuitement. Rejoins la famille, lien en bio.")
say = ("Cette annonce est tombée à midi quarante-six, heure de Paris. Sur mon Telegram, tu l'avais dans la minute... l'actu géopolitique et financière décortiquée, "
       "mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de vingt-deux mille personnes, gratuitement. Rejoins la famille, lien en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Tesla-SpaceX : la fusion est enterrée, mon analyse", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "REJOINS LA FAMILLE"}],
     cta="long", endcard={"duration": 1.8, "button": "REJOINS LA FAMILLE", "small": "Telegram gratuit · lien en bio"})

DROP={3,12}
B=[b for i,b in enumerate(B) if i not in DROP]
spec = {"id": EP, "date_label": "7 décembre 2026", "brand": "Invest Family Fr", "hook_type": "headline",
        "hook_formula": "le jour où", "cta_angle": "L'annonce est tombée à 12 h 46 : sur mon Telegram, tu l'avais dans la minute",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://www.sec.gov/Archives/edgar/data/0001318605/000162828026077532/tsla-20261207.htm",
                    "https://wiseek.ai/ticker/tsla/tesla-says-spacex-combination-talks-terminated-special-committee-dissolved-000162828026077532/",
                    "https://blog.perivis.com/2026/12/07/tesla-ends-spacex-business-combination-talks-and-dissolves-special-committee/",
                    "https://www.boursorama.com/bourse/actualites/tesla-et-spacex-ne-sont-pas-encore-parvenus-a-un-accord-sur-leur-mega-fusion-5f6a04e016bd75cf7b1a52853a4fdba6",
                    "https://www.presse-citron.net/une-fusion-tesla-spacex-bouclee-avant-noel-tout-ce-quon-sait-sur-le-deal-du-siecle/",
                    "https://www.forbes.com/sites/maryroeloffs/2026/12/04/elon-musk-loses-37-billion-friday-as-tesla-and-spacex-shares-slide/",
                    "https://financefeeds.com/tesla-tsla-stock-410-monday-spacex-lock-up-tuesday-fed-hike-week-bull-425-bear-400/",
                    "https://finance.yahoo.com/markets/live/stock-market-today-monday-december-7-dow-sp-500-nasdaq-092820982.html"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "car.")
