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




DP = "The Defense Post · 24 déc. 2026"
AJ = "AP via Al Jazeera · 25 déc. 2026"
CD = "ComplexDiscovery · 26 déc. 2026"
BD = "Breaking Defense · oct. 2026"
GV = "Gilaver · 9 déc. 2026"
AM = "Admiral Markets · 26 déc. 2026"
# 0 hook breaking
t = cur()
beat(two("0", "0b", "russe"),
 [{"type": "date", "text": "DIMANCHE 27 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["UN MISSILE RUSSE", "ABATTU DANS LE CIEL", "DE L'OTAN"]}])
# 1
t = cur()
beat(clip("1"), [{"type": "news", "at_word": w(t, "objet"), "left": "FINLANDE", "right": "23 DÉC. 2026 · 11 H 18", "tag": "ALERTE RADAR",
   "headline": "Un objet sans pilote franchit la frontière orientale de la Finlande", "highlight": "frontière orientale", "sub": DP}])
# 2
t = cur()
beat(scr("2"), [{"type": "screen_counter", "kicker": "DANS LE CIEL FINLANDAIS", "value_from": 0, "value_to": 35, "decimals": 0,
   "prefix": "≈ ", "suffix": " min", "color": "red", "pill": "AVANT L'INTERCEPTION", "desc": AJ}])
# 3
t = cur()
beat(clip("3"), [{"type": "stock", "key": "BA", "name": "F/A-18 Hornet", "sub": "chasseur de Boeing · missile AIM-120", "pct": "TIR", "up": False, "size": "big", "y": 1500, "at_word": w(t, "Hornet")},
  {"type": "source", "text": DP}])
# 4
t = cur()
beat(clip("4"), [{"type": "bigtitle", "lines": ["PREMIÈRE FOIS", "DEPUIS 39-45"], "at_word": w(t, "première")},
  {"type": "source", "text": "Timo Herranen, armée de l'air finlandaise · " + AJ}])
# 5
t = cur()
beat(scr("5"), [{"type": "screen_counter", "kicker": "KH-101 · CHARGE MAXIMALE", "value_from": 0, "value_to": 450, "decimals": 0,
   "prefix": "", "suffix": " kg", "color": "red", "pill": "D'EXPLOSIFS · MISSILE DE CROISIÈRE", "desc": "président Alexander Stubb · " + AJ}])
# 6
t = cur()
beat(clip("6"), [{"type": "bigtitle", "lines": ["ERREUR…", "OU MESSAGE ?"], "at_word": w(t, "erreur")}])
# 7 CTA court
t = cur()
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 8
t = cur()
beat(clip("8"), [{"type": "news", "at_word": w(t, "rien"), "left": "PRÉSIDENCE FINLANDAISE", "right": "25 DÉC. 2026", "tag": "HELSINKI",
   "headline": "Aucune preuve d'une cible délibérée, pas de menace militaire directe", "highlight": "Aucune preuve", "sub": AJ}])
# 9
t = cur()
beat(clip("9"), [{"type": "date", "text": "VENDREDI 25 DÉC. · SOIR DE NOËL", "until_beat": 0},
  {"type": "bigtitle", "lines": ["NOËL :", "NOUVELLE VIOLATION"], "at_word": w(t, "avion")},
  {"type": "source", "text": "Antonov AN-124 au large de Porvoo · " + CD}])
# 11
t = cur()
beat(scr("11"), [{"type": "screen_counter", "kicker": "FRONTIÈRE AVEC LA RUSSIE", "value_from": 0, "value_to": 1340, "decimals": 0,
   "prefix": "", "suffix": " km", "color": "gold", "pill": "MEMBRE DE L'OTAN DEPUIS 2023", "desc": AJ}])
# 12
t = cur()
beat(clip("12"), [{"type": "ticket", "at_word": 0, "title": "LE REMPLAÇANT DU HORNET", "subtitle": "commande de 2021",
   "rows": [["F-35A", "64 avions", "LMT"], ["Contrat", "9,4 Md$", "USD"], ["Opérationnel", "début 2028", "LMT"]],
   "total": ["Livraisons", "fin 2030", "LMT"]},
  {"type": "source", "text": BD}])
# 13
t = cur()
beat(scr("13"), [{"type": "screen_counter", "kicker": "OBJECTIF OTAN · DÉFENSE", "value_from": 0, "value_to": 5, "decimals": 0,
   "prefix": "", "suffix": " %", "color": "gold", "pill": "DU PIB D'ICI 2035", "desc": "sommet de La Haye, 25 juin 2025 · " + GV}])
# 14
t = cur()
beat(clip("14"), [{"type": "date", "text": "LUNDI 28 DÉCEMBRE · RÉOUVERTURE", "until_beat": 0},
  {"type": "bigtitle", "lines": ["LUNDI,", "L'HEURE DES COMPTES"], "at_word": w(t, "Parlement")},
  {"type": "source", "text": "Admiral Markets · ComplexDiscovery · 26 déc. 2026"}])
# 15
t = cur()
beat(clip("15"), [{"type": "bigtitle", "lines": ["ACCIDENT…", "OU TEST ?"], "at_word": 0}])
# 16 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Missile abattu en Finlande : ce que ça change pour l'Europe",
   "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "REJOINS LA FAMILLE"}],
   cta="long", endcard={"duration": 1.2, "button": "REJOINS LA FAMILLE", "small": "Telegram gratuit · lien en bio"})
spec = {"id": "ep143_finlande_missile", "date_label": "27 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "breaking", "hook_formula": "le jour où",
 "cta_angle": "Les alertes qui comptent, la plupart les apprennent par hasard",
 "cta_type": "notif_scroll", "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://thedefensepost.com/2026/12/24/finland-shoots-down-drone/",
  "https://www.aljazeera.com/news/2026/12/25/finland-says-it-likely-shot-down-an-armed-russian-cruise-missile",
  "https://complexdiscovery.com/finland-summons-russias-ambassador-again-after-suspected-an-124-incursion-off-porvoo/",
  "https://breakingdefense.com/2026/10/over-the-finnish-line-helsinki-welcomes-home-first-two-f-35-jets/",
  "https://gilaver.com/research/defence-stocks-valuation-december-2026",
  "https://admiralmarkets.com/fr/analyses/actualite-marches/chine-chaos-loi-americaine-puces-nvidia-asml"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
