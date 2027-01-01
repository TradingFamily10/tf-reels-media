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




TN = "The National · 1er janv. 2027"
EH = "Eastern Herald · 1er janv. 2027"
SC = "Samuel & Co Trading · 1er janv. 2027"
# 0 hook bignum
t = cur()
beat(two("0", "0b", "pétrole"), [{"type": "hook_bignum", "value_to": 7, "prefix": "+", "suffix": " %", "unit": "EN UNE SEULE SÉANCE · BRENT",
   "label": "jeudi 31 déc. 2026 · The National", "logos": ["BRENT", "IRN", "USD", "ARAMCO"], "reveal_at_word": w(t, "pétrole"), "count_dur": 1.0},
  {"type": "source", "text": TN}])
# 1
t = cur()
beat(clip("1"), [{"type": "date", "text": "VENDREDI 1ER JANVIER 2027 · DERNIÈRES INFOS", "until_beat": 1},
  {"type": "stock", "key": "BRENT", "name": "Brent · 90,33 $", "sub": "clôture jeu. 31/12 · contrat de mars", "pct": "+7,1 %", "up": True, "size": "big", "y": 1480, "at_word": w(t, "Brent")}])
# 2
t = cur()
beat(scr("2"), [{"type": "screen_counter", "logo": "BRENT", "kicker": "LE BRENT EN 2026", "value_from": 0, "value_to": 48, "decimals": 0,
   "prefix": "+", "suffix": " %", "color": "green", "pill": "PLUS FORTE HAUSSE DEPUIS 2021", "desc": "2025 : −18,5 % · " + TN}])
# 3
t = cur()
beat(clip("3"), [{"type": "news", "at_word": w(t, "Maison-Blanche"), "left": "WASHINGTON · MAISON-BLANCHE", "right": "31/12", "tag": "IRAN",
   "headline": "La Maison-Blanche envisage de nouvelles frappes sur l'Iran", "highlight": "nouvelles frappes", "sub": "selon le New York Times · " + SC}])
# 4
t = cur()
beat(clip("4"), [{"type": "news", "at_word": w(t, "imminent"), "left": "DONALD TRUMP", "right": "31/12", "tag": "DÉCLARATION",
   "headline": "« Rien d'imminent »… mais l'Iran « se comporte mal »", "highlight": "Rien d'imminent", "sub": "Reuters via " + EH}])
# 5
t = cur()
beat(clip("5"), [{"type": "bigtitle", "lines": ["TÉHÉRAN SE DIT PRÊT", "POUR LA GUERRE"], "at_word": w(t, "prêt")},
  {"type": "source", "text": TN}])
# 6
t = cur()
beat(clip("6"), [{"type": "bigtitle", "lines": ["POURQUOI UNE TELLE", "RÉACTION ?"], "at_word": w(t, "pourquoi")}])
# 7 CTA court
t = cur()
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 8
t = cur()
beat(clip("8"), [{"type": "bigtitle", "lines": ["BLOCUS AMÉRICAIN :", "EXPORTS STOPPÉS"], "at_word": w(t, "blocus")},
  {"type": "source", "text": "Kpler via " + TN}])
# 9
t = cur()
beat(scr("9"), [{"type": "screen_counter", "logo": "IRN", "kicker": "BARILS IRANIENS BLOQUÉS", "value_from": 0, "value_to": 43, "decimals": 0,
   "prefix": "", "suffix": " M", "color": "red", "pill": "REVENUS À ZÉRO APRÈS MI-JANVIER", "desc": "estimations Kpler · " + TN}])
# 10
t = cur()
beat(clip("10"), [{"type": "news", "at_word": w(t, "intercepté"), "left": "ARABIE SAOUDITE · COALITION", "right": "31/12", "tag": "HOUTHIS",
   "headline": "Des missiles houthis interceptés en direction de Riyad", "highlight": "interceptés", "sub": "Saudi Gazette via " + EH}])
# 11
t = cur()
beat(clip("11"), [{"type": "stock", "key": "ARAMCO", "name": "Saudi Aramco", "sub": "Arab Light : 8 $ sous la référence Oman/Dubaï", "size": "big", "y": 1480, "at_word": w(t, "Aramco")},
  {"type": "source", "text": "prix de janvier pour l'Asie · " + TN}])
# 12
t = cur()
beat(scr("12"), [{"type": "screen_counter", "logo": "USD", "kicker": "LE DOLLAR EN 2026", "value_from": 0, "value_to": 9.3, "decimals": 1,
   "prefix": "+", "suffix": " %", "color": "green", "pill": "INDICE DOLLAR · 107,46 PTS", "desc": "face aux grandes devises · " + SC}])
# 13
t = cur()
beat(two("13", "13b", "baril"), [{"type": "stock", "key": "EUR", "name": "Euro / dollar · 1,0544", "sub": "sur l'année 2026", "pct": "≈ −10 %", "up": False, "size": "big", "y": 1480, "at_word": w(t, "euro")},
  {"type": "source", "text": SC}])
# 14
t = cur()
beat(clip("14"), [{"type": "tickers", "title": "PRÉVISIONS POUR LE BRENT", "rows": [
  {"name": "EIA · moyenne 2027", "key": "USD", "pct": "85\u00a0$", "at_word": w(t, "banques"), "up": False},
  {"name": "Goldman Sachs · fin 2027", "key": "GS", "pct": "78\u00a0$", "at_word": w(t, "Goldman"), "up": False}]},
  {"type": "source", "text": TN}])
# 15
t = cur()
beat(clip("15"), [{"type": "bigtitle", "lines": ["LUNDI 4 JANVIER :", "RETOUR DES MARCHÉS"], "at_word": w(t, "lundi")},
  {"type": "source", "text": "stocks US (EIA) mercredi 6 janvier · " + EH}])
# 16
t = cur()
beat(clip("16"), [{"type": "bigtitle", "lines": ["FRAPPE OU ACCORD :", "QUI CÈDE LE PREMIER ?"], "at_word": 0}])
# 17 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Pétrole, Iran, Trump : ce qui se joue avant lundi",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
 cta="long", endcard={"duration": 1.2, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep160_petrole_iran", "date_label": "1er janvier 2027", "brand": "Invest Family Fr", "hook_type": "bignum",
 "hook_formula": "chiffre choc", "cta_angle": "Lundi les marchés rouvrent : chaque jour je fais le tri dans le bruit pour toi", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.thenationalnews.com/business/energy/2027/01/01/brent-posts-biggest-annual-gain-in-five-years-as-iran-looms-over-2027/",
  "https://easternherald.com/market/oil-prices-today-january-1-2027-brent-90-trump-iran-nothing-imminent/",
  "https://www.samuelandcotrading.com/morning-market-brief-1-january-2027-iran-talks-copper-tariff/"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
