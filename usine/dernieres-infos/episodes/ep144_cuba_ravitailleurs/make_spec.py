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




AFP = "AFP via Hespress · 27 déc. 2026"
OM = "AFP · Open Magazine · 27 déc. 2026"
QZ = "NYT via Quartz · 25 déc. 2026"
DP = "NBC via The Defense Post · 25 déc. 2026"
FF = "FinanceFeeds · 26 déc. 2026"
RT = "The Rio Times · 24 déc. 2026"
# 0 hook bignum
t = cur()
beat(two("0", "0b", "Floride"),
 [{"type": "hook_bignum", "value_to": 22, "prefix": "", "suffix": "", "unit": "AVIONS RAVITAILLEURS EN 24 H", "label": "vers la Floride, à 190 km de Cuba · sam. 26 déc. 2026",
   "logos": ["BA", "USD"], "reveal_at_word": w(t, "ravitailleurs"), "count_dur": 1.0},
  {"type": "source", "text": AFP}])
# 1
t = cur()
beat(clip("1"), [{"type": "stock", "key": "BA", "name": "KC-135 · KC-46", "sub": "ravitailleurs Boeing · vers Tampa et Jacksonville", "size": "big", "y": 1500, "at_word": w(t, "KC-135")},
  {"type": "source", "text": AFP}])
# 2
t = cur()
beat(clip("2"), [{"type": "news", "at_word": w(t, "navire"), "left": "MER DES CARAÏBES", "right": "24-25 DÉC. 2026", "tag": "US NAVY",
   "headline": "L'USS Hershel « Woody » Williams repéré au large de Cuba, hélicoptères sur le pont", "highlight": "au large de Cuba", "sub": AFP}])
# 3
t = cur()
beat(clip("3"), [{"type": "bigtitle", "lines": ["DES CENTAINES", "DE MARINES"], "at_word": w(t, "centaines")},
  {"type": "source", "text": "vers Guantánamo · " + QZ}])
# 4
t = cur()
beat(clip("4"), [{"type": "date", "text": "JEUDI 24 DÉCEMBRE · NBC NEWS", "until_beat": 0},
  {"type": "news", "at_word": w(t, "décidera"), "left": "MAISON-BLANCHE", "right": "24 DÉC. 2026", "tag": "DONALD TRUMP",
   "headline": "Une décision sur une action militaire à Cuba « dans les prochaines semaines »", "highlight": "prochaines semaines", "sub": DP}])
# 5
t = cur()
beat(clip("5"), [{"type": "bigtitle", "lines": ["« L'ENFER", "SUR TERRE »"], "at_word": w(t, "enfer")},
  {"type": "source", "text": "Miguel Díaz-Canel · " + AFP}])
# 6
t = cur()
beat(clip("6"), [{"type": "bigtitle", "lines": ["UNE ÎLE SANS PÉTROLE…", "QUI FAIT PEUR ?"], "at_word": w(t, "île")}])
# 7 CTA court
t = cur()
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 8
t = cur()
beat(clip("8"), [{"type": "bigtitle", "lines": ["DÉJÀ VU", "DEUX FOIS"], "at_word": w(t, "Deux")}])
# 9 Venezuela
t = cur()
beat(scr("9"), [{"type": "screen_counter", "logo": "XAU", "kicker": "VENEZUELA · 3 JANVIER 2026", "value_from": 0, "value_to": 2.8, "decimals": 1,
   "prefix": "+", "suffix": " %", "color": "green", "pill": "L'OR, DU VENDREDI AU LUNDI", "desc": FF}])
# 10 Iran
t = cur()
beat(scr("10"), [{"type": "screen_duo", "a": {"kicker": "IRAN · 28 FÉVRIER 2026", "logo": "BRENT", "value_to": 6.3, "decimals": 1, "prefix": "+", "suffix": " %", "color": "green",
   "desc": "pétrole, du vendredi au lundi · " + FF}, "b_at_word": w(t, "semaine"),
   "b": {"kicker": "EN UNE SEMAINE", "logo": "USD", "value_to": 35.6, "decimals": 1, "prefix": "+", "suffix": " %", "color": "green", "desc": "pétrole américain · " + FF}}])
# 11 RCL
t = cur()
beat(clip("11"), [{"type": "tickers", "title": "APRÈS L'IRAN", "rows": [
   {"name": "En un week-end", "pct": "−3,3 %", "at_word": w(t, "Royal"), "up": False, "key": "RCL"},
   {"name": "En 1 semaine", "pct": "−10,6 %", "at_word": w(t, "10,6"), "up": False, "key": "RCL"}]},
  {"type": "source", "text": FF}])
# 12 Cuba < 0.1%
t = cur()
beat(scr("12"), [{"type": "screen_counter", "kicker": "CUBA · BESOINS EN PÉTROLE", "value_from": 0, "value_to": 80000, "decimals": 0,
   "prefix": "", "suffix": "", "color": "gold", "pill": "BARILS / JOUR · < 0,1 % DU MONDE", "desc": FF}])
# 13 Brent
t = cur()
beat(clip("13"), [{"type": "stock", "key": "BRENT", "name": "Brent · 90,80 $", "sub": "baril, clôture du jeudi 24 déc. 2026", "size": "big", "y": 1500, "at_word": w(t, "Brent")},
  {"type": "source", "text": FF}])
# 14 3 janvier
t = cur()
beat(clip("14"), [{"type": "date", "text": "DIMANCHE 3 JANVIER 2027 · SÉNAT", "until_beat": 0},
  {"type": "bigtitle", "lines": ["3 JANVIER :", "LE CONGRÈS CHANGE"], "at_word": w(t, "démocrates")},
  {"type": "source", "text": "Jack Reed à la tête de la commission des forces armées · " + RT}])
# 15
t = cur()
beat(clip("15"), [{"type": "bigtitle", "lines": ["COUP DE PRESSION…", "OU PROCHAIN CHOC ?"], "at_word": 0}])
# 16 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Cuba : 22 ravitailleurs en Floride, ce que ça change pour tes placements",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
   cta="long", endcard={"duration": 1.2, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
spec = {"id": "ep144_cuba_ravitailleurs", "date_label": "27 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "bignum", "hook_formula": "compte à rebours",
 "cta_angle": "La prochaine secousse, tu veux la découvrir en scrollant ou la voir venir ?",
 "cta_type": "notif_scroll", "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://fr.hespress.com/501986-de-nombreux-avions-militaires-americains-deployes-pres-de-cuba.html",
  "https://openthemagazine.com/world/is-a-us-attack-on-cuba-imminent-what-trumps-military-build-up-tells-us",
  "https://thedefensepost.com/2026/12/25/trump-says-us-will-decide-within-weeks-on-military-action-against-cuba/",
  "https://qz.com/trump-cuba-military-action-decision-weeks-122426",
  "https://financefeeds.com/us-warship-cuba-oil-stocks-bitcoin/",
  "https://www.riotimesonline.com/trump-cuba-military-intervention-no-oil/"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
