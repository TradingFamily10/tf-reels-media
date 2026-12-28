import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
D = '/home/claude/kit/episodes/ep128_puces_asml'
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


AP = "AP via Unbiased Headlines · 22 déc. 2026"; GZ = "Gizmodo · 21 déc. 2026"; ABC = "ABC News · 21 déc. 2026"
SX = "Saxo · 22 déc. 2026"; HD = "HDFC Sky · 22 déc. 2026"; CMG = "AP via CMG · 21 déc. 2026"; EB = "Eurasia Business News · 22 déc. 2026"

t = cur()
beat(two("0", "0b", "C'est"),
 [{"type": "date", "text": "MARDI 22 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["331 VOIX CONTRE 0", "PUCES VERROUILLÉES", "L'EUROPE PAIE ?"]},
  {"type": "stock", "key": "ASML", "name": "ASML", "sub": "le géant européen des puces", "pct": "−25 %", "up": False, "size": "big", "y": 1520, "at_word": w(t, "C'est")}])
t = cur()
beat(scr("1"),
 [{"type": "screen_counter", "logo": "USD", "kicker": "CHAMBRE US · LUNDI 21 DÉC.", "value_from": 0, "value_to": 331, "decimals": 0, "suffix": " – 0",
   "color": "gold", "pill": "VOTE À L'UNANIMITÉ", "desc": ABC + " · " + GZ}])
t = cur()
beat(clip("2"),
 [{"type": "news", "at_word": 0, "left": "CONGRÈS AMÉRICAIN", "right": "21 DÉC. 2026", "tag": "EXPORT CONTROLS",
   "headline": "Puces d'IA les plus puissantes et machines à puces : la Chine verrouillée",
   "highlight": "la Chine verrouillée", "sub": EB + " · " + GZ}])
t = cur()
beat(clip("3"),
 [{"type": "ticket", "at_word": 0, "title": "LE PARCOURS DE LA LOI", "subtitle": "S. 6088 · Export Controls Modernization Act",
   "rows": [["Dimanche 20", "Sénat : unanimité", "USD"], ["Lundi 21", "Chambre : 331 – 0", "USD"], ["Ensuite", "signature de Trump", "USD"]],
   "total": ["Statut", "en attente"]},
  {"type": "source", "text": ABC + " · " + GZ}])
t = cur()
beat(scr("4"),
 [{"type": "screen_duo", "a": {"kicker": "S&P 500 · LUNDI", "logo": "NDAQ", "value_to": 0.66, "decimals": 2, "prefix": "+", "suffix": " %", "color": "green", "desc": "7 349,16 pts · 4e hausse d'affilée"},
   "b_at_word": w(t, "puces"), "b": {"kicker": "INDICE DES PUCES (SOX)", "logo": "NVDA", "value_to": 0.7, "decimals": 1, "prefix": "−", "suffix": " %", "color": "red", "desc": HD + " · " + SX}}])
t = cur()
beat(clip("5"),
 [{"type": "tickers", "title": "WALL STREET · LUNDI 21 DÉC.", "rows": [
    {"name": "Applied Materials", "pct": "−3,2%", "at_word": 0, "key": "AMAT"},
    {"name": "Lam Research", "pct": "−3,1%", "at_word": w(t, "Lam"), "key": "LRCX"},
    {"name": "Nvidia", "pct": "+0,2%", "at_word": w(t, "aussi"), "key": "NVDA"}]},
  {"type": "source", "text": SX + " · " + EB}])
t = cur()
beat(clip("6"),
 [{"type": "stock", "key": "SKH", "name": "SK hynix", "sub": "Séoul · mardi 22 déc.", "pct": "> −3 %", "up": False, "size": "big", "y": 1440, "at_word": w(t, "Hynix")},
  {"type": "source", "text": "Kospi −1,6 % · " + HD}])
t = cur()
beat(clip("7"),
 [{"type": "bigtitle", "lines": ["LA VENTE…", "ET MÊME L'ENTRETIEN"], "at_word": w(t, "machines")},
  {"type": "source", "text": "MATCH Act · " + EB}])
t = cur()
beat(clip("8"),
 [{"type": "bigtitle", "lines": ["QUI A LE PLUS", "À PERDRE EN EUROPE ?"], "at_word": 0}])
t = cur()
beat(clip("9"),
 [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(scr("10"),
 [{"type": "screen_counter", "logo": "ASML", "kicker": "N°1 DE LA BOURSE EN EUROPE", "value_from": 0, "value_to": 530, "decimals": 0, "suffix": "Md$",
   "color": "gold", "pill": "PLUS DE 530 MD$ · PAYS-BAS", "desc": AP}])
t = cur()
beat(clip("11"),
 [{"type": "stock", "key": "ASML", "name": "ASML", "sub": "1er marché en 2025", "pct": "CHINE", "up": False, "y": 1440, "at_word": w(t, "Chine")},
  {"type": "source", "text": AP}])
t = cur()
beat(scr("12"),
 [{"type": "screen_counter", "logo": "ASML", "kicker": "IMPACT ESTIMÉ PAR JPMORGAN", "value_from": 0, "value_to": 10, "decimals": 0, "prefix": "≈ −", "suffix": " %",
   "color": "red", "pill": "DU CHIFFRE D'AFFAIRES", "desc": "estimation de novembre 2026 si la loi s'applique · " + AP}])
t = cur()
beat(clip("13"),
 [{"type": "stock", "key": "ASML", "name": "ASML", "sub": "depuis son sommet du 30 juin 2026", "pct": "−25 %", "up": False, "size": "big", "y": 1440, "at_word": w(t, "perdu")},
  {"type": "source", "text": AP}])
t = cur()
beat(clip("14"),
 [{"type": "news", "at_word": 0, "left": "PÉKIN · BRUXELLES", "right": "21-22 DÉC. 2026", "tag": "RÉACTIONS",
   "headline": "La Chine promet des « mesures résolues », le Conseil européen « regrette »",
   "highlight": "mesures résolues", "sub": AP}])
t = cur()
beat(clip("15"),
 [{"type": "bigtitle", "lines": ["SIGNATURE DE TRUMP :", "PAS ENCORE ACQUISE"], "at_word": w(t, "signature")},
  {"type": "source", "text": ABC + " · " + EB}])
t = cur()
beat(two("16", "0b", "Washington"),
 [{"type": "bigtitle", "lines": ["SUIVRE WASHINGTON…", "OU DÉFENDRE ASML ?"], "at_word": 1},
  {"type": "stock", "key": "ASML", "name": "ASML", "sub": "champion européen des puces", "pct": "> 530 Md$", "up": True, "y": 1500, "at_word": w(t, "champion")}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Guerre des puces : ce que la loi change pour l'Europe", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
   "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
 cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep128_puces_asml", "date_label": "22 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "breaking", "hook_formula": "coupable inattendu",
 "cta_angle": "Une loi votée la nuit à Washington, et c'est l'Europe qui encaisse", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://abcnews.com/Politics/house-vote-senate-passed-chip-export-control-package/story?id=139093252",
  "https://unbiasedheadlines.com/article/house-passes-chip-export-package-331-0-sending-it-to-trump-as-eu-and-china",
  "https://gizmodo.com/chip-export-control-bill-goes-to-trumps-desk-after-331-to-zero-vote-in-house-2000855095",
  "https://eurasiabusinessnews.com/2026/12/22/house-votes-331-0-to-restrict-chip-exports-after-nvidia-scandal-what-the-bill-does/",
  "https://www.home.saxo/en-sg/content/articles/macro/asia-market-quick-take--22-december-2026-22122026",
  "https://hdfcsky.com/news/global-markets-today-december-22-2026-asian-shares-retreat-on-renewed-ai-worries-wall-street-gains-crude-near-90",
  "https://www.cmg-plus.com/2026/12/21/20158/"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
