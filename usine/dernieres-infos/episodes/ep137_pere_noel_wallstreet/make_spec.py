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
CE = "CEO Economy · 24 déc. 2026"
ST = "StockTitan · 24 déc. 2026"
IV = "Investing.com · déc. 2026"
QT = "Quantral · nov. 2026"
KT = "Kitco · 24 déc. 2026"
# 0 hook chip
t = cur()
beat(two("0", "0b", "pourtant"),
 [{"type": "date", "text": "VENDREDI 25 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "bigtitle", "lines": ["TAUX À 5 %…", "LA BOURSE EN FÊTE"], "at_word": 0},
  {"type": "stock", "key": "USD", "name": "S&P 500", "sub": "jeudi 24 déc. · séance écourtée", "pct": "+0,71 %", "up": True, "size": "big", "y": 1500, "at_word": w(t, "pourtant")}])
# 1
t = cur()
beat(scr(1), [{"type": "screen_counter", "logo": "USD", "kicker": "S&P 500 · CLÔTURE DU 24 DÉC.", "value_from": 7378, "value_to": 7431, "decimals": 0,
   "suffix": " pts", "color": "green", "pill": "+0,71 % · DOW JONES +0,86 %", "desc": f"séance écourtée · {CE} · {ST}"}])
# 3
t = cur()
beat(clip(3), [{"type": "bigtitle", "lines": ["JOUR 1 DU RALLYE", "DU PÈRE NOËL"], "at_word": w(t, "premier")}])
# 4
t = cur()
beat(clip(4), [{"type": "ticket", "at_word": w(t, "7"), "title": "LE RALLYE DU PÈRE NOËL", "subtitle": "les 7 séances autour du Nouvel An",
   "rows": [["Début", "jeu. 24 déc. 2026", "USD"], ["Fin", "mar. 5 janv. 2027", "USD"]],
   "total": ["Séances", "7"]},
  {"type": "source", "text": f"{QT} · {IV}"}])
# 5
t = cur()
beat(scr(5), [{"type": "screen_duo",
   "a": {"kicker": "RALLYE DU PÈRE NOËL", "logo": "USD", "value_to": 1.3, "decimals": 1, "suffix": " %", "color": "green", "desc": "gain moyen du S&P 500 depuis 1950 · " + QT},
   "b_at_word": w(t, "Cinq"),
   "b": {"kicker": "7 SÉANCES ORDINAIRES", "logo": "USD", "value_to": 0.25, "decimals": 2, "suffix": " %", "color": "gold", "desc": "gain moyen · " + IV}}])
# 6
t = cur()
beat(scr(6), [{"type": "screen_counter", "logo": "USD", "kicker": "EN HAUSSE DEPUIS 1950", "value_from": 0, "value_to": 58, "decimals": 0,
   "suffix": " / 76", "color": "green", "pill": "≈ 3 FOIS SUR 4", "desc": f"S&P 500 sur la fenêtre du rallye · {IV}"}])
# 7
t = cur()
beat(clip(7), [{"type": "bigtitle", "lines": ["POURQUOI CETTE", "ANNÉE COMPTE ?"], "at_word": 1}])
# 8 CTA court
t = cur()
beat(clip(8), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 9
t = cur()
beat(clip(9), [{"type": "ticket", "at_word": w(t, "raté"), "title": "LE PÈRE NOËL A RATÉ…", "subtitle": "S&P 500 sur les 7 séances du rallye",
   "rows": [["Fin 2023", "−0,88 %", "USD"], ["Fin 2024", "−0,53 %", "USD"], ["Fin 2025", "−0,11 %", "USD"]],
   "total": ["Ratés d'affilée", "3, une 1re"]},
  {"type": "source", "text": f"{QT} · {IV}"}])
# 10
t = cur()
beat(clip(10), [{"type": "news", "at_word": 0, "left": "WALL STREET", "right": "LE DICTON",
   "tag": "LE VIEUX DICTON DES TRADERS", "headline": "« Si le Père Noël ne passe pas, les ours peuvent débarquer à Wall Street »",
   "highlight": "les ours", "sub": f"« If Santa Claus should fail to call, bears may come to Broad and Wall » · {IV}"}])
# 11
t = cur()
beat(scr(11), [{"type": "screen_counter", "logo": "USD", "kicker": "TAUX AMÉRICAIN À 10 ANS", "value_from": 4.8, "value_to": 5.04, "decimals": 2,
   "suffix": " %", "color": "red", "pill": "PLUS HAUT DEPUIS LE 3 DÉC.", "desc": f"{KT} · {CE}"}])
# 12
t = cur()
beat(scr(12), [{"type": "screen_counter", "logo": "USD", "kicker": "FED : HAUSSE EN JANVIER ?", "value_from": 0, "value_to": 85, "decimals": 0,
   "suffix": " %", "color": "red", "pill": "PROBABILITÉ VUE PAR LE MARCHÉ", "desc": f"inflation PCE sous-jacente à 3,4 % · {KT}"}])
# 13
t = cur()
beat(clip(13), [{"type": "news", "at_word": w(t, "Trump"), "left": "ÉTATS-UNIS / CHINE", "right": "24 DÉC. 2026",
   "tag": "PUCES D'IA", "headline": "Trump promet de signer la loi qui interdit la vente des puces d'IA les plus puissantes à la Chine",
   "highlight": "promet de signer", "sub": f"« Une loi qui peut causer beaucoup de problèmes », reconnaît-il · {ST}"}])
# 14
t = cur()
beat(clip(14), [{"type": "tickers", "title": "JEUDI 24 DÉC. · PUCES ET TERRES RARES", "rows": [
   {"name": "Intel", "pct": "−1,60 %", "at_word": w(t, "puces"), "key": "INTC"},
   {"name": "Applied Mat.", "pct": "−1,52 %", "at_word": w(t, "reculent"), "key": "AMAT"},
   {"name": "MP Materials", "pct": "+3,69 %", "at_word": w(t, "MP"), "key": "MP"}]},
  {"type": "source", "text": f"Chine : menace de contre-mesures · {ST} · {CE}"}])
# 15
t = cur()
beat(clip(15), [{"type": "ticket", "at_word": 0, "title": "À SURVEILLER", "subtitle": "la suite du rallye",
   "rows": [["Lun. 28 déc.", "Réouverture de Wall Street", "USD"], ["Mar. 5 janv.", "Dernière séance du rallye", "USD"]],
   "total": ["Verdict", "5 janvier"]},
  {"type": "source", "text": f"{ST} · {QT}"}])
# 16
t = cur()
beat(clip(16), [{"type": "bigtitle", "lines": ["LE PÈRE NOËL…", "OU LES OURS ?"], "at_word": 1}])
# 17 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Rallye du Père Noël : le point séance par séance",
   "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
   cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
spec = {"id": "ep137_pere_noel_wallstreet", "date_label": "25 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "chip", "hook_formula": "contre-intuitif",
 "cta_angle": "Pendant les fêtes, les marchés ne dorment jamais vraiment",
 "cta_type": "notif_scroll", "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://ceoeconomy.com/article/nyse-market-close-2026-12-24",
  "https://www.stocktitan.net/articles/stock-market-today-live-december-24-2026",
  "https://www.investing.com/analysis/santa-claus-rally-2026-what-76-years-of-sp-500-data-say-about-this-years-window-200692681",
  "https://quantral.com/learn/santa-claus-rally",
  "https://www.kitco.com/news/article/2026-12-24/gold-and-silver-extend-gains-dollar-eases-us-china-trade-truce-lifts"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
