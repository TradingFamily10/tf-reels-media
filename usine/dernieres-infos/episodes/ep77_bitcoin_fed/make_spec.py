import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep77_bitcoin_fed'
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

YF = "Yahoo Finance · 2 déc. 2026"
BG = "BigGo Finance · 2 déc. 2026"

INV = "Investing.com · 3 déc. 2026"
XTB = "XTB · 3 déc. 2026"
KU = "KuCoin · 3 déc. 2026"
TE = "Trading Economics"
BO = "Boursorama (Reuters) · 3 déc. 2026"

# 0 — accroche bignum, formule « chiffre choc »
t = "Le bitcoin a perdu plus de la moitié de sa valeur. Voici pourquoi."
beat(t, "Le bitcoin a perdu plus de la moitié de sa valeur... Voici pourquoi.",
     clip("0"),
     [{"type": "hook_bignum", "value_to": 50, "prefix": "−", "suffix": " %", "unit": "BITCOIN",
       "label": "Plus de 50 % sous son record de 2025 · jeu. 3 déc.", "logos": ["BTC"],
       "reveal_at_word": w(t, "Voici"), "count_dur": 1.1}])

t = "Et ce n'est pas le pire : ce matin, il est tombé jusqu'à 56 300 dollars."
beat(t, "Et ce n'est pas le pire... ce matin, il est tombé jusqu'à cinquante-six mille trois cents dollars.",
     scr("1"),
     [{"type": "date", "text": "JEUDI 3 DÉCEMBRE 2026 · MATIN", "until_beat": 2},
      {"type": "screen_counter", "kicker": "BITCOIN · JEU. 3/12 · 7 H 18", "value_from": 60000, "value_to": 56300, "decimals": 0,
       "prefix": "", "suffix": " $", "color": "red", "pill": "PLUS BAS DEPUIS SEPT. 2024",
       "desc": f"{INV} · {XTB}"}])

t = "Bitcoin, ether, solana : tout le marché crypto saigne."
beat(t, "Bitcoin, ether, solana... tout le marché crypto saigne.",
     clip("2"),
     [{"type": "tickers", "title": "CRYPTOS · JEU. 3/12 MATIN", "rows": [
        {"name": "Bitcoin", "pct": "−6 %", "at_word": 0, "key": "BTC"},
        {"name": "Ether", "pct": "−5,3 %", "at_word": 1},
        {"name": "Solana", "pct": "−7,1 %", "at_word": 2},
        {"name": "XRP", "pct": "−5,1 %", "at_word": 4}]},
      {"type": "source", "text": f"{INV} · {XTB}"}])

t = "L'indice de la peur crypto est tombé à 13 sur 100."
beat(t, "L'indice de la peur crypto est tombé à treize sur cent.",
     scr("3"),
     [{"type": "screen_gauge", "kicker": "INDICE PEUR & CUPIDITÉ · 13 / 100", "pill": "PEUR EXTRÊME",
       "desc": f"{KU} · relevé du 3 déc. 0 h UTC"}])

t = "Et pourtant, à Wall Street, le Dow Jones vient d'enchaîner sept hausses d'affilée."
beat(t, "Et pourtant, à Wall Street, le Dow Jones vient d'enchaîner sept hausses d'affilée.",
     scr("4"),
     [{"type": "screen_duo",
       "a": {"kicker": "DOW JONES · MER. 2/12", "value_to": 0.63, "decimals": 2, "prefix": "+", "suffix": " %", "color": "green",
             "desc": "7e hausse d'affilée · 51 257 pts"},
       "b_at_word": w(t, "sept"),
       "b": {"kicker": "BITCOIN · JEU. 3/12", "value_to": 6, "decimals": 0, "prefix": "−", "suffix": " %", "color": "red",
             "desc": f"{XTB} · {INV}"}}])

t = "Alors, qui fait plonger le bitcoin ?"
beat(t, "Alors... qui fait plonger le bitcoin ?",
     clip("5"),
     [{"type": "bigtitle", "lines": ["QUI FAIT PLONGER", "LE BITCOIN ?"], "at_word": 1}])

t = "Ce plongeon, je le suis en direct sur mon Telegram. Lien en bio."
beat(t, t, clip("6"),
     [{"type": "phone", "mode": "mini", "img": "tg_38e4f34b.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Le coupable, c'est la Fed, la banque centrale américaine."
beat(t, "Le coupable, c'est la Fède, la banque centrale américaine.",
     clip("7"),
     [{"type": "bigtitle", "lines": ["LE COUPABLE :", "LA FED"], "at_word": w(t, "Fed")}])

t = "Le 9 décembre, elle devrait remonter ses taux. Probabilité : plus de 90 %."
beat(t, "Le neuf décembre, elle devrait remonter ses taux... Probabilité : plus de quatre-vingt-dix pour cent.",
     scr("8"),
     [{"type": "screen_counter", "kicker": "HAUSSE DE TAUX DE LA FED LE 9 DÉC. ?", "value_from": 0, "value_to": 91, "decimals": 0,
       "prefix": "", "suffix": " %", "color": "gold", "pill": "+0,25 POINT ATTENDU · CME FEDWATCH",
       "desc": f"{XTB} (91 %) · {INV} (96 %)"}])

t = "Pourquoi ? L'inflation américaine résiste, et l'emploi tient bon."
beat(t, "Pourquoi ? L'inflation américaine résiste... et l'emploi tient bon.",
     clip("9"),
     [{"type": "news", "at_word": 1, "left": "ÉTATS-UNIS · FED", "right": "3 DÉC.", "tag": "TAUX",
       "headline": "Plusieurs membres de la Fed s'inquiètent d'une inflation persistante, l'emploi reste solide",
       "highlight": "inflation persistante", "sub": f"{INV} · {XTB}"}])

t = "Or quand les taux montent, l'argent fuit les placements les plus risqués."
beat(t, t, clip("10"),
     [{"type": "bigtitle", "lines": ["L'ARGENT FUIT", "LE RISQUE"], "at_word": w(t, "fuit")},
      {"type": "source", "text": INV}])

t = "Le taux américain à 10 ans dépasse 5 %. Et le dollar est au plus haut depuis 21 mois."
beat(t, "Le taux américain à dix ans dépasse cinq pour cent... Et le dollar est au plus haut depuis vingt et un mois.",
     scr("11"),
     [{"type": "screen_duo",
       "a": {"kicker": "TAUX US À 10 ANS", "value_to": 5.07, "decimals": 2, "prefix": "≈ ", "suffix": " %", "color": "red",
             "desc": "2e séance au-dessus de 5 %"},
       "b_at_word": w(t, "dollar"),
       "b": {"kicker": "INDICE DOLLAR (DXY)", "value_to": 105, "decimals": 0, "prefix": "", "suffix": "", "color": "gold",
             "desc": f"Plus haut depuis 21 mois · {XTB}"}}])

t = "Le précédent fait froid dans le dos : pendant les hausses de taux de 2022, le bitcoin avait perdu jusqu'à 68 %."
beat(t, "Le précédent fait froid dans le dos... pendant les hausses de taux de deux mille vingt-deux, le bitcoin avait perdu jusqu'à soixante-huit pour cent.",
     scr("12"),
     [{"type": "screen_counter", "kicker": "BITCOIN · CYCLE DE HAUSSES 2022-2023", "value_from": 0, "value_to": 68, "decimals": 0,
       "prefix": "−", "suffix": " %", "color": "red", "pill": "DU SOMMET AU PLUS BAS",
       "desc": INV}])

t = "Autre nuage : un Congrès à majorité démocrate en 2027, jugé moins favorable aux cryptos."
beat(t, "Autre nuage... un Congrès à majorité démocrate en deux mille vingt-sept, jugé moins favorable aux cryptos.",
     clip("13"),
     [{"type": "bigtitle", "lines": ["CONGRÈS 2027", "MOINS FAVORABLE ?"], "at_word": w(t, "Congrès")},
      {"type": "source", "text": INV}])

t = "Prochains rendez-vous : demain, l'emploi américain. Puis le 9 décembre, la Fed."
beat(t, "Prochains rendez-vous : demain, l'emploi américain... Puis le neuf décembre, la Fède.",
     clip("14"),
     [{"type": "date", "text": "VEN. 4/12 : EMPLOI US · MER. 9/12 : DÉCISION DE LA FED", "at_word": 0}])

t = "Et toi : simple tempête, ou changement d'époque pour le bitcoin ? Dis-le en commentaire."
beat(t, "Et toi... simple tempête, ou changement d'époque pour le bitcoin ? Dis-le en commentaire.",
     clip("15"),
     [{"type": "bigtitle", "lines": ["SIMPLE TEMPÊTE", "OU NOUVELLE ÈRE ?"], "at_word": 3}])

t = ("Mercredi prochain, la Fed tranche. Et ce soir-là, l'analyse tombe d'abord sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de 22 000 personnes y sont déjà. Le lien est en bio.")
say = ("Mercredi prochain, la Fède tranche... Et ce soir-là, l'analyse tombe d'abord sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, "
       "mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de vingt-deux mille personnes y sont déjà... Le lien est en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Décision de la Fed : l'analyse est en ligne", "imgs": ["tg_4b2fa9a8.jpg", "tg_38e4f34b.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "3 décembre 2026", "brand": "Invest Family Fr", "hook_type": "bignum",
        "hook_formula": "chiffre choc", "cta_angle": "Mercredi la Fed tranche : l'analyse tombe d'abord sur Telegram",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad",
                  "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://fr.investing.com/news/cryptocurrency-news/le-bitcoin-chute-a-56-000-sous-la-pression-des-craintes-de-hausse-des-taux-3721148",
                    "https://www.xtb.com/fr/analyses-marches/bitcoin-chute-dollar-nfp-ouverture-03-12-2026",
                    "https://www.kucoin.com/fr/news/articles/crypto-daily-market-report-december-3-2026",
                    "https://fr.tradingeconomics.com/btcusd:cur/news/525542",
                    "https://www.boursorama.com/bourse/actualites/l-europe-sur-de-faibles-variations-nvidia-et-la-fed-temperent-l-optimisme-e3886832759d33c3b18be56f0c58754f"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "car.")
