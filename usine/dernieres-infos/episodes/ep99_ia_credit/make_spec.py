import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
from beats import B as T
EP = 'ep99_ia_credit'; D = f'/home/claude/kit/episodes/{EP}'
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = json.load(open(f'{D}/cx.json')) if os.path.exists(f'{D}/cx.json') else {}
SS = json.load(open(f'{D}/ss.json')) if os.path.exists(f'{D}/ss.json') else {}
def clip(n):
    return {"clip": f"b{n}.mp4", "ss": SS.get(n, 1), "cx": CX.get(n, 0.5)}
def scr(n): return {"screen": True, "under": clip(n)}
FAC = "The Factum · 10 déc. 2026"; MKS = "MarketScreener · 10 déc. 2026"; W247 = "24/7 Wall St. · 10 déc. 2026"
ROL = "Rolling Out · 10 déc. 2026"; CPD = "Coinpedia · 10 déc. 2026"; STN = "Sell the News (Bloomberg) · 10 déc. 2026"
B = []
def beat(i, bg, ov, **kw):
    t, s = T[i]
    if i == 10: t = "Nvidia l'a senti : −12 % en cinq séances."
    b = {"text": t, "say": s, "bg": bg, "overlays": ov}; b.update(kw); B.append(b); return t
t = T[0][0]
beat(0, {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "Et"))]}, [
 {"type": "date", "text": "JEUDI 10 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
 {"type": "news", "at_word": 0, "left": "VIRGINIE-OCCIDENTALE", "right": "MER. 9 DÉC.", "tag": "IA · CHANTIER À L'ARRÊT",
  "headline": "Nscale met en pause le chantier du campus IA prévu pour Anthropic", "highlight": "met en pause",
  "sub": f"{MKS} · {FAC}"}])
t = T[1][0]
beat(1, clip("1"), [{"type": "stock", "key": "ANT", "name": "Anthropic", "sub": "client principal · 45 Md$ sur 6 ans", "size": "big", "y": 1480, "at_word": w(t, "Anthropic")},
 {"type": "source", "text": f"{MKS} · {FAC}"}])
t = T[2][0]
beat(2, clip("2"), [{"type": "bigtitle", "lines": ["FINANCEMENT", "PAS BOUCLÉ"], "at_word": w(t, "financement")},
 {"type": "source", "text": f"{MKS} · {W247}"}])
t = T[3][0]
beat(3, clip("3"), [{"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "garantie de crédit : toujours pas signée", "y": 1480, "at_word": w(t, "Nvidia")},
 {"type": "source", "text": f"{FAC} · {W247}"}])
t = T[4][0]
beat(4, scr("4"), [{"type": "screen_counter", "kicker": "RACHAT ABANDONNÉ PAR NSCALE", "value_from": 0, "value_to": 1.65, "decimals": 2,
  "prefix": "", "suffix": " Md$", "color": "red", "pill": "EMBAUCHES GELÉES · FACTURES EN RETARD", "desc": f"{FAC} · {W247}"}])
t = T[5][0]
beat(5, scr("5"), [{"type": "tickers", "title": "WALL STREET · AVANT L'OUVERTURE · JEU. 10/12", "rows": [
  {"name": "Nasdaq 100", "key": "NDAQ", "pct": "−1,1 %", "at_word": w(t, "Nasdaq"), "up": False},
  {"name": "S&P 500", "pct": "−0,7 %", "at_word": w(t, "recule"), "up": False},
  {"name": "Dow Jones", "pct": "−0,8 %", "at_word": w(t, "avant"), "up": False}]},
 {"type": "source", "text": f"{CPD} · {ROL}"}])
t = T[6][0]
beat(6, clip("6"), [{"type": "bigtitle", "lines": ["UN SEUL CHANTIER…", "TOUTE LA TECH ?"], "at_word": w(t, "pourquoi")}])
t = T[7][0]
beat(7, clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[8][0]
beat(8, clip("8"), [{"type": "bigtitle", "lines": ["L'IA", "À CRÉDIT"], "at_word": w(t, "crédit")},
 {"type": "source", "text": f"{CPD} · {W247}"}])
t = T[9][0]
beat(9, scr("9"), [{"type": "screen_duo",
  "a": {"kicker": "FED · DEPUIS MERCREDI", "value_to": 4.25, "decimals": 2, "prefix": "4 – ", "suffix": " %", "color": "gold", "desc": "+0,25 point, 2e hausse de 2026"},
  "b_at_word": w(t, "taux", 1),
  "b": {"kicker": "TAUX US À 10 ANS", "value_to": 4.94, "decimals": 2, "prefix": "", "suffix": " %", "color": "red", "desc": f"{ROL} · {STN}"}}])
t = T[10][0]
beat(10, scr("10"), [{"type": "screen_duo",
  "a": {"kicker": "NVIDIA · CLÔTURE MER. 2/12", "value_to": 151.72, "decimals": 2, "prefix": "", "suffix": " $", "color": "gold", "desc": "Yahoo Finance", "logo": "NVDA"},
  "b_at_word": w(t, "−12"),
  "b": {"kicker": "NVIDIA · CLÔTURE MER. 9/12", "value_to": 132.82, "decimals": 2, "prefix": "", "suffix": " $", "color": "red", "desc": f"−12,5 % sur 5 séances · {MKS} · {W247}", "logo": "NVDA"}}])
t = T[11][0]
beat(11, clip("11"), [{"type": "bigtitle", "lines": ["REPRISE ESPÉRÉE", "DÉBUT 2027"], "at_word": w(t, "trimestre")},
 {"type": "source", "text": f"{MKS} · {FAC} · {W247}"}])
t = T[12][0]
beat(12, clip("12"), [{"type": "stock", "key": "ANT", "name": "Anthropic", "sub": "peut se retirer en cas de retard de livraison", "y": 1480, "at_word": w(t, "Anthropic")},
 {"type": "source", "text": f"{MKS} · {FAC}"}])
t = T[13][0]
beat(13, scr("13"), [{"type": "screen_logos", "kicker": "CONTRATS NASDAQ 100 · CE JEUDI", "value_from": 0, "value_to": -1.1, "decimals": 1, "suffix": " %", "color": "red",
  "pill": "LES GÉANTS DE L'IA DE TES ETF", "keys": ["NVDA", "MSFT", "META", "GOOGL", "AMZN"], "desc": f"Nvidia · Microsoft · Meta · Alphabet · Amazon · {CPD} · {ROL}"}])
t = T[14][0]
beat(14, scr("14"), [{"type": "screen_counter", "kicker": "INFLATION US · NOVEMBRE · ATTENDUE", "value_from": 0, "value_to": 3.7, "decimals": 1,
  "prefix": "", "suffix": " %", "color": "gold", "pill": "PUBLIÉE JEUDI 10/12 À 14 H 30", "desc": f"{ROL} · {CPD}"}])
t = T[15][0]
beat(15, clip("15"), [{"type": "bigtitle", "lines": ["TROU D'AIR…", "OU 1RE FISSURE ?"], "at_word": w(t, "trou")}])
t = T[16][0]
beat(16, {"blur_prev": True}, [{"type": "cta_telegram", "notif": "IA : le chantier d'Anthropic à l'arrêt, ce que ça change", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
  "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}], cta="long",
  endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
spec = {"id": EP, "date_label": "10 décembre 2026", "brand": "Invest Family Fr", "hook_type": "headline", "hook_formula": "chiffre choc",
        "cta_angle": "Les milliards de l'IA bougent la nuit : je les suis à la trace sur Telegram", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://www.marketscreener.com/quote/stock/ANTHROPIC-PBC-209670355/news/Nscale-suspends-construction-of-Anthropic-computing-campus-over-lack-of-secured-financing-54917701/",
                    "https://thefactum.ai/articles/e6e1b05f-1bc5-4397-b7da-53304484f50f",
                    "https://247wallst.com/investing/2026/12/10/elon-musk-issues-grave-warning-about-financing-after-nscale-pauses-a-crucial-west-virginia-data-center-for-anthropic/",
                    "https://rollingout.com/2026/12/10/stock-market-today-today-cpi-fed-hike/",
                    "https://coinpedia.org/crypto-live-news/stock-market-today-wall-street-futures-fall-ahead-of-key-cpi-report/",
                    "https://sellthenews.org/live/timemachine/2026-12-10",
                    "https://www.boursorama.com/bourse/actualites/l-europe-au-ralenti-apres-la-fed-93b38bb13d75ef491ebfa8dc7127d2e8"],
        "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats", sum(len(b["say"].split()) for b in B))
