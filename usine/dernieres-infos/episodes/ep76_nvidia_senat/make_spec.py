import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep76_nvidia_senat'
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
TI = "The Inference · 2 déc. 2026"
RE = "Reuters (Investing.com) · 3 déc. 2026"
IL = "investingLive · 3 déc. 2026"
FO = "Motley Fool · 2 déc. 2026"

# 0 — accroche logowall, formule « compte à rebours »
t = "Nvidia a perdu 3 % hier. Et aujourd'hui, son patron passe devant le Sénat américain."
beat(t, "Nvidia a perdu trois pour cent hier... Et aujourd'hui, son patron passe devant le Sénat américain.",
     scr("0"),
     [{"type": "date", "text": "JEUDI 3 DÉCEMBRE 2026 · AVANT L'OUVERTURE", "until_beat": 1},
      {"type": "screen_logos", "kicker": "NVIDIA · CLÔTURE MER. 2/12", "value_from": 0, "value_to": 3, "decimals": 0,
       "prefix": "−", "suffix": " %", "color": "red", "pill": "AUDITION AU SÉNAT AUJOURD'HUI",
       "keys": ["NVDA", "INTC", "TSM", "MU", "AMD"], "desc": f"{YF} · {BG} · {TI}"}])

t = "Et ce n'est pas le pire : tout le secteur des puces a plongé avec elle."
beat(t, "Et ce n'est pas le pire... tout le secteur des puces a plongé avec elle.",
     clip("1"),
     [{"type": "bigtitle", "lines": ["TOUTES LES PUCES", "DANS LE ROUGE"], "at_word": w(t, "tout")}])

t = "Intel −3,3 %, TSMC −2 %, Micron −1,6 %, AMD −1,3 %."
beat(t, "Intel, T.S.M.C., Micron, A.M.D. : tout est rouge.",
     clip("2"),
     [{"type": "tickers", "title": "CLÔTURE · MER. 2/12", "rows": [
        {"name": "Intel", "pct": "−3,3 %", "at_word": 0, "key": "INTC"},
        {"name": "TSMC", "pct": "−2 %", "at_word": 2, "key": "TSM"},
        {"name": "Micron", "pct": "−1,6 %", "at_word": 4, "key": "MU"},
        {"name": "AMD", "pct": "−1,3 %", "at_word": 6, "key": "AMD"}]},
      {"type": "source", "text": f"{BG} · 24/7 Wall St. · 2 déc. 2026"}])

t = "L'indice des semi-conducteurs de Philadelphie recule de 2,59 %."
beat(t, "L'indice des semi-conducteurs de Philadelphie recule de plus de deux pour cent.",
     scr("3"),
     [{"type": "screen_counter", "kicker": "INDICE SOX · MER. 2/12", "value_from": 0, "value_to": 2.59, "decimals": 2,
       "prefix": "−", "suffix": " %", "color": "red", "pill": "9 626,80 POINTS",
       "desc": f"{BG} · {YF}"}])

t = "Et pendant ce temps, le Dow Jones signe sa septième hausse d'affilée, quand le Nasdaq recule."
beat(t, "Et pendant ce temps, le Dow Jones signe sa septième hausse d'affilée... quand le Nasdaq recule.",
     scr("4"),
     [{"type": "screen_duo",
       "a": {"kicker": "DOW JONES", "value_to": 0.63, "decimals": 2, "prefix": "+", "suffix": " %", "color": "green",
             "desc": "7e hausse d'affilée · 51 257 pts"},
       "b_at_word": w(t, "Nasdaq"),
       "b": {"kicker": "NASDAQ", "value_to": 0.45, "decimals": 2, "prefix": "−", "suffix": " %", "color": "red",
             "desc": f"{YF} · {BG}"}}])

t = "Alors, pourquoi Nvidia décroche ?"
beat(t, "Alors... pourquoi Nvidia décroche ?",
     clip("5"),
     [{"type": "bigtitle", "lines": ["POURQUOI NVIDIA", "DÉCROCHE ?"], "at_word": 1}])

t = "Cette affaire, je la suis en direct sur mon Telegram. Lien en bio."
beat(t, t, clip("6"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Le ministère américain de la Justice lui a adressé des assignations."
beat(t, t, clip("7"),
     [{"type": "news", "at_word": 1, "left": "ÉTATS-UNIS · JUSTICE", "right": "2 DÉC.", "tag": "ENQUÊTE",
       "headline": "Nvidia reçoit des assignations du ministère de la Justice dans une enquête sur des puces détournées vers la Chine",
       "highlight": "assignations", "sub": f"Yahoo Finance (Bloomberg) · 2 déc. 2026 · {TI}"}])

t = "L'enquête porte sur des puces d'I.A. qui auraient été détournées vers la Chine."
beat(t, "L'enquête porte sur des puces d'I.A. qui auraient été détournées vers la Chine.",
     clip("8"),
     [{"type": "bigtitle", "lines": ["DES PUCES", "DÉTOURNÉES ?"], "at_word": w(t, "puces")},
      {"type": "source", "text": f"{TI} · {BG}"}])

t = "Attention : Nvidia n'est pas visée. Elle est citée comme témoin."
beat(t, "Attention... Nvidia n'est pas visée. Elle est citée comme témoin.",
     clip("9"),
     [{"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "Témoin, pas cible de l'enquête", "at_word": w(t, "Nvidia")},
      {"type": "source", "text": f"{TI} · {YF}"}])

t = "Mais devant les députés, son patron n'a pas démenti que des puces aient fini en Chine."
beat(t, "Mais devant les députés, son patron n'a pas démenti que des puces aient fini en Chine.",
     clip("10"),
     [{"type": "news", "at_word": 2, "left": "CHAMBRE DES REPRÉSENTANTS", "right": "1ER DÉC.", "tag": "HUIS CLOS",
       "headline": "Le patron de Nvidia ne dément pas les flux de puces vers la Chine et parle d'un « problème complexe »",
       "highlight": "problème complexe", "sub": f"{TI} · {BG}"}])

t = "Résultat : l'action finit à 151,72 dollars, et recule encore de près de 1 % après la clôture."
beat(t, "Résultat... l'action finit à cent cinquante et un dollars, et recule encore de près de un pour cent après la clôture.",
     clip("11"),
     [{"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "Clôture mer. 2/12 · 151,72 $", "pct": "−3 %", "up": False, "at_word": 1},
      {"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "Après la clôture · 150,45 $", "pct": "−0,8 %", "up": False,
       "y": 1080, "at_word": w(t, "recule")},
      {"type": "source", "text": f"{YF} · {RE}"}])

t = "Et la Fed entre en scène : une hausse de taux le 9 décembre est jugée probable à plus de 90 %."
beat(t, "Et la Fède entre en scène... une hausse de taux le neuf décembre est jugée probable à plus de quatre-vingt-dix pour cent.",
     scr("12"),
     [{"type": "screen_duo",
       "a": {"kicker": "PROBA. HAUSSE FED", "value_to": 91, "decimals": 0, "prefix": "", "suffix": " %", "color": "gold",
             "desc": "+0,25 pt le 9 déc."},
       "b_at_word": w(t, "90"),
       "b": {"kicker": "TAUX US À 10 ANS", "value_to": 5.07, "decimals": 2, "prefix": "≈ ", "suffix": " %", "color": "red",
             "desc": f"{RE} · {YF}"}}])

t = "En Asie ce matin, le Nikkei monte encore. Mais les contrats sur le S&P 500 reculent."
beat(t, "En Asie ce matin, le Nikkei monte encore... Mais les contrats sur le S. and P. cinq cents reculent.",
     scr("13"),
     [{"type": "screen_duo",
       "a": {"kicker": "NIKKEI", "value_to": 0.4, "decimals": 1, "prefix": "+", "suffix": " %", "color": "green",
             "desc": "6e séance de hausse · jeu. 3/12"},
       "b_at_word": w(t, "Mais"),
       "b": {"kicker": "CONTRATS S&P 500", "value_to": 0.3, "decimals": 1, "prefix": "−", "suffix": " %", "color": "red",
             "desc": f"{IL} · {RE}"}}])

t = "Aujourd'hui, le patron de Nvidia témoigne en public au Sénat. Vendredi, l'emploi américain."
beat(t, "Aujourd'hui, le patron de Nvidia témoigne en public au Sénat... Vendredi, l'emploi américain.",
     clip("14"),
     [{"type": "date", "text": "JEU. 3/12 : AUDITION AU SÉNAT · VEN. 4/12 : EMPLOI US", "at_word": 0}])

t = "Et toi : simple orage passager, ou vrai danger pour le roi de l'I.A. ? Dis-le en commentaire."
beat(t, "Et toi... simple orage passager, ou vrai danger pour le roi de l'I.A. ? Dis-le en commentaire.",
     clip("15"),
     [{"type": "bigtitle", "lines": ["ORAGE PASSAGER", "OU VRAI DANGER ?"], "at_word": 3}])

t = ("L'audition d'aujourd'hui, je la décortique à chaud sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées et mes opportunités en temps réel. On est déjà plus de 22 000. Le lien est en bio.")
say = ("L'audition d'aujourd'hui, je la décortique à chaud sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, "
       "mes analyses d'actions détaillées et mes opportunités en temps réel. On est déjà plus de vingt-deux mille... Le lien est en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Nvidia au Sénat : ce qu'il faut retenir", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "3 décembre 2026", "brand": "Invest Family Fr", "hook_type": "logowall",
        "hook_formula": "compte à rebours", "cta_angle": "L'audition d'aujourd'hui, je la décortique à chaud sur Telegram",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad",
                  "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://finance.yahoo.com/markets/live/stock-market-today-dow-sp-500-rise-nasdaq-falls-as-nvidia-shares-sink-185835779.html",
                    "https://finance.biggo.com/news/a2f1e22d-c448-48e2-a233-9e5627511b7c",
                    "https://theinference.org/article/justice-department-says-nvidia-is-not-a-target-of-any-chip-investigation-and-the-stock-still-fell-3",
                    "https://finance.yahoo.com/technology/articles/nvidia-shares-fall-report-doj-111557195.html",
                    "https://www.investing.com/news/economy-news/asian-market-rebound-battles-into-sixth-day-as-nvidia-and-fed-loom-large-5063053",
                    "https://investinglive.com/stocks/asia-stock-market-open-stocks-hold-up-as-wall-street-s-tech-trade-wobbles-again/",
                    "https://247wallst.com/investing/2026/12/02/nvidia-falls-3-as-doj-subpoenas-it-in-china-chip-smuggling-probes-intel-slips-3-despite-topping-a-5b-custom-chip-run-rate-amd-dips/",
                    "https://www.fool.com/coverage/stock-market-today/2026/12/02/stock-market-today-dec-2-dow-surges-while-nasdaq-slides-as-investors-flee-tech-stocks/"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "car.")
