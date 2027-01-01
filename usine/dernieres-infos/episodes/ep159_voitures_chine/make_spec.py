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
def clip(n): return {"clip": f"b{n}.mp4", "ss": CX.get(str(n)+"_ss", 1), "cx": CX.get(str(n), 0.5), "inset": 0}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def cur(): return T[len(B)][0]
def two(n, n2, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(n2), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)



AFP1 = "AFP via Boursorama · 1er janv. 2027"
AFP2 = "AFP via Boursorama · 1er janv. 2027"
DH = "DH · 22 déc. 2026"
# 0 hook headline
t = cur()
beat(two("0", "0b", "vrai"), [{"type": "date", "text": "VENDREDI 1ER JANVIER 2027 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "news", "at_word": w(t, "vrai"), "left": "WASHINGTON · LOI SIGNÉE", "right": "30/12", "tag": "GUERRE COMMERCIALE",
   "headline": "Trump interdit les voitures chinoises aux États-Unis jusqu'en 2042", "highlight": "jusqu'en 2042", "sub": AFP1}])
# 1
t = cur()
beat(scr("1"), [{"type": "screen_counter", "logo": "CHN", "kicker": "VOITURES CHINOISES BANNIES", "value_from": 0, "value_to": 15, "decimals": 0,
   "prefix": "", "suffix": " ans", "color": "red", "pill": "JUSQU'EN 2042 AU MOINS", "desc": "importation, fabrication et vente · " + AFP1}])
# 2
t = cur()
beat(clip("2"), [{"type": "bigtitle", "lines": ["PIÈCES + LOGICIELS", "LIÉS À LA CHINE"], "at_word": w(t, "pièces")},
  {"type": "source", "text": "Connected Vehicle Security Act · " + AFP1}])
# 3
t = cur()
beat(scr("3"), [{"type": "screen_duo", "a": {"kicker": "POUR", "logo": "USD", "value_to": 405, "decimals": 0, "prefix": "", "suffix": " voix", "color": "green", "desc": "Chambre des représentants · 17/12"},
  "b_at_word": w(t, "contre"), "b": {"kicker": "CONTRE", "logo": "USD", "value_to": 7, "decimals": 0, "prefix": "", "suffix": " voix", "color": "red", "desc": "vote final · Congress.gov / Wikipédia"}}])
# 4
t = cur()
beat(clip("4"), [{"type": "bigtitle", "lines": ["QUI VA PAYER", "LA FACTURE ?"], "at_word": w(t, "qui")}])
# 5 CTA court
t = cur()
beat(clip("5"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 6
t = cur()
beat(clip("6"), [{"type": "stock", "key": "BYD", "name": "BYD", "sub": "déjà bloqué par les droits de douane US", "size": "big", "y": 1480, "at_word": w(t, "BYD")},
  {"type": "source", "text": AFP1}])
# 7
t = cur()
beat(two("7", "7b", "annoncées"), [{"type": "news", "at_word": w(t, "riposte"), "left": "PÉKIN · MINISTÈRE DU COMMERCE", "right": "1/01", "tag": "CHINE",
   "headline": "Pékin promet des « mesures de riposte résolues »", "highlight": "riposte résolues", "sub": AFP1}])
# 8
t = cur()
beat(clip("8"), [{"type": "bigtitle", "lines": ["POLESTAR (GEELY)", "QUITTE LES USA"], "at_word": w(t, "Polestar")},
  {"type": "source", "text": DH}])
# 9
t = cur()
beat(clip("9"), [{"type": "stock", "key": "MBG", "name": "Mercedes-Benz", "sub": "≈ 19,7 % du capital : BAIC + fondateur de Geely", "size": "big", "y": 1480, "at_word": w(t, "Mercedes")},
  {"type": "source", "text": DH}])
# 10
t = cur()
beat(scr("10"), [{"type": "screen_counter", "logo": "CHN", "kicker": "SEUIL DE CAPITAL CHINOIS", "value_from": 0, "value_to": 25, "decimals": 0,
   "prefix": "", "suffix": " %", "color": "red", "pill": "ABAISSÉ À 20 % DÈS 2030", "desc": DH}])
# 11
t = cur()
beat(scr("11"), [{"type": "screen_duo", "a": {"kicker": "AVANT", "logo": "CAD", "value_to": 25, "decimals": 0, "prefix": "", "suffix": " %", "color": "red", "desc": "voitures, camions, pièces du Canada"},
  "b_at_word": w(t, "35"), "b": {"kicker": "APRÈS LE DÉCRET", "logo": "CAD", "value_to": 35, "decimals": 0, "prefix": "", "suffix": " %", "color": "red", "desc": "décret signé jeudi · " + AFP2}}])
# 12
t = cur()
beat(clip("12"), [{"type": "bigtitle", "lines": ["10 % SEULEMENT", "SI TU PRODUIS AUX USA"], "at_word": w(t, "10")},
  {"type": "source", "text": "avant fin 2027 · " + AFP2}])
# 13
t = cur()
beat(clip("13"), [{"type": "news", "at_word": w(t, "injustifiées"), "left": "OTTAWA · MARK CARNEY", "right": "1/01", "tag": "CANADA",
   "headline": "Des mesures « injustifiées », contraires à l'accord ACEUM", "highlight": "injustifiées", "sub": AFP2}])
# 14
t = cur()
beat(clip("14"), [{"type": "bigtitle", "lines": ["RIPOSTE CHINOISE", "+ 35 % CANADA"], "at_word": w(t, "surveiller")}])
# 15
t = cur()
beat(clip("15"), [{"type": "bigtitle", "lines": ["LA GUERRE PASSE", "PAR TA VOITURE ?"], "at_word": 0}])
# 16 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Voitures chinoises bannies des USA : ce que prépare Pékin",
   "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
 cta="long", endcard={"duration": 1.2, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep159_voitures_chine", "date_label": "1er janvier 2027", "brand": "Invest Family Fr", "hook_type": "headline",
 "hook_formula": "personne n'en parle", "cta_angle": "Les décisions qui font bouger ton argent tombent un soir de fête : ne les découvre plus au réveil", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.boursorama.com/actualite-economique/actualites/pekin-prevoit-une-riposte-apres-l-interdiction-de-la-vente-de-voitures-chinoises-aux-etats-unis-253eade71acdcede35cb78bd7db9b478",
  "https://www.boursorama.com/actualite-economique/actualites/washington-renforce-les-surtaxes-sur-les-voitures-canadiennes-et-cherche-a-attirer-les-constructeurs-6f8d9a167b3cec3c10b00fac6072e60d",
  "https://en.wikipedia.org/wiki/Connected_Vehicle_Security_Act",
  "https://www.dhnet.be/conso/auto-moto/2026/12/22/les-etats-unis-sappretent-a-interdire-les-voitures-chinoises-pendant-quinze-ans-un-defi-aussi-pour-les-constructeurs-europeens-4FQW2C35SJDERIHELWSLEMCYP4/",
  "https://bytewire.news/china-vows-retaliation-trump-signs-law-banning-chinese-cars/"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
