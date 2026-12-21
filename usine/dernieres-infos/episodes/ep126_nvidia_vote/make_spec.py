import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
D = '/home/claude/kit/episodes/ep126_nvidia_vote'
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
def clip(n): return {"clip": f"b{n}.mp4", "ss": SS.get(str(n), 1), "cx": CX.get(str(n), 0.5), "inset": 0}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def cur(): return T[len(B)][0]
def two(n, n2, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(n2), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)

TK = "TokenPost · 18 déc. 2026"; FF = "FinanceFeeds · 21 déc. 2026"; HILL = "The Hill via Yahoo · 20 déc. 2026"
RT = "Reuters via AsiaOne · 21 déc. 2026"; BR = "Reuters via Boursorama · 21 déc. 2026"; TLDR = "TLDR Daily News · 20 déc. 2026"

t = cur()
beat(two("0", "0b", "vote"),
 [{"type": "date", "text": "LUNDI 21 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "depuis le plus bas du 16 déc.", "pct": "≈ +20 %", "up": True, "size": "big", "y": 1440, "at_word": 0},
  {"type": "bigtitle", "lines": ["VOTE AUJOURD'HUI :", "LA CHINE FERMÉE ?"], "at_word": w(t, "aujourd")}])
t = cur()
beat(clip("1"),
 [{"type": "news", "at_word": 0, "left": "SÉNAT AMÉRICAIN", "right": "20 DÉC. 2026", "tag": "PUCES IA",
   "headline": "Le Sénat adopte à l'unanimité un paquet de lois sur l'export des puces vers la Chine",
   "highlight": "à l'unanimité", "sub": HILL + " · " + RT}])
t = cur()
beat(clip("2"),
 [{"type": "ticket", "at_word": 0, "title": "3 LOIS EN 1", "subtitle": "adoptées par le Sénat · 20 déc.",
   "rows": [["AI Overwatch Act", "contrôle du Congrès", "NVDA"], ["Chip Security Act", "puces traçables", "NVDA"], ["MATCH Act", "machines à puces", "NVDA"]],
   "total": ["Prochaine étape", "la Chambre"]},
  {"type": "source", "text": HILL + " · " + FF}])
t = cur()
beat(clip("3"),
 [{"type": "bigtitle", "lines": ["DES PUCES NVIDIA", "EN CHINE ?"], "at_word": w(t, "puces")},
  {"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "puces de pointe, malgré les interdictions", "pct": "SOUPÇONS", "up": False, "y": 1480, "at_word": w(t, "Nvidia")},
  {"type": "source", "text": HILL + " · " + RT}])
t = cur()
beat(clip("4"),
 [{"type": "news", "at_word": 0, "left": "MEGASPEED", "right": "21 DÉC. 2026", "tag": "SOUPÇONS",
   "headline": "Megaspeed aurait acquis des milliards de dollars de puces IA Nvidia",
   "highlight": "des milliards de dollars", "sub": "soupçons de liens avec le renseignement chinois · " + RT}])
t = cur()
beat(clip("6"),
 [{"type": "bigtitle", "lines": ["COMBIEN NVIDIA", "A-T-IL À PERDRE ?"], "at_word": 1},
  {"type": "source", "text": "Lundi 21 déc. 2026 · vote attendu à la Chambre"}])
t = cur()
beat(clip("7"),
 [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(scr("8"),
 [{"type": "screen_counter", "logo": "NVDA", "kicker": "PART DE LA CHINE · VENTES", "value_from": 0, "value_to": 2, "decimals": 0, "suffix": " %",
   "color": "gold", "pill": "≈ 2,4 Md$ SUR 115,8 Md$", "desc": "ventes Hopper sous licence, dernier trimestre · " + FF}])
t = cur()
beat(clip("10"),
 [{"type": "stock", "key": "NVDA", "name": "Puce H200", "sub": "livraisons vers la Chine stoppées en novembre", "pct": "STOP", "up": False, "size": "big", "y": 1440, "at_word": w(t, "H200")},
  {"type": "source", "text": FF}])
t = cur()
beat(scr("11"),
 [{"type": "screen_counter", "kicker": "DEMANDE CHINOISE H200", "value_from": 0, "value_to": 30, "decimals": 0, "suffix": " Md$", "logo": "NVDA",
   "color": "gold", "pill": "ESTIMATION KEYBANC", "desc": "estimation d'analyste, pas une prévision · " + FF}])
t = cur()
beat(scr("12"),
 [{"type": "screen_duo", "a": {"kicker": "RECORD · OCTOBRE 2026", "logo": "NVDA", "value_to": 243.37, "decimals": 2, "suffix": " $", "color": "cyan", "desc": "plus haut de 52 semaines · " + FF},
   "b_at_word": w(t, "141"), "b": {"kicker": "CLÔTURE VEN. 18 DÉC.", "logo": "NVDA", "value_to": 141.22, "decimals": 2, "suffix": " $", "color": "red", "desc": "+2,5 % sur la séance, ≈ −42 % vs record · " + TK}}])
t = cur()
beat(clip("13"),
 [{"type": "ticket", "at_word": 0, "title": "LA SEMAINE DÉCISIVE", "subtitle": "Washington & Wall Street",
   "rows": [["Lundi 21", "vote à la Chambre (2/3)", "USD"], ["Mercredi 23", "inflation PCE", "USD"], ["Jeudi 24", "séance écourtée", "NDAQ"]],
   "total": ["Vendredi 25", "marchés fermés"]},
  {"type": "source", "text": FF + " · " + BR}])
t = cur()
beat(two("14", "14b", "ou"),
 [{"type": "bigtitle", "lines": ["REBOND CASSÉ…", "OU DÉJÀ DIGÉRÉ ?"], "at_word": 2},
  {"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "clôture ven. 18 déc. · 141,22 $", "pct": "+2,5 %", "up": True, "y": 1500, "at_word": w(t, "Nvidia")}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Vote à Washington : ce que ça change pour Nvidia", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
   "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
 cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep126_nvidia_vote", "date_label": "21 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "chip", "hook_formula": "compte à rebours",
 "cta_angle": "Un vote à Washington, et c'est ton portefeuille qui tremble", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.yahoo.com/news/politics/articles/senate-unanimously-passes-chip-bills-170211695.html",
  "https://www.asiaone.com/world/us-senate-passes-export-control-legislation-amid-nvidia-concerns",
  "https://financefeeds.com/nvidia-nvda-stock-141-monday-senate-passes-chip-export-bills-house-vote-next-bull-150-bear-123/",
  "https://www.tokenpost.com/news/investing/78643",
  "https://tldrdailynews.com/news/top-news/politics/senate-unanimously-passes-ai-chip-export-controls-amid-nvidia-scandal-fhpb2abo6f",
  "https://www.boursorama.com/bourse/actualites/l-europe-sur-de-faibles-variations-avant-les-fetes-de-noel-5082bb328ef4ca78543867bc3fe242dd",
  "https://www.boursorama.com/bourse/actualites/seance-sans-relief-en-vue-en-europe-les-fetes-de-noel-en-approche-fe29a0115455a36f9ec20ac386e4af50"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
