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
CX = json.load(open(f'{D}/cx.json'))
INSET = {"7": 0.035}
def clip(n): return {"clip": f"b{n}.mp4", "ss": CX.get(str(n)+"_ss", 1), "cx": CX.get(str(n), 0.5), "inset": INSET.get(str(n), 0)}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def cur(): return T[len(B)][0]
def two(n, n2, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(n2), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)

FT = "Financial Times via L'essentiel · 30 déc. 2026"
AFP = "AFP via MoneyVox · 30 déc. 2026"
ABC = "ABC Bourse · 22 oct. 2026"
II = "Idéal Investisseur · 24-29 déc. 2026"
# 0 hook question
t = cur()
beat(two("0", "0b", "vache"),
 [{"type": "bigtitle", "lines": ["2 300 € LE SAC…", "TOI, « VACHE À TRAIRE » ?"], "at_word": 0},
  {"type": "stock", "key": "KER", "name": "Kering", "sub": "maison mère de Gucci", "pct": "−3,0 %", "up": False, "y": 1480, "at_word": w(t, "Kering")}])
# 1
t = cur()
beat(scr("1"), [{"type": "screen_duo", "a": {"kicker": "KERING · MER. 30/12 MATIN", "logo": "KER", "value_to": -3.0, "decimals": 1, "prefix": "", "suffix": " %", "color": "red", "desc": "145,68 € vers 9 h 40"},
  "b_at_word": w(t, "CAC"), "b": {"kicker": "CAC 40 · MÊME HEURE", "logo": "CAC", "value_to": 0.09, "decimals": 2, "prefix": "+", "suffix": " %", "color": "white", "desc": "8 403,53 pts · " + AFP}}])
# 2
t = cur()
beat(clip("2"), [{"type": "date", "text": "MERCREDI 30 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 1},
  {"type": "bigtitle", "lines": ["UNE VIDÉO", "PUBLIÉE LE 29/12"], "at_word": w(t, "vidéo")},
  {"type": "source", "text": "publiée sur Instagram par un ex-cadre en litige avec Kering · " + FT}])
# 3
t = cur()
beat(clip("3"), [{"type": "news", "at_word": w(t, "Luca"), "left": "FLORENCE", "right": "DÉBUT DÉCEMBRE", "tag": "RÉUNION INTERNE",
   "headline": "Le directeur général de Kering filmé en réunion interne au siège de Gucci", "highlight": "réunion interne", "sub": FT}])
# 4
t = cur()
t = cur()
beat({"shots": [clip("4"), dict(clip("0b"), ss=8, at_word=w(t, "vaches"))]}, [{"type": "news", "at_word": w(t, "compare"), "left": "FINANCIAL TIMES", "right": "29-30 DÉC.", "tag": "CITATION",
   "headline": "« Comme traire des vaches jusqu'à l'épuisement »", "highlight": "traire des vaches", "sub": "propos rapportés, vérifiés par le FT auprès de participants"}])
# 5
t = cur()
beat(scr("5"), [{"type": "screen_counter", "logo": "KER", "kicker": "LES « VIC » DE GUCCI", "value_from": 0, "value_to": 100000, "decimals": 0,
   "prefix": "", "suffix": "", "color": "white", "pill": "EUROS PAR AN ET PAR CLIENT", "desc": "« fous » prêts à dépenser 20 000 à 100 000 € · " + FT}])
# 6
t = cur()
beat(clip("6"), [{"type": "bigtitle", "lines": ["POURQUOI AUTANT", "DE DÉGÂTS ?"], "at_word": w(t, "pourquoi")}])
# 7 CTA court
t = cur()
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 8
t = cur()
beat(clip("8"), [{"type": "bigtitle", "lines": ["LE POINT SENSIBLE :", "LES PRIX"], "at_word": w(t, "point")}])
# 9
t = cur()
beat(scr("9"), [{"type": "screen_duo", "a": {"kicker": "SAC GG MARMONT · AVANT", "logo": "KER", "value_to": 1700, "decimals": 0, "prefix": "", "suffix": " €", "color": "white", "desc": "un peu plus de 1 700 €"},
  "b_at_word": w(t, "2"), "b": {"kicker": "APRÈS LES HAUSSES", "logo": "KER", "value_to": 2300, "decimals": 0, "prefix": "", "suffix": " €", "color": "red", "desc": "≈ +35 % · " + FT}}])
# 10
t = cur()
beat(clip("10"), [{"type": "bigtitle", "lines": ["LE CUIR :", "COÛT DIVISÉ PAR 2"], "at_word": w(t, "cuir")},
  {"type": "source", "text": "selon Francesca Bellettini, enregistrement antérieur · " + FT}])
# 11
t = cur()
beat(scr("11"), [{"type": "screen_counter", "logo": "KER", "kicker": "GUCCI · VENTES T3 2026", "value_from": 0, "value_to": -6, "decimals": 0,
   "prefix": "", "suffix": " %", "color": "red", "pill": "1,29 MD€ · 3E ANNÉE DE BAISSE", "desc": ABC}])
# 12
t = cur()
beat(clip("12"), [{"type": "bigtitle", "lines": ["AU MOINS 125", "MAGASINS FERMÉS"], "at_word": w(t, "125")},
  {"type": "source", "text": "fermetures nettes prévues en 2026 · " + ABC}])
# 13
t = cur()
beat(scr("13"), [{"type": "screen_counter", "logo": "KER", "kicker": "ACTION KERING · SUR UN AN", "value_from": 0, "value_to": -49, "decimals": 0,
   "prefix": "", "suffix": " %", "color": "red", "pill": "SOUS SON PLANCHER DU BREXIT (2016)", "desc": "148,78 € en 2016 · 145,68 € ce matin · " + II}])
# 14
t = cur()
beat(clip("14"), [{"type": "news", "at_word": w(t, "Gucci"), "left": "GUCCI", "right": "30 DÉC.", "tag": "RÉPONSE",
   "headline": "Les extraits « ne reflètent pas l'ensemble des discussions »", "highlight": "ne reflètent pas", "sub": FT}])
# 15
t = cur()
beat(clip("15"), [{"type": "bigtitle", "lines": ["L'ITALIE SAISIT", "LA CONCURRENCE"], "at_word": w(t, "Codacons")},
  {"type": "source", "text": "demande de l'association de consommateurs Codacons · " + FT}])
# 16
t = cur()
beat(clip("16"), [{"type": "date", "text": "PROCHAIN RENDEZ-VOUS · 10 FÉVRIER 2027", "until_beat": 0},
  {"type": "stock", "key": "KER", "name": "Kering", "sub": "résultats annuels · 10 février 2027 (XTB)", "pct": "J-42", "up": False, "size": "big", "y": 1480, "at_word": w(t, "résultats")}])
# 17
t = cur()
beat(clip("17"), [{"type": "bigtitle", "lines": ["MALADRESSE…", "OU FISSURE DU LUXE ?"], "at_word": 0}])
# 18 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Kering, Gucci et les « vaches à traire » : ce qu'il faut retenir",
   "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
 cta="long", endcard={"duration": 1.2, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep153_kering_vaches", "date_label": "30 décembre 2026", "brand": "Invest Family Fr", "hook_type": "question",
 "hook_formula": "question directe", "cta_angle": "Ce que je viens de te raconter, mes abonnés l'ont lu avant tout le monde", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.moneyvox.fr/bourse/actualites/111929/bourse-de-paris-le-cac-40-atone-kering-souffre",
  "https://www.lessentiel.lu/fr/story/polemique-dans-le-luxe-chez-gucci-les-riches-clients-compares-a-des-vaches-a-traire-103693985",
  "https://www.boursorama.com/bourse/actualites/l-europe-ouvre-dans-le-vert-les-minutes-de-la-fed-dans-le-viseur-16d1736faba29261347403d4c36a33b1",
  "https://www.abcbourse.com/marches/newsContent/704726",
  "https://www.ideal-investisseur.fr/actions-b/laction-kering-plonge-a-14870-en-seance-un-plancher-inedit-depuis-le-brexit/32424.html",
  "https://www.xtb.com/fr/analyses-marches/action-kering-depreciation-valentino"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
