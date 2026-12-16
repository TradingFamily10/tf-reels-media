import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep112_dow_rouge'
D = f'/home/claude/kit/episodes/{EP}'
exec(open(f'{D}/beats_text.py').read())
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = json.load(open(f'{D}/cx.json')) if os.path.exists(f'{D}/cx.json') else {}
SS = json.load(open(f'{D}/ss.json')) if os.path.exists(f'{D}/ss.json') else {}
def clip(n): return {"clip": f"b{n}.mp4", "ss": SS.get(n, 1), "cx": CX.get(n, 0.5)}
def scr(n): return {"screen": True, "under": clip(n)}
def two(n, word, k=0): return {"shots": [clip(n), dict(clip(n + "b"), at_word=w(t, word, k))]}
B = []; it = iter(T)
def beat(bg, overlays, **kw):
    text, say = next(it); b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)
BO = "Reuters via Boursorama · 15 déc. 2026"; OF = "Option Finance · 15 déc. 2026"; YF = "Yahoo Finance · 15 déc. 2026"
NM = "Nouvelles du Monde · 16 déc. 2026"; IV = "Investing.com · 16 déc. 2026"; SP = "Spreadex · 15 déc. 2026"

t = T[0][0]
beat(two("0", "Dow"),
     [{"type": "date", "text": "MERCREDI 16 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 1},
      {"type": "news", "at_word": 0, "left": "WALL STREET", "right": "15 DÉC. 2026", "tag": "DOW JONES",
       "headline": "Le Dow Jones passe dans le rouge pour l'année 2026", "highlight": "dans le rouge",
       "sub": f"−786 points en une séance · {BO} · {YF}"}])
t = T[1][0]
beat(two("1", "pas"), [{"type": "bigtitle", "lines": ["LE COUPABLE ?", "PAS CELUI QU'ON CROIT"], "at_word": w(t, "coupable")}])
t = T[2][0]
beat(two("2", "Sa"),
     [{"type": "tickers", "title": "DOW JONES · MARDI 15 DÉC.", "rows": [
         {"name": "Clôture", "pct": "47 713 pts", "at_word": w(t, "Dow"), "up": False},
         {"name": "Sur la séance", "pct": "−1,62 %", "at_word": w(t, "perdu"), "up": False},
         {"name": "Baisses d'affilée", "pct": "5", "at_word": w(t, "cinquième"), "up": False}]},
      {"type": "source", "text": f"{BO} · {NM} · {OF}"}])
t = T[3][0]
beat(scr("3"),
     [{"type": "screen_duo",
       "a": {"kicker": "DOW JONES · 2026", "value_to": 0.7, "decimals": 1, "prefix": "−", "suffix": " %", "color": "red", "desc": "sur l'année au 15 déc."},
       "b_at_word": w(t, "14"),
       "b": {"kicker": "À SON SOMMET DE 2026", "value_to": 14, "decimals": 0, "prefix": "+", "suffix": " %", "color": "green", "desc": f"près de 14 % · record de clôture le 5 août · {BO} · {YF}"}}])
t = T[4][0]
beat(two("4", "secteurs"),
     [{"type": "tickers", "title": "WALL STREET · MARDI", "rows": [
         {"name": "S&P 500", "pct": "−1,30 %", "at_word": w(t, "S&P"), "up": False},
         {"name": "Nasdaq", "pct": "−0,87 %", "at_word": w(t, "lâche"), "up": False},
         {"name": "Secteurs en baisse", "pct": "11 / 11", "at_word": w(t, "secteurs"), "up": False}]},
      {"type": "source", "text": f"{BO} · {YF} · {NM}"}])
t = T[5][0]
beat(two("5", "chute"), [{"type": "bigtitle", "lines": ["QUI A DÉCLENCHÉ", "LA CHUTE ?"], "at_word": w(t, "qui")}])
t = T[6][0]
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[7][0]
beat(two("7", "prix"),
     [{"type": "news", "at_word": 0, "left": "ÉTATS-UNIS", "right": "15 DÉC. 2026", "tag": "INFLATION",
       "headline": "Les prix à la production de novembre plus forts que prévu", "highlight": "plus forts que prévu",
       "sub": f"indice PPI hors énergie et alimentation · {OF} · {YF}"}])
t = T[8][0]
beat(scr("8"),
     [{"type": "screen_counter", "kicker": "PRIX À LA PRODUCTION · USA", "value_from": 0, "value_to": 4.9, "decimals": 1,
       "prefix": "+", "suffix": " %", "color": "red", "pill": "SUR UN AN · HORS ÉNERGIE ET ALIMENTATION",
       "desc": f"novembre 2026, contre 4,7 % en octobre · {OF} · {YF}"}])
t = T[9][0]
beat(scr("9"),
     [{"type": "screen_counter", "kicker": "HAUSSE DES TAUX DE LA FED EN JANVIER", "value_from": 0, "value_to": 80, "decimals": 0,
       "prefix": "≈ ", "suffix": " %", "color": "gold", "pill": "PROBABILITÉ VUE PAR LES MARCHÉS",
       "desc": f"CME FedWatch · {IV} · {NM}"}])
t = T[10][0]
beat(two("10", "plus"),
     [{"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "plus bas depuis mai 2025", "size": "big", "y": 1480, "at_word": w(t, "Nvidia"), "pct": "−3,56 %", "up": False},
      {"type": "source", "text": f"clôture 119,22 $ · {YF} · {BO}"}])
t = T[11][0]
beat(two("11", "sauvé"),
     [{"type": "stock", "key": "ORCL", "name": "Oracle", "sub": "après ses résultats", "size": "big", "y": 1480, "at_word": w(t, "Oracle"), "pct": "+9,9 %", "up": True},
      {"type": "source", "text": f"{BO} · {OF}"}])
t = T[12][0]
beat(two("12", "avant"),
     [{"type": "bigtitle", "lines": ["TOKYO : PRÈS DE −2 %", "À L'OUVERTURE"], "at_word": w(t, "Tokyo")},
      {"type": "source", "text": f"Nikkei 225, quasi stable ensuite · {IV}"}])
t = T[13][0]
beat(two("13", "baisse"),
     [{"type": "bigtitle", "lines": ["TON ETF MONDE", "AUSSI CONCERNÉ"], "at_word": w(t, "ETF")}])
t = T[14][0]
beat(two("14", "Banque"),
     [{"type": "tickers", "title": "CETTE SEMAINE", "rows": [
         {"name": "BCE", "pct": "hausse attendue", "at_word": w(t, "BCE"), "up": False},
         {"name": "Banque d'Angleterre", "pct": "hausse attendue", "at_word": w(t, "Angleterre"), "up": False},
         {"name": "Banque du Japon", "pct": "hausse attendue", "at_word": w(t, "Japon"), "up": False}]},
      {"type": "source", "text": f"+0,25 point attendu pour chacune · {SP} · {IV}"}])
t = T[15][0]
beat(two("15", "début"), [{"type": "bigtitle", "lines": ["COUP DE FROID…", "OU VRAIE CORRECTION ?"], "at_word": w(t, "simple")}])
t = T[16][0]
beat({"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Wall Street dans le rouge : on décortique la suite ensemble", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "REJOINS LA FAMILLE"}],
     cta="long", endcard={"duration": 1.8, "button": "REJOINS LA FAMILLE", "small": "Telegram gratuit · lien en bio"})
spec = {"id": EP, "date_label": "16 décembre 2026", "brand": "Invest Family Fr", "hook_type": "headline", "hook_formula": "coupable inattendu",
        "cta_angle": "Un indice qui efface un an en cinq séances, ça ne se subit pas : ça s'anticipe", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://www.boursorama.com/bourse/actualites/le-s-p-500-recule-de-plus-de-1-le-dow-jones-passe-dans-le-rouge-pour-l-annee-2026-34475e2115f6eb4dd92e7f2c92ec239a",
                    "https://finance.yahoo.com/markets/live/stock-market-today-dow-erases-2026-gains-sp-500-and-nasdaq-sink-as-nvidia-stock-falls-fed-angst-grips-markets-213218523.html",
                    "https://www.optionfinance.fr/info-financiere-en-continu/d/2026-12-15-wall-street-les-bonnes-nouvelles-doracle-eclipsees-par-linflation.html",
                    "https://www.nouvelles-du-monde.com/le-dow-jones-perd-162-et-bascule-dans-le-rouge-pour-2026/",
                    "https://fr.investing.com/news/stock-market-news/les-marches-actions-asiatiques-reculent-sous-la-pression-de-lia-et-de-la-fed-3737690",
                    "https://www.spreadex.com/financials/news-analysis/spreadex-market-update/15-12-2026"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats OK")
