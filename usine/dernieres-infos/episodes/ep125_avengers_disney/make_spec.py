import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep125_avengers_disney'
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
DI = "Disney · 20 déc. 2026"; GMA = "ABC News / GMA · 20 déc. 2026"; YH = "Yahoo · 20 déc. 2026"; DTB = "Disney Tourist Blog · 20 déc. 2026"
SA = "StockAnalysis · 18-19 déc. 2026"; INV = "Investing.com · 20 déc. 2026"
t = cur()
beat(two("0", "Pour"),
 [{"type": "date", "text": "LUNDI 21 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "bigtitle", "lines": ["975 M$ EN 3 JOURS", "MALGRÉ LA CRITIQUE ?"], "at_word": 0},
  {"type": "stock", "key": "DIS", "name": "Disney", "sub": "Avengers · monde · 18-20 déc.", "pct": "975 M$", "up": True, "y": 1520, "at_word": w(t, "975")}])
t = cur()
beat(clip("1"),
 [{"type": "news", "at_word": 0, "left": "BOX-OFFICE", "right": "20 DÉC. 2026", "tag": "ÉTATS-UNIS",
   "headline": "Avengers: Doomsday signe le plus gros démarrage de l'histoire en Amérique du Nord", "highlight": "plus gros démarrage",
   "sub": DI + " · " + GMA}])
t = cur()
beat(scr("2"),
 [{"type": "screen_duo", "a": {"kicker": "SPIDER-MAN · JUILLET 2026", "value_to": 360, "decimals": 0, "suffix": " M$", "color": "cyan", "desc": "ancien record nord-américain · " + GMA},
   "b_at_word": w(t, "Spider-Man"), "b": {"kicker": "AVENGERS: DOOMSDAY", "logo": "DIS", "value_to": 365, "decimals": 0, "suffix": " M$", "color": "gold", "desc": "18-20 déc. 2026, estimation · " + DI}}])
t = cur()
beat(scr("3"),
 [{"type": "screen_duo", "a": {"kicker": "ENDGAME · 2019", "logo": "DIS", "value_to": 1224, "decimals": 0, "suffix": " M$", "color": "gold", "desc": "record mondial de démarrage · " + GMA},
   "b_at_word": w(t, "Endgame"), "b": {"kicker": "DOOMSDAY · 2026", "logo": "DIS", "value_to": 975, "decimals": 0, "suffix": " M$", "color": "cyan", "desc": "dont 610 M$ hors Amérique du Nord · " + GMA}}])
t = cur()
beat(scr("4"),
 [{"type": "screen_counter", "kicker": "CRITIQUES POSITIVES", "value_from": 0, "value_to": 41, "decimals": 0, "suffix": " %", "color": "red",
   "pill": "ROTTEN TOMATOES · 308 CRITIQUES", "desc": "Metacritic : 39/100 · " + DTB + " · " + YH}])
t = cur()
beat(clip("5"),
 [{"type": "bigtitle", "lines": ["NOTE DU PUBLIC : B", "LA PIRE DES AVENGERS"], "at_word": 6},
  {"type": "source", "text": "CinemaScore · " + DTB}])
t = cur()
beat(clip("6"),
 [{"type": "bigtitle", "lines": ["MAL AIMÉ…", "4 000 SALLES PLEINES ?"], "at_word": w(t, "comment")},
  {"type": "source", "text": "4 020 salles en Amérique du Nord · " + DTB}])
t = cur()
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(clip("8"),
 [{"type": "bigtitle", "lines": ["LA RÉPONSE :", "LA MARQUE"], "at_word": 0},
  {"type": "stock", "key": "DIS", "name": "Marvel (Disney)", "sub": "les 5 plus gros démarrages mondiaux", "pct": "TOP 5", "up": True, "y": 1500, "at_word": w(t, "Marvel")},
  {"type": "source", "text": GMA}])
t = cur()
beat(two("9", "plus"),
 [{"type": "ticket", "at_word": 0, "title": "LA FACTURE", "subtitle": "Avengers: Doomsday (estimations)",
   "rows": [["Production", "≈ 400 M$", "DIS"], ["Promotion", "> 150 M$", "DIS"]],
   "total": ["Total", "> 550 M$"]},
  {"type": "source", "text": DTB + " · Variety via " + YH}])
t = cur()
beat(scr("10"),
 [{"type": "screen_counter", "kicker": "DUNE 3 · DÉMARRAGE", "value_from": 0, "value_to": 78, "decimals": 0, "suffix": " M$", "color": "gold",
   "pill": "PLUS GROS WEEK-END COMBINÉ DE L'HISTOIRE", "desc": "Amérique du Nord, 18-20 déc. 2026 · " + YH + " · " + GMA}])
t = cur()
beat(clip("11"),
 [{"type": "stock", "key": "DIS", "name": "Disney", "sub": "16 déc. · premières critiques négatives", "pct": "en baisse", "up": False, "size": "big", "y": 1480, "at_word": w(t, "Disney")},
  {"type": "source", "text": SA}])
t = cur()
beat(scr("12"),
 [{"type": "screen_counter", "logo": "DIS", "kicker": "DISNEY · CLÔTURE VEN. 18 DÉC.", "value_from": 100, "value_to": 129.12, "decimals": 2, "suffix": " $", "color": "green",
   "pill": "+2,18 % SUR LA SÉANCE", "desc": "52 semaines : 92,19 $ – 134,39 $ · capitalisation ≈ 220 Md$ · " + SA}])
t = cur()
beat(clip("13"),
 [{"type": "news", "at_word": 0, "left": "BANK OF AMERICA", "right": "15 DÉC. 2026", "tag": "DISNEY",
   "headline": "Bank of America relève son objectif de cours sur Disney de 135 à 195 dollars", "highlight": "195 dollars",
   "sub": SA + " · objectif d'analyste, pas une prévision"}])
t = cur()
beat(clip("14"),
 [{"type": "ticket", "at_word": 0, "title": "LA SEMAINE DE NOËL", "subtitle": "Wall Street",
   "rows": [["Lundi 21", "ouverture 15 h 30", "DIS"], ["Mercredi 23", "inflation PCE (Fed)", "USD"], ["Jeudi 24", "séance écourtée", "USD"]],
   "total": ["Vendredi 25", "marchés US fermés"]},
  {"type": "source", "text": INV}])
t = cur()
beat(two("15", "ou"), [{"type": "bigtitle", "lines": ["EFFET AVENGERS…", "OU FEU DE PAILLE ?"], "at_word": w(t, "porter")}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Avengers : quel effet sur l'action Disney ?",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
 cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "21 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "question", "hook_formula": "question directe",
 "cta_angle": "Derrière chaque gros titre, il y a une action qui bouge",
 "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": [
  "https://thewaltdisneycompany.com/news/avengers-doomsday-record-box-office-opening/",
  "https://www.goodmorningamerica.com/culture/story/avengers-doomsday-breaks-box-office-records-139078702",
  "https://www.yahoo.com/entertainment/movies/article/avengers-doomsday-shatters-us-box-office-records-winning-dunesday-rivalry-211627178.html",
  "https://www.disneytouristblog.com/avengers-doomsday-breaks-box-office-opening-record-despite-divided-audience-critic-reviews/",
  "https://stockanalysis.com/stocks/dis/",
  "https://www.investing.com/news/stock-market-news/investingcoms-stocks-to-watch-in-the-week-ahead-december-2125-2026-5097170"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats ok")
