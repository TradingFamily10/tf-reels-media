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



RB = "Reuters via Boursorama · 28 déc. 2026"
OF = "AFP · Ouest-France · 28 déc. 2026"
MV = "AFP via MoneyVox · 28 déc. 2026"
BL = "Bloomberg via Swissinfo · 28 déc. 2026"
CP = "Compound · 28 déc. 2026"
# 0 hook breaking
t = cur()
beat(two("0", "0b", "pétrole"),
 [{"type": "date", "text": "LUNDI 28 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["FRAPPE AMÉRICAINE", "SUR CUBA", "PÉTROLE IMMOBILE"]},
  {"type": "stock", "key": "BRENT", "name": "Brent", "sub": "lun. 28 déc., 9 h 20 (Paris)", "pct": "+0,1 %", "up": True, "y": 1500, "at_word": w(t, "pétrole")}])
# 1
t = cur()
beat(clip("1"), [{"type": "stock", "key": "LMT", "name": "F-35", "sub": "avions de Lockheed Martin · commandement Sud", "pct": "FRAPPE", "up": False, "size": "big", "y": 1500, "at_word": w(t, "F-35")},
  {"type": "source", "text": "Pete Hegseth · " + RB}])
# 2
t = cur()
beat(scr("2"), [{"type": "screen_counter", "kicker": "LA HAVANE · LUNDI À L'AUBE", "value_from": 0, "value_to": 6, "decimals": 0,
   "prefix": "", "suffix": "", "color": "red", "pill": "EXPLOSIONS ENTENDUES", "desc": "journaliste de l'AFP · Ouest-France · 28 déc. 2026"}])
# 3
t = cur()
beat(clip("3"), [{"type": "news", "at_word": w(t, "drones"), "left": "PENTAGONE", "right": "28 DÉC. 2026", "tag": "WASHINGTON",
   "headline": "Drones d'attaque, installation militaire et chantier naval détruits à La Havane", "highlight": "chantier naval", "sub": RB}])
# 4
t = cur()
beat(clip("4"), [{"type": "bigtitle", "lines": ["« BIEN PLUS", "PUISSANTE »"], "at_word": w(t, "riposte")},
  {"type": "source", "text": "Donald Trump sur Truth Social · " + OF}])
# 5
t = cur()
beat(scr("5"), [{"type": "screen_counter", "kicker": "ARMÉE CUBAINE", "value_from": 0, "value_to": 50000, "decimals": 0,
   "prefix": "> ", "suffix": "", "color": "gold", "pill": "MILITAIRES D'ACTIVE", "desc": RB}])
# 6
t = cur()
beat(clip("6"), [{"type": "bigtitle", "lines": ["UNE FRAPPE…", "ET PAS DE PANIQUE ?"], "at_word": w(t, "pourquoi")}])
# 7 CTA court
t = cur()
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 8
t = cur()
beat(clip("8"), [{"type": "stock", "key": "BRENT", "name": "Brent · 90,89 $", "sub": "baril · lun. 28 déc., 9 h 20 (Paris)", "pct": "+0,10 %", "up": True, "size": "big", "y": 1500, "at_word": w(t, "Brent")},
  {"type": "source", "text": MV}])
# 9
t = cur()
beat(clip("9"), [{"type": "bigtitle", "lines": ["AUCUNE ROUTE", "DU PÉTROLE TOUCHÉE"], "at_word": w(t, "aucune")},
  {"type": "source", "text": CP + " · Reuters"}])
# 10 or
t = cur()
beat(scr("10"), [{"type": "screen_counter", "logo": "XAU", "kicker": "OR · LUNDI 28 DÉCEMBRE", "value_from": 0, "value_to": 1, "decimals": 0,
   "prefix": "−", "suffix": " %", "color": "red", "pill": "3 602 $ L'ONCE", "desc": BL}])
# 11 dollar
t = cur()
beat(clip("11"), [{"type": "tickers", "title": "LE REFUGE DU JOUR", "rows": [
   {"name": "Dollar", "pct": "+0,2 %", "at_word": w(t, "dollar"), "up": True, "key": "USD"},
   {"name": "Euro", "pct": "−0,3 %", "at_word": w(t, "refuge"), "up": False, "key": "EUR"}]},
  {"type": "source", "text": BL}])
# 12 Nasdaq / Nvidia
t = cur()
beat(scr("12"), [{"type": "screen_duo", "a": {"kicker": "CONTRATS NASDAQ 100", "logo": "NDAQ", "value_to": 1.1, "decimals": 1, "prefix": "−", "suffix": " %", "color": "red",
   "desc": "avant l'ouverture · " + BL}, "b_at_word": w(t, "Nvidia"),
   "b": {"kicker": "NVIDIA", "logo": "NVDA", "value_to": 3, "decimals": 0, "prefix": "−", "suffix": " %", "color": "red", "desc": "cotations de nuit · " + BL}}])
# 13 puces
t = cur()
beat(clip("13"), [{"type": "news", "at_word": w(t, "loi"), "left": "MAISON-BLANCHE", "right": "28 DÉC. 2026", "tag": "PUCES",
   "headline": "Trump laisse entrer en vigueur, sans la signer, la loi qui durcit l'export de puces", "highlight": "sans la signer", "sub": "en vigueur le 2 janvier · " + MV}])
# 14 Fed
t = cur()
beat(clip("14"), [{"type": "date", "text": "MERCREDI 30 DÉCEMBRE · LA FED", "until_beat": 0},
  {"type": "bigtitle", "lines": ["MERCREDI,", "LA FED PARLE"], "at_word": w(t, "Fed")},
  {"type": "source", "text": "taux à 4-4,25 % depuis début décembre · " + RB}])
# 15
t = cur()
beat(clip("15"), [{"type": "bigtitle", "lines": ["FRAPPE UNIQUE…", "OU PREMIER ACTE ?"], "at_word": 0}])
# 16 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Frappe sur Cuba : pourquoi le pétrole ne bouge pas, et ce qui compte vraiment",
   "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg", "tg_38e4f34b.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
   cta="long", endcard={"duration": 1.2, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
spec = {"id": "ep147_cuba_frappe", "date_label": "28 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "breaking", "hook_formula": "contre-intuitif",
 "cta_angle": "Pendant que d'autres s'affolent, sur mon Telegram on garde la tête froide",
 "cta_type": "notif_scroll", "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.boursorama.com/actualite-economique/actualites/l-armee-americaine-a-lance-des-frappes-sur-des-cibles-militaires-a-cuba-88b5d473404e9f66c39775fae4c974d1",
  "https://ouest-france.fr/monde/cuba/direct-cuba-donald-trump-annonce-que-les-etats-unis-ont-frappe-une-installation-militaire-a-la-havane-4f47cd63-bd03-408e-85f4-d30fe2173a68",
  "https://www.moneyvox.fr/bourse/actualites/111900/les-bourses-mondiales-restent-calmes-apres-les-frappes-a-cuba",
  "https://www.swissinfo.ch/eng/dollar-gains,-equity-futures-fall-as-us-hits-cuba:-markets-wrap/92602665",
  "https://compound.ie/news/us-strike-cuba-markets-oil-dollar-gold/",
  "https://www.boursorama.com/bourse/actualites/l-europe-vue-hesitante-apres-noel-et-avec-les-nouvelles-craintes-sur-les-puces-cb203a2f56db0ebb7aa3d25b1ba2373a"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
