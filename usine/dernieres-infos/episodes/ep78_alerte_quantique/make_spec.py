import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep78_alerte_quantique'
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

INV = "Investing.com · 3 déc. 2026"
SA = "StockAnalysis · 3 déc. 2026"
RT = "Reuters · 3 déc. 2026"
TP = "TokenPost · 3 déc. 2026"
ST = "Stocktwits · 3 déc. 2026"

# 0 — accroche headline, formule « coupable inattendu »
t = "Le bitcoin chute de 10 % en une nuit. Et ce n'est pas la Fed."
beat(t, "Le bitcoin chute de dix pour cent en une nuit... Et ce n'est pas la Fède.",
     clip("0"),
     [{"type": "date", "text": "JEUDI 3 DÉCEMBRE 2026 · AVANT WALL STREET", "until_beat": 1},
      {"type": "news", "at_word": 0, "left": "ÉTATS-UNIS · CYBERSÉCURITÉ", "right": "2 DÉC.", "tag": "ALERTE",
       "headline": "La NSA et 8 géants de la tech appellent à changer de chiffrement au plus vite",
       "highlight": "changer de chiffrement", "sub": f"{INV} · {SA}"}])

t = "Et ce n'est pas le pire : il est passé sous les 54 000 dollars, plus bas depuis plus de deux ans."
beat(t, "Et ce n'est pas le pire... il est passé sous les cinquante-quatre mille dollars, son plus bas depuis plus de deux ans.",
     scr("1"),
     [{"type": "screen_counter", "kicker": "BITCOIN · JEU. 3/12 · 11 H 28", "value_from": 59500, "value_to": 53540, "decimals": 0,
       "prefix": "", "suffix": " $", "color": "red", "pill": "PLUS BAS DEPUIS PLUS DE 2 ANS", "logo": "BTC",
       "desc": f"{SA} · {INV}"}])

t = "Avant Wall Street, les valeurs crypto décrochent : Strategy et Coinbase en tête."
beat(t, "Avant Wall Street, les valeurs crypto décrochent... Strategy et Coinbase en tête.",
     clip("2"),
     [{"type": "tickers", "title": "AVANT-BOURSE · JEU. 3/12", "rows": [
        {"name": "Bitcoin", "pct": "−10 %", "at_word": 0, "key": "BTC"},
        {"name": "Strategy", "pct": "−14 %", "at_word": 2, "key": "MSTR"},
        {"name": "Coinbase", "pct": "−10 %", "at_word": 4, "key": "COIN"}]},
      {"type": "source", "text": f"{SA} · {RT}"}])

t = "Mais au même moment, la cybersécurité s'envole : Cloudflare, Palo Alto, CrowdStrike."
beat(t, "Mais au même moment, la cybersécurité s'envole... Cloudflare, Palo Alto, CrowdStrike.",
     scr("3"),
     [{"type": "tickers", "title": "CYBERSÉCURITÉ", "rows": [
        {"name": "Cloudflare", "pct": "+9 %", "at_word": 1, "key": "NET", "up": True},
        {"name": "Palo Alto", "pct": "+8 %", "at_word": 3, "key": "PANW", "up": True},
        {"name": "CrowdStrike", "pct": "+7 %", "at_word": 5, "key": "CRWD", "up": True},
        {"name": "Zscaler", "pct": "+7 %", "at_word": 7, "key": "ZS", "up": True}]},
      {"type": "source", "text": f"{SA} · {TP} · {ST}"}])

t = "Et l'informatique quantique aussi : IBM et D-Wave grimpent."
beat(t, "Et l'informatique quantique aussi... I.B.M. et Di-Ouève grimpent.",
     scr("4"),
     [{"type": "screen_duo",
       "a": {"kicker": "IBM · AVANT-BOURSE", "value_to": 4.6, "decimals": 1, "prefix": "+", "suffix": " %", "color": "green",
             "desc": RT, "logo": "IBM"},
       "b_at_word": w(t, "D-Wave"),
       "b": {"kicker": "D-WAVE · AVANT-BOURSE", "value_to": 8.7, "decimals": 1, "prefix": "+", "suffix": " %", "color": "green",
             "desc": f"{RT} · {INV}", "logo": "QBTS"}}])

t = "Alors, qu'est-ce qui relie tout ça ?"
beat(t, "Alors... qu'est-ce qui relie tout ça ?",
     clip("5"),
     [{"type": "bigtitle", "lines": ["QU'EST-CE QUI", "RELIE TOUT ÇA ?"], "at_word": 1}])

t = "Cette alerte, je la suis en direct sur mon Telegram. Lien en bio."
beat(t, t, clip("6"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Le coupable : une alerte de la NSA, l'agence américaine du renseignement."
beat(t, "Le coupable... une alerte de la N.S.A., l'agence américaine du renseignement.",
     clip("7"),
     [{"type": "bigtitle", "lines": ["LE COUPABLE :", "UNE ALERTE DE LA NSA"], "at_word": w(t, "alerte")},
      {"type": "source", "text": f"{SA} · {TP}"}])

t = "Mercredi soir, huit géants l'ont soutenue : Apple, Google, Microsoft, Amazon, Oracle, OpenAI, Anthropic et Cloudflare."
beat(t, "Mercredi soir, huit géants l'ont soutenue : Apple, Google, Microsoft, Amazon, Oracle, OpenAI, Anthropic et Cloudflare.",
     scr("8"),
     [{"type": "screen_logos", "kicker": "DÉCLARATION DU 2/12", "value_from": 0, "value_to": 8, "decimals": 0,
       "prefix": "", "suffix": " GÉANTS", "color": "gold", "pill": "SOUTIEN À LA CONSIGNE DU GOUVERNEMENT US",
       "keys": ["AAPL", "GOOGL", "MSFT", "AMZN", "ORCL", "ANT", "NET"],
       "desc": f"{SA} · {INV} · {ST}"}])

t = "Leur message : passer au plus vite à un chiffrement capable de résister aux ordinateurs quantiques."
beat(t, "Leur message... passer au plus vite à un chiffrement capable de résister aux ordinateurs quantiques.",
     clip("9"),
     [{"type": "bigtitle", "lines": ["CHIFFREMENT", "POST-QUANTIQUE"], "at_word": w(t, "chiffrement")},
      {"type": "source", "text": f"{SA} · {ST}"}])

t = "Pourquoi maintenant ? Le 30 novembre, Anthropic a révélé que son I.A. avait trouvé des failles dans deux de ces standards."
beat(t, "Pourquoi maintenant ? Le trente novembre, Anthropic a révélé que son I.A. avait trouvé des failles dans deux de ces standards.",
     clip("10"),
     [{"type": "news", "at_word": w(t, "Anthropic"), "left": "IA · CRYPTOGRAPHIE", "right": "30 NOV.", "tag": "FAILLES",
       "headline": "Des versions inédites de Claude ont trouvé des faiblesses dans deux standards post-quantiques",
       "highlight": "faiblesses dans deux standards", "sub": f"{INV} · {SA}"},
      {"type": "stock", "key": "ANT", "name": "Anthropic", "sub": "Société non cotée", "at_word": w(t, "Anthropic"), "y": 230}])

t = "Or le bitcoin repose justement sur un chiffrement à courbes elliptiques, celui qui est visé."
beat(t, "Or le bitcoin repose justement sur un chiffrement à courbes elliptiques... celui qui est visé.",
     clip("11"),
     [{"type": "stock", "key": "BTC", "name": "Bitcoin", "pct": "−10 %", "at_word": w(t, "bitcoin"), "y": 300},
      {"type": "bigtitle", "lines": ["LE BITCOIN", "DANS LA LIGNE DE MIRE"], "at_word": w(t, "courbes")},
      {"type": "source", "text": SA}])

t = "Mais Washington tempère : pas de menace immédiate et généralisée, selon les autorités."
beat(t, "Mais Washington tempère... pas de menace immédiate et généralisée, selon les autorités.",
     clip("12"),
     [{"type": "bigtitle", "lines": ["PAS DE MENACE", "IMMÉDIATE ?"], "at_word": w(t, "menace")},
      {"type": "source", "text": f"{TP} · {ST} · {SA}"}])

t = "Et la Fed n'arrange rien : les contrats sur le Dow Jones reculent."
beat(t, "Et la Fède n'arrange rien... les contrats sur le Dow Jones reculent.",
     scr("13"),
     [{"type": "screen_duo",
       "a": {"kicker": "CONTRATS DOW JONES · 11 H 31", "value_to": 0.55, "decimals": 2, "prefix": "−", "suffix": " %", "color": "red",
             "desc": "Nasdaq 100 : −0,41 %"},
       "b_at_word": w(t, "Fed"),
       "b": {"kicker": "HAUSSE DE TAUX DE LA FED", "value_to": 25, "decimals": 0, "prefix": "+", "suffix": " PB", "color": "gold",
             "desc": f"Largement intégrée pour la semaine prochaine · {RT}"}}])

t = "À 15 h 30, Wall Street ouvre. Demain, l'emploi américain. Mercredi, la Fed."
beat(t, "À quinze heures trente, Wall Street ouvre. Demain, l'emploi américain... Mercredi, la Fède.",
     clip("14"),
     [{"type": "date", "text": "15 H 30 : OUVERTURE · VEN. 4/12 : EMPLOI US · MER. 9/12 : FED", "at_word": 0}])

t = "Alors : simple coup de panique, ou vraie menace pour le bitcoin ?"
beat(t, "Alors... simple coup de panique, ou vraie menace pour le bitcoin ?",
     clip("15"),
     [{"type": "bigtitle", "lines": ["COUP DE PANIQUE", "OU VRAIE MENACE ?"], "at_word": 1}])

t = ("Une alerte comme celle-ci, je la décrypte en quelques minutes sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de 22 000 personnes y sont déjà. Le lien est en bio.")
say = ("Une alerte comme celle-ci, je la décrypte en quelques minutes sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, "
       "mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de vingt-deux mille personnes y sont déjà... Le lien est en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Alerte quantique : ce que ça change vraiment", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "3 décembre 2026", "brand": "Invest Family Fr", "hook_type": "headline",
        "hook_formula": "coupable inattendu", "cta_angle": "Une alerte comme celle-ci, je la décrypte en quelques minutes sur Telegram",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad",
                  "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://www.investing.com/news/stock-market-news/quantum-security-stocks-rally-as-crypto-shares-sink-on-encryption-warning-5063963",
                    "https://stockanalysis.com/news/bitcoin-sinks-cybersecurity-stocks-jump-big-tech-encryption/",
                    "https://www.investing.com/news/economy-news/wall-st-futures-fall-as-investors-await-huangs-senate-hearing-5063926",
                    "https://wkzo.com/2026/12/03/wall-st-futures-fall-as-investors-await-huangs-senate-hearing/",
                    "https://www.tokenpost.com/news/technology/67630",
                    "https://stocktwits.com/news-articles/markets/equity/cybersecurity-stocks-surge-as-apple-google-and-other-tech-giants-back-encryption-upgrades-amid-ai-threats/cN55nfjR9qt"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "car.")
