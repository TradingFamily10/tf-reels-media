import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep79_openai_nuit'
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

INV = "Investing.com · 4 déc. 2026"
RT = "Reuters · 4 déc. 2026"
BO = "Boursorama · 3 déc. 2026"
SX = "Saxo · 4 déc. 2026"
BB = "Bloomberg · 4 déc. 2026"

t = "Les contrats Nasdaq perdent 1,6 % cette nuit. Et pourtant, Wall Street avait fini dans le vert."
beat(t, "Les contrats Nasdaq perdent plus d'un pour cent et demi cette nuit... Et pourtant, Wall Street avait fini dans le vert.",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "pourtant"))]},
     [{"type": "date", "text": "VENDREDI 4 DÉCEMBRE 2026 · AVANT L'OUVERTURE", "until_beat": 0},
      {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["NASDAQ −1,6 %", "CETTE NUIT", "LA TECH SE RETOURNE"]}])

t = "Hier soir, AMD et Micron grimpaient même de plus de 5 %."
beat(t, "Hier soir, A.M.D. et Micron grimpaient même de plus de cinq pour cent.",
     scr("1"),
     [{"type": "tickers", "title": "CLÔTURE WALL STREET · JEU. 3/12", "rows": [
        {"name": "Nasdaq", "pct": "+0,34 %", "at_word": 0, "up": True},
        {"name": "AMD", "pct": "+7,1 %", "at_word": w(t, "AMD"), "key": "AMD", "up": True},
        {"name": "Micron", "pct": "+5,7 %", "at_word": w(t, "Micron"), "key": "MU", "up": True}]},
      {"type": "source", "text": f"{BO} · {SX}"}])

t = "Puis, en pleine nuit, tout s'est retourné."
beat(t, "Puis, en pleine nuit... tout s'est retourné.",
     scr("2"),
     [{"type": "screen_counter", "kicker": "NASDAQ 100 · CETTE NUIT", "value_from": 27657, "value_to": 27216,
       "decimals": 0, "prefix": "", "suffix": " PTS", "color": "red", "pill": "−1,6 % EN QUELQUES HEURES", "desc": INV}])

t = "Après la clôture, Nvidia recule de près de 3 %. Anthropic aussi."
beat(t, "Après la clôture, Nvidia recule de près de trois pour cent... Anthropic aussi.",
     clip("3"),
     [{"type": "tickers", "title": "APRÈS LA CLÔTURE · JEU. 3/12", "rows": [
        {"name": "Nvidia", "pct": "≈ −3 %", "at_word": w(t, "Nvidia"), "key": "NVDA"},
        {"name": "Anthropic", "pct": "−2,3 %", "at_word": w(t, "Anthropic"), "key": "ANT"}]},
      {"type": "source", "text": INV}])

t = "Alors, qui a fait trembler toute la tech en une seule nuit ?"
beat(t, "Alors... qui a fait trembler toute la tech en une seule nuit ?",
     clip("4"),
     [{"type": "bigtitle", "lines": ["QUI A FAIT", "TREMBLER LA TECH ?"], "at_word": 1}])

t = "Ce retournement, je le suis en direct sur mon Telegram. Lien en bio."
beat(t, "Ce retournement, je le suis en direct sur mon Telegram. Lien en bio.",
     clip("5"),
     [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Le coupable, c'est OpenAI, le créateur de ChatGPT."
beat(t, "Le coupable... c'est OpenAI, le créateur de Tchatte G.P.T.",
     clip("6"),
     [{"type": "news", "at_word": 0, "left": "ÉTATS-UNIS · INTELLIGENCE ARTIFICIELLE", "right": "3 DÉC.", "tag": "WSJ",
       "headline": "OpenAI en retard sur ses objectifs de chiffre d'affaires du 4e trimestre",
       "highlight": "en retard", "sub": f"Wall Street Journal via {INV} · {BB}"}])

t = "Selon le Wall Street Journal, ses revenus plafonnent à 50 milliards de dollars par an."
beat(t, "Selon le Wall Street Journal, ses revenus plafonnent à cinquante milliards de dollars par an.",
     scr("7"),
     [{"type": "screen_counter", "kicker": "REVENUS ANNUELS D'OPENAI", "value_from": 0, "value_to": 50,
       "decimals": 0, "prefix": "", "suffix": " MD$", "color": "gold", "pill": "FIN NOV. · ≈ STABLE DEPUIS 2 MOIS", "desc": f"WSJ via {INV}"}])

t = "C'est près de 20 % sous son propre objectif interne."
beat(t, "C'est près de vingt pour cent sous son propre objectif interne.",
     scr("8"),
     [{"type": "screen_counter", "kicker": "ÉCART À L'OBJECTIF", "value_from": 0, "value_to": 20,
       "decimals": 0, "prefix": "≈ −", "suffix": " %", "color": "red", "pill": "SOUS L'OBJECTIF INTERNE", "desc": f"WSJ via {INV}"}])

t = "En cause : un dernier modèle boudé, et Anthropic qui lui prend des clients."
beat(t, "En cause : un dernier modèle boudé... et Anthropic, qui lui prend des clients.",
     clip("9"),
     [{"type": "stock", "key": "ANT", "name": "Anthropic", "sub": "Le rival qui gagne du terrain", "pct": "+8,3 % jeudi", "up": True,
       "y": 380, "at_word": w(t, "Anthropic")},
      {"type": "source", "text": f"WSJ via {INV}"}])

t = "Or OpenAI s'est engagé sur environ 750 milliards de dollars de calcul d'ici 2030."
beat(t, "Or OpenAI s'est engagé sur environ sept cent cinquante milliards de dollars de calcul d'ici deux mille trente.",
     scr("10"),
     [{"type": "screen_counter", "kicker": "CALCUL PROMIS D'ICI 2030", "value_from": 0, "value_to": 750,
       "decimals": 0, "prefix": "", "suffix": " Md$", "color": "gold", "pill": "≈ 15 FOIS SES REVENUS ANNUELS", "desc": f"WSJ via {INV}"}])

t = "Des milliards qui font tourner Nvidia, AMD, Oracle ou CoreWeave. Si les revenus calent, toute la chaîne tremble."
beat(t, "Des milliards qui font tourner Nvidia, A.M.D., Oracle ou CoreWeave... Si les revenus calent, toute la chaîne tremble.",
     scr("11"),
     [{"type": "screen_logos", "kicker": "QUI FOURNIT OPENAI", "value_from": 0, "value_to": 4, "decimals": 0, "prefix": "",
       "suffix": " GÉANTS", "color": "gold", "pill": "TOUTE LA CHAÎNE DE L'I.A. EXPOSÉE", "keys": ["NVDA", "AMD", "ORCL", "CRWV"],
       "desc": "Nvidia · AMD · Oracle · CoreWeave"}])

t = "Et le dollar grimpe au plus haut depuis mars 2025 : pour toi, un plein plus cher."
beat(t, "Et le dollar grimpe au plus haut depuis mars deux mille vingt-cinq... pour toi, un plein plus cher.",
     scr("12"),
     [{"type": "screen_counter", "kicker": "INDICE DOLLAR", "value_from": 103.9, "value_to": 105.11,
       "decimals": 2, "prefix": "", "suffix": "", "color": "green", "pill": "PLUS HAUT DEPUIS MARS 2025", "desc": f"{RT} · {SX}"}])

t = "Prochain test : aujourd'hui à 14 h 30, l'emploi américain. 90 000 créations de postes attendues."
beat(t, "Prochain test : aujourd'hui à quatorze heures trente, l'emploi américain... quatre-vingt-dix mille créations de postes attendues.",
     scr("13"),
     [{"type": "screen_counter", "kicker": "EMPLOI US · 14 H 30", "value_from": 0, "value_to": 90000,
       "decimals": 0, "prefix": "+", "suffix": "", "color": "gold", "pill": "NOVEMBRE · CHÔMAGE ATTENDU : 4,1 %", "desc": f"Consensus · {RT} · {BO}"}])

t = "Puis mercredi, la Fed, avec une hausse de taux quasi actée."
beat(t, "Puis mercredi, la Fède... avec une hausse de taux quasi actée.",
     clip("14"),
     [{"type": "date", "text": "AUJ. 14 H 30 : EMPLOI US · MER. 9/12 : FED", "at_word": 0},
      {"type": "source", "text": f"CME FedWatch · {RT} : hausse de 25 pb quasi actée, 10 % de chances pour 50 pb"}])

t = "Et toi : simple trou d'air, ou premier vrai doute sur l'I.A. ?"
beat(t, "Et toi... simple trou d'air, ou premier vrai doute sur l'I.A. ?",
     clip("15"),
     [{"type": "bigtitle", "lines": ["TROU D'AIR", "OU VRAI DOUTE ?"], "at_word": 1}])

t = ("Pendant que tu dors, les marchés bougent. Sur mon Telegram gratuit, tout est prêt au réveil : l'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées, mes opportunités en temps réel. Plus de 22 000 personnes y sont déjà. Le lien est en bio.")
say = ("Pendant que tu dors, les marchés bougent. Sur mon Telegram gratuit, tout est prêt au réveil : l'actu géopolitique et financière décortiquée, "
       "mes analyses d'actions détaillées, mes opportunités en temps réel. Plus de vingt-deux mille personnes y sont déjà... Le lien est en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Nasdaq −1,6 % cette nuit : ce qui se passe", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "4 décembre 2026", "brand": "Invest Family Fr", "hook_type": "breaking",
        "hook_formula": "contre-intuitif", "cta_angle": "Pendant que tu dors, les marchés bougent : tout au réveil sur Telegram",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad",
                  "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://in.investing.com/news/stock-market-news/us-stock-futures-flat-amid-cybersecurity-rate-hike-risks-payrolls-awaited-5739242",
                    "https://uk.investing.com/news/stock-market-news/openai-falls-short-of-q4-revenue-targets-amid-gpt62-slowdown-wsj-5017825",
                    "https://www.aol.com/articles/asian-shares-rise-tech-rally-021848000.html",
                    "https://www.investing.com/news/economy-news/asian-shares-rise-on-tech-rally-bitcoin-extends-fall-on-encryption-fear-5065978",
                    "https://www.boursorama.com/bourse/actualites/wall-street-cloture-en-ordre-disperse-avant-l-emploi-americain-4c98462c6b16d0af5568cd19a5fb3cc9",
                    "https://www.home.saxo/en-sg/content/articles/macro/asia-market-quick-take--4-december-2026-04122026",
                    "https://www.swissinfo.ch/eng/stocks-pare-gains,-nasdaq-futures-dip-on-openai:-markets-wrap/92485213"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "car.", sum(len(b["say"].split()) for b in B), "mots")
