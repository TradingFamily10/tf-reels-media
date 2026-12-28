import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep124_ormuz_brent'
D = f'/home/claude/kit/episodes/{EP}'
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
def two(n, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(f"{n}b"), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)

t = cur()
TM = "Reuters via TalkMarkets · 18 déc. 2026"; TI = "Tilt · 19 déc. 2026"; SW = "Swingfolio · 19 déc. 2026"; SB = "Straits Daily Brief · 19 déc. 2026"

t = cur()
beat(two("0", "Et"),
 [{"type": "date", "text": "DIMANCHE 20 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["8 PÉTROLIERS FRAPPÉS", "EN 24 HEURES", "MAIS LE VRAI CHOC…"]},
  {"type": "stock", "key": "BRENT", "name": "Pétrole Brent", "sub": "vendredi 18 déc. · clôture", "pct": "90,02 $", "up": True, "size": "big", "y": 1520, "at_word": w(t, "pourtant")}])
t = cur()
beat(scr("1"),
 [{"type": "screen_counter", "kicker": "MISSILES TIRÉS", "value_from": 0, "value_to": 130, "decimals": 0,
   "prefix": "", "suffix": "", "color": "red", "pill": "EN 21 HEURES · VEN. 18-19 DÉC.", "desc": "au moins 130 missiles de croisière sur des pétroliers · " + TI + " · 8 pétroliers frappés le 17 déc. · " + TM}])
t = cur()
beat(clip("2"),
 [{"type": "news", "at_word": 0, "left": "GOLFE PERSIQUE", "right": "17 DÉC.", "tag": "PÉTROLIERS",
   "headline": "Au moins huit pétroliers frappés en 24 heures : Fujaïrah, Bassora et le détroit d'Ormuz", "highlight": "huit pétroliers",
   "sub": TM + " · " + TI}])
t = cur()
beat(clip("3"),
 [{"type": "stock", "key": "BRENT", "name": "Pétrole Brent", "sub": "clôture vendredi · +6 % sur la semaine", "pct": "90,02 $", "up": True, "size": "big", "y": 1480, "at_word": w(t, "Brent")},
  {"type": "source", "text": SW + " · " + SB}])
t = cur()
beat(scr("4"),
 [{"type": "screen_duo", "a": {"kicker": "BRENT · 30 AVRIL 2026", "logo": "BRENT", "value_to": 126.41, "decimals": 2, "suffix": " $", "color": "red", "desc": "pic à la fermeture du détroit · " + TM},
   "b_at_word": w(t, "126"), "b": {"kicker": "BRENT · 18 DÉC. 2026", "logo": "BRENT", "value_to": 90.02, "decimals": 2, "suffix": " $", "color": "gold", "desc": "≈ −29 % depuis le pic · " + SW}}])
t = cur()
beat(clip("5"), [{"type": "bigtitle", "lines": ["CALME SOUS", "LES MISSILES ?"], "at_word": w(t, "calme")}])
t = cur()
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(scr("7"),
 [{"type": "screen_counter", "logo": "BRENT", "kicker": "EXPORTS DU GOLFE", "value_from": 0, "value_to": 73, "decimals": 0,
   "suffix": " %", "color": "green", "pill": "DU NIVEAU D'AVANT-GUERRE", "desc": "semaine au 14 déc. 2026, routes de contournement comprises · Kpler via WSJ · TalkMarkets · 18 déc. 2026 · " + TI}])
t = cur()
beat(scr("8"),
 [{"type": "screen_counter", "logo": "BRENT", "kicker": "SURPLUS 2027 · AIE", "value_from": 0, "value_to": 2.5, "decimals": 1,
   "suffix": " M", "color": "cyan", "pill": "BARILS PAR JOUR EN TROP", "desc": "3,8 M prévus auparavant · AIE via TalkMarkets · 18 déc. 2026"}])
t = cur()
beat(clip("9"), [{"type": "bigtitle", "lines": ["LE VRAI PRIX :", "L'ASSURANCE"], "at_word": w(t, "assurance")}])
t = cur()
beat(scr("10"),
 [{"type": "screen_counter", "kicker": "ASSURANCE GUERRE", "value_from": 0, "value_to": 10, "decimals": 0,
   "suffix": " %", "color": "red", "pill": "6 À 10 % DE LA VALEUR DU NAVIRE", "desc": "cotations du marché · TalkMarkets · 18 déc. 2026"}])
t = cur()
beat(scr("11"),
 [{"type": "screen_duo", "a": {"kicker": "ORMUZ · AUJOURD'HUI", "value_to": 24, "decimals": 0, "suffix": "", "color": "red", "desc": "passages par jour environ · " + TI},
   "b_at_word": w(t, "85"), "b": {"kicker": "ORMUZ · AVANT LA CRISE", "value_to": 85, "decimals": 0, "suffix": "", "color": "cyan", "desc": "passages par jour · IMF PortWatch via " + SB}}])
t = cur()
beat(clip("12"),
 [{"type": "news", "at_word": 0, "left": "BCE", "right": "17 DÉC. 2026", "tag": "TAUX",
   "headline": "La BCE relève son taux de dépôt à 2,75 % : le choc énergétique « s'est révélé plus persistant »",
   "highlight": "plus persistant", "sub": "TalkMarkets · 18 déc. 2026 · Sesamedisk · 17 déc. 2026"}])
t = cur()
beat(scr("13"),
 [{"type": "screen_counter", "logo": "USD", "kicker": "HAUSSE DE LA FED", "value_from": 0, "value_to": 82.7, "decimals": 1,
   "suffix": " %", "color": "gold", "pill": "PROBABILITÉ EN JANVIER · CME FEDWATCH", "desc": SW + " · ≈ 83 % · TalkMarkets · 18 déc. 2026"}])
t = cur()
beat(clip("14"),
 [{"type": "ticket", "at_word": 0, "title": "MERCREDI 23 DÉCEMBRE", "subtitle": "La semaine de Noël",
   "rows": [["Inflation PCE (États-Unis)", "l'indicateur de la Fed", "USD"], ["Mardi 22", "confiance des ménages US", "USD"], ["Jeudi 24", "séance écourtée", "USD"]],
   "total": ["Vendredi 25", "marchés US fermés"]},
  {"type": "source", "text": SW + " · ABC Bourse · 18 déc. 2026"}])
t = cur()
beat(two("15", "calme"), [{"type": "bigtitle", "lines": ["CALME AVANT", "LA TEMPÊTE ?"], "at_word": w(t, "calme")}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Ormuz : ce qui fait vraiment le prix du baril",
   "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
 cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

DROP = {2, 9}  # beats retirés au montage pour la durée (Fujaïrah/Bassora, « le vrai prix… l'assurance »)
B = [b for i, b in enumerate(B) if i not in DROP]
spec = {"id": EP, "date_label": "20 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "breaking", "hook_formula": "personne n'en parle",
 "cta_angle": "Les missiles font les gros titres, les barils font les prix",
 "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": [
  "https://talkmarkets.com/article/oil-price-forecast-eight-tankers-hit-brent-still-under-90",
  "https://tilt.now/news/story/2026-12-19-iran-fires-over-130-cruise-missiles-at-hormuz-tankers-as-7hm3q435z0eelh61pgf0fkakf",
  "https://tilt.now/news/story/2026-12-19-iran-hits-eight-oil-tankers-in-24-hours-sending-brent-near-0v2qqqi3ss1koa6363dqa9fj9",
  "https://straits.live/briefs/2026-12-19",
  "https://swingfolio.com/daily/us/2026-12-19/weekend",
  "https://www.financialmarkets.com/article/financial-market-news-saturday-review-f890",
  "https://www.abcbourse.com/marches/newsContent/707904"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats ok")
