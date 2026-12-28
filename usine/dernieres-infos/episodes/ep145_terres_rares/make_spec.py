import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
D = os.path.dirname(os.path.abspath(__file__))
exec(open(f'{D}/beats_text.py').read())
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = json.load(open(f'{D}/cx.json')) if os.path.exists(f'{D}/cx.json') else {}
def clip(n): return {"clip": f"b{n}.mp4", "ss": CX.get(str(n)+"_ss", 1), "cx": CX.get(str(n), 0.5), "inset": 0}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def cur(): return T[len(B)][0]
def two(n, n2, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(n2), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)





REU = "Reuters via BNN Bloomberg · 23 déc. 2026"
CEO = "NBC · CEO Economy · 26 déc. 2026"
IEA = "AIE (2024) via Reuters · 23 déc. 2026"
FF = "FinanceFeeds · 23 déc. 2026"
QUE = "QUE.com · 26 déc. 2026"
IBT = "Bloomberg via IBTimes · 23 déc. 2026"
CD = "Chip Dispatch · 26 déc. 2026"
# 0 hook question
t = cur()
beat(two("0", "0b", "Pékin"),
 [{"type": "date", "text": "DIMANCHE 27 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "bigtitle", "lines": ["ET SI LA CHINE", "COUPAIT LE ROBINET ?"], "at_word": 0}])
# 1 Reuters
t = cur()
beat(clip("1"), [{"type": "news", "at_word": w(t, "Reuters"), "left": "PÉKIN", "right": "23 DÉC. 2026", "tag": "EXCLUSIF REUTERS",
   "headline": "La Chine envisage de nouvelles restrictions sur les terres rares, jusqu'à une interdiction totale", "highlight": "interdiction totale", "sub": REU}])
# 2 machines
t = cur()
beat(scr("2"), [{"type": "screen_logos", "kicker": "AUSSI ENVISAGÉ PAR PÉKIN", "value_from": 0, "value_to": 3, "decimals": 0, "suffix": "", "color": "gold",
   "pill": "GÉANTS DES MACHINES À PUCES EXPOSÉS", "keys": ["ASML", "AMAT", "LRCX"], "desc": "ASML · Applied Materials · Lam Research · " + CD}])
# 3 loi
t = cur()
beat(clip("3"), [{"type": "bigtitle", "lines": ["UNE LOI CONTRE", "LES PUCES D'I.A."], "at_word": w(t, "loi")},
  {"type": "stock", "key": "NVDA", "name": "Puces d'I.A.", "sub": "exportations vers la Chine bloquées", "y": 1500, "at_word": w(t, "puces")},
  {"type": "source", "text": "Export Controls Modernization Act · " + QUE}])
# 4 331-0
t = cur()
beat(scr("4"), [{"type": "screen_duo", "a": {"kicker": "CHAMBRE · USA", "logo": "USD", "value_to": 331, "decimals": 0, "prefix": "", "suffix": " POUR", "color": "gold",
   "desc": "21 déc. 2026 · " + CEO}, "b_at_word": w(t, "Trump"),
   "b": {"kicker": "CONTRE", "value_to": 0, "decimals": 0, "prefix": "", "suffix": "", "color": "red", "desc": "Trump promet de signer, Pékin promet des contre-mesures · " + CEO}}])
# 5 boucle
t = cur()
beat(clip("5"), [{"type": "bigtitle", "lines": ["17 MÉTAUX", "QUI FONT PEUR"], "at_word": w(t, "métaux")}])
# 6 CTA court
t = cur()
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 7 aimants
t = cur()
beat(clip("7"), [{"type": "bigtitle", "lines": ["SANS EUX,", "PAS D'AIMANTS"], "at_word": w(t, "aimants")},
  {"type": "source", "text": "voitures · défense · électronique · " + FF}])
# 8 91 / 94
t = cur()
beat(scr("8"), [{"type": "screen_duo", "a": {"kicker": "RAFFINAGE · AIMANTS", "value_to": 91, "decimals": 0, "prefix": "", "suffix": " %", "color": "red",
   "desc": "part de la Chine · " + IEA}, "b_at_word": w(t, "fabrique"),
   "b": {"kicker": "AIMANTS HAUT DE GAMME", "value_to": 94, "decimals": 0, "prefix": "", "suffix": " %", "color": "red", "desc": "part de la Chine · " + IEA}}])
# 9 avril 2025
t = cur()
beat(scr("9"), [{"type": "screen_counter", "kicker": "APRÈS AVRIL 2025", "value_from": 0, "value_to": -50, "decimals": 0,
   "prefix": "", "suffix": " %", "color": "red", "pill": "EXPORTS D'YTTRIUM, DYSPROSIUM, TERBIUM", "desc": "environ · douanes chinoises, mai 2025 · " + REU}])
# 10 MP
t = cur()
beat(clip("10"), [{"type": "stock", "key": "MP", "name": "MP Materials · +23,1 %", "sub": "du lundi 21 au mercredi 23 déc. 2026 · 44,11 $", "size": "big", "y": 1500, "at_word": w(t, "MP")},
  {"type": "source", "text": FF}])
# 12 oct 2025
t = cur()
beat(scr("12"), [{"type": "screen_duo", "a": {"kicker": "13 OCTOBRE 2025", "logo": "MP", "value_to": 21.3, "decimals": 1, "prefix": "+", "suffix": " %", "color": "green",
   "desc": "MP Materials en une séance · " + FF}, "b_at_word": w(t, "rendu"),
   "b": {"kicker": "10 SÉANCES PLUS TARD", "logo": "MP", "value_to": -31.0, "decimals": 1, "prefix": "", "suffix": " %", "color": "red", "desc": "MP Materials · " + FF}}])
# 13 1er janvier
t = cur()
beat(clip("13"), [{"type": "date", "text": "VENDREDI 1ER JANVIER 2027", "until_beat": 0},
  {"type": "bigtitle", "lines": ["1ER JANVIER :", "SIGNATURE OU VETO"], "at_word": w(t, "janvier")}])
# 14 Pentagone
t = cur()
beat(clip("14"), [{"type": "news", "at_word": w(t, "Pentagone"), "left": "WASHINGTON", "right": "1ER JANV. 2027", "tag": "PENTAGONE",
   "headline": "Les fournisseurs de la défense ne pourront plus livrer d'aimants contenant des métaux chinois", "highlight": "métaux chinois", "sub": "dérogations possibles · " + IBT}])
# 15 question
t = cur()
beat(clip("15"), [{"type": "bigtitle", "lines": ["SIMPLE MENACE…", "OU NOUVEAU CHOC ?"], "at_word": 0}])
# 16 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Terres rares : ce que la riposte chinoise change pour la tech et l'auto",
   "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
   cta="long", endcard={"duration": 1.2, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
spec = {"id": "ep145_terres_rares", "date_label": "27 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "question", "hook_formula": "question directe",
 "cta_angle": "Chaque matin, je fais le tri dans le bruit pour toi",
 "cta_type": "notif_tri", "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.bnnbloomberg.ca/business/international/2026/12/23/china-weighs-broader-rare-earth-export-curbs-in-showdown-over-us-chip-bill-sources-say-reuters-exclusive/",
  "https://ceoeconomy.com/article/china-weighs-rare-earth-export-ban-as-trump-prepares-to-sign-ai-chip-e",
  "https://chipdispatch.com/articles/china-weighs-rare-earth-export-ban-if-trump-signs-chip-bill",
  "https://financefeeds.com/why-rare-earth-stocks-jumped-china-export-ban/",
  "https://www.ibtimes.com.au/mp-materials-shares-jump-pentagon-rare-earth-ban-1881568",
  "https://que.com/boxing-day-quiet-monday-test-wall-street-carries-a-second-weekly-gain-into-the-chip-bill-fight/",
  "https://buttondown.com/marketsunrise/archive/market-sunrise-saturday-december-26-sp-500-gains/"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
