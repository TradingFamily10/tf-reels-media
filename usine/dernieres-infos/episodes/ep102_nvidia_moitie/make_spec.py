import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
from beats import B as T
EP = 'ep102_nvidia_moitie'; D = f'/home/claude/kit/episodes/{EP}'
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
INV = "Investing.com · 11 déc. 2026"; TT = "Trending Topics · 11 déc. 2026"; ING = "Ingefii · 26 nov. 2026"
EN = "Euronews (AFP) · 11 déc. 2026"; YF = "Yahoo Finance · 11 déc. 2026"; ZB = "Zonebourse (Boursorama) · 11 déc. 2026"
B = []
def beat(i, bg, ov, **kw):
    t, s = T[i]; b = {"text": t, "say": s, "bg": bg, "overlays": ov}; b.update(kw); B.append(b); return t
t = T[0][0]
beat(0, {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "Presque"))]}, [
 {"type": "date", "text": "VENDREDI 11 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
 {"type": "hook_bignum", "value_to": 47, "prefix": "−", "suffix": " %", "unit": "DEPUIS LE RECORD D'OCTOBRE",
  "label": "Nvidia · clôture du 10 déc.", "logos": ["NVDA", "NVDA", "NVDA", "NVDA"], "reveal_at_word": w(t, "Presque"), "count_dur": 1.0}])
t = T[1][0]
beat(1, scr("1"), [{"type": "screen_duo",
  "a": {"kicker": "RECORD · 6 OCT.", "value_to": 239, "decimals": 0, "prefix": "", "suffix": " $", "color": "gold", "desc": f"239,24 $ · {TT} · {ING}"},
  "b_at_word": w(t, "Jeudi"),
  "b": {"kicker": "CLÔTURE · JEU. 10 DÉC.", "value_to": 125.57, "decimals": 2, "prefix": "", "suffix": " $", "color": "red", "desc": f"−47,5 % (calcul) · {INV} · {TT}"}}])
t = T[2][0]
beat(2, clip("2"), [{"type": "ticket", "at_word": 0, "title": "WALL STREET · JEU. 10/12", "subtitle": "À la clôture",
  "rows": [["Nvidia", "−5,46 %", "NVDA"], ["Nasdaq", "−3,03 %", "NDAQ"], ["S&P 500", "−2,91 %"]], "total": ["Dow Jones", "−3,13 %"]},
 {"type": "source", "text": f"{INV} · {EN} · {YF}"}])
t = T[3][0]
beat(3, scr("3"), [{"type": "screen_counter", "kicker": "NVIDIA · PLUS BAS 52 SEM.", "value_from": 160, "value_to": 124.5, "decimals": 2,
  "prefix": "", "suffix": " $", "color": "red", "pill": "À MOINS DE 1 %", "desc": f"Clôture 125,57 $ · {INV} · plus bas depuis mai 2025 selon Everhint"}])
t = T[4][0]
beat(4, clip("4"), [{"type": "news", "at_word": 0, "left": "SANTA CLARA", "right": "23 NOV.", "tag": "LE GRAND RETOUR",
  "headline": "Jensen Huang réintégré : Nvidia bondit de 31,5 % à 165 $ en une séance", "highlight": "bondit de 31,5 %",
  "sub": f"{ING} · {TT}"}])
t = T[5][0]
beat(5, scr("5"), [{"type": "screen_counter", "kicker": "EFFACÉS DEPUIS LE 23 NOV.", "value_from": 0, "value_to": 952, "decimals": 0,
  "prefix": "", "suffix": " Md$", "color": "red", "pill": "LE REBOND EST EFFACÉ", "desc": f"Bloomberg (10 déc.) · ≈ 1 000 Md$ et −24 % selon {TT}"}])
t = T[6][0]
beat(6, clip("6"), [{"type": "bigtitle", "lines": ["QUI FAIT TOMBER", "LE GÉANT DE L'IA ?"], "at_word": w(t, "qui")}])
t = T[7][0]
beat(7, clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[8][0]
beat(8, clip("8"), [{"type": "news", "at_word": 0, "left": "COUPABLE N°1", "right": "DÉCEMBRE 2026", "tag": "SES COMPTES",
  "headline": "Rapport trimestriel en retard : SEC, Justice et Commerce enquêtent", "highlight": "en retard",
  "sub": f"Faiblesses de contrôle interne · {INV} · {TT}"}])
t = T[9][0]
beat(9, clip("9"), [{"type": "news", "at_word": 0, "left": "COUPABLE N°2", "right": "10-11 DÉC.", "tag": "L'ARGENT DE L'IA",
  "headline": "Nscale met en pause un data center géant, faute de financement", "highlight": "faute de financement",
  "sub": f"{ZB} · {INV}"}])
t = T[10][0]
beat(10, scr("10"), [{"type": "screen_counter", "kicker": "COUPABLE N°3 · LA FED", "value_from": 4, "value_to": 4.25, "decimals": 2,
  "prefix": "", "suffix": " %", "color": "red", "pill": "+2 HAUSSES PRÉVUES EN 2027", "desc": f"Hausse du mer. 9 déc. : 4-4,25 % · {EN} · {TT}"}])
t = T[11][0]
beat(11, clip("11"), [{"type": "tickers", "title": "NVIDIA · CLÔTURE DU 10/12", "rows": [
  {"key": "NVDA", "name": "Sur 1 semaine", "pct": "−9,5 %", "at_word": 0},
  {"key": "NVDA", "name": "Sur 1 mois", "pct": "−27,7 %", "at_word": w(t, "lourd")},
  {"key": "NVDA", "name": "Sur 3 mois", "pct": "−42,5 %", "at_word": w(t, "Monde")}]},
 {"type": "source", "text": INV}])
t = T[12][0]
beat(12, clip("12"), [{"type": "bigtitle", "lines": ["WALL STREET", "OUVRE À 15 H 30"], "at_word": w(t, "Wall")},
 {"type": "source", "text": f"Contrats Nasdaq 100 ≈ −1 % ce matin · {YF}"}])
t = T[13][0]
beat(13, clip("13"), [{"type": "bigtitle", "lines": ["SIMPLE PURGE…", "OU FIN DE RÈGNE ?"], "at_word": w(t, "purge")}])
t = T[14][0]
beat(14, {"blur_prev": True}, [{"type": "cta_telegram", "notif": "Nvidia −47 % : ce qui se passe vraiment", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
  "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}], cta="long",
  endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
spec = {"id": EP, "date_label": "11 décembre 2026", "brand": "Invest Family Fr", "hook_type": "bignum", "hook_formula": "question directe",
        "cta_angle": "Pendant que le marché panique, sur mon Telegram on garde la tête froide", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://fr.investing.com/news/stock-market-news/nvidia-a-125---warrenai-voit-une-grosse-decote-mais-le-graphique-reste-baissier-3733037",
                    "https://www.trendingtopics.eu/nvidia-losses-since-huang-return/",
                    "https://ingefii.fr/action-nvidia/",
                    "https://fr.euronews.com/2026/12/11/bourses-mondiales-en-chute-europe-et-valeurs-ia-reculent-brent-perd-5",
                    "https://finance.yahoo.com/markets/live/stock-market-today-friday-december-11-dow-sp-500-nasdaq-091820304.html",
                    "https://www.boursorama.com/bourse/actualites/paris-replonge-dans-le-sillage-de-wall-street-l-ia-sous-pression-4e807ab1f257db73d4f84ec9bde8f33c",
                    "https://www.everhint.com/stock-market-news-december-11-2026-pre-market-last-10-hours-pacific-time/",
                    "https://bloomberg.com/news/articles/2026-12-10/nvidia-set-to-erase-952-billion-jump-from-huang-s-return-as-ceo"],
        "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats", sum(len(b["say"].split()) for b in B))
