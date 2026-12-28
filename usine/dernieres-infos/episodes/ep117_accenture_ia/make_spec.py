import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
D = '/home/claude/kit/episodes/ep117_accenture_ia'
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
def clip(n): return {"clip": f"b{n}.mp4", "ss": SS.get(n, 1), "cx": CX.get(n, 0.5), "inset": 0}
def scr(n): return {"screen": True, "under": clip(n)}
B = []; it = iter(T); t = ""
def two(n, word, k=0): return {"shots": [clip(n), dict(clip(n + "b"), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)
def cur(): return T[len(B)][0]
ACN = "Accenture · 17 déc. 2026"; UP = "Upside · 16 déc. 2026"; INV = "Investing.com · 16 déc. 2026"; IZ = "Invezz · 17 déc. 2026"

t = cur()
beat(two("0", "pourtant"),
 [{"type": "date", "text": "JEUDI 17 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "bigtitle", "lines": ["MIEUX QUE PRÉVU…", "ET POURTANT"], "at_word": 0},
  {"type": "stock", "key": "ACN", "name": "Accenture", "sub": "depuis le 1er janv. · au 15 déc. · Upside", "pct": "−15,1 %", "up": False, "size": "big", "y": 1500, "at_word": w(t, "fondu")}])
t = cur()
beat({"clip": "b1.mp4", "ss": SS.get("1", 1), "cx": CX.get("1", 0.5), "inset": 0},
 [{"type": "stock", "key": "ACN", "name": "Accenture", "sub": "mercredi 16 déc. · 217,68 $", "pct": "−4,4 %", "up": False, "y": 1450, "at_word": w(t, "mercredi")},
  {"type": "source", "text": f"baisse en séance mercredi · {INV}"}])
t = cur()
beat(scr("2"),
 [{"type": "screen_counter", "logo": "ACN", "kicker": "SALARIÉS D'ACCENTURE", "value_from": 0, "value_to": 815000, "decimals": 0, "suffix": "", "color": "gold", "pill": "GÉANT MONDIAL DU CONSEIL", "desc": f"environ 815 000 personnes · {ACN}"}])
t = cur()
beat(two("3", "travail"),
 [{"type": "bigtitle", "lines": ["ET SI L'IA", "REMPLAÇAIT", "LES CONSULTANTS ?"], "at_word": w(t, "peur")},
  {"type": "source", "text": f"crainte d'un bouleversement du secteur (Citi) · {UP}"}])
t = cur()
beat(clip("4"),
 [{"type": "bigtitle", "lines": ["CE MIDI,", "QU'A-T-ELLE ANNONCÉ ?"], "at_word": 0}])
t = cur()
beat(clip("5"),
 [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(scr("6"),
 [{"type": "screen_duo",
   "a": {"kicker": "CA ATTENDU", "value_to": 19.35, "decimals": 2, "suffix": " Md$", "color": "gold", "desc": f"consensus MarketBeat · {UP}"},
   "b_at_word": w(t, "dollars"),
   "b": {"kicker": "PUBLIÉ CE JEUDI", "logo": "ACN", "value_to": 19.44, "decimals": 2, "suffix": " Md$", "color": "green", "desc": f"+5 % à changes constants · {ACN}"}}])
t = cur()
beat(clip("7"),
 [{"type": "tickers", "title": "ACCENTURE · 1ER TRIMESTRE", "rows": [
   {"key": "ACN", "name": "Commandes", "pct": "21,45 Md$", "up": True, "at_word": w(t, "commandes")},
   {"name": "Contrats > 100 M$", "pct": "32", "up": True, "at_word": w(t, "contrats")}]},
  {"type": "source", "text": f"commandes +4 % à changes constants · {ACN}"}])
t = cur()
beat(scr("8"),
 [{"type": "screen_counter", "logo": "ACN", "kicker": "MARGE OPÉRATIONNELLE", "value_from": 0, "value_to": 17.2, "decimals": 1, "suffix": " %", "color": "green", "pill": "+1,9 POINT SUR UN AN", "desc": f"15,3 % un an plus tôt · {ACN}"}])
t = cur()
beat(two("9", "commandes"),
 [{"type": "bigtitle", "lines": ["UN CHIFFRE MANQUE :", "LES COMMANDES IA"], "at_word": w(t, "manque")}])
t = cur()
beat(clip("10"),
 [{"type": "news", "at_word": 0, "left": "UPSIDE", "right": "16 DÉC. 2026", "tag": "ACCENTURE", "headline": "Les commandes liées à l'IA ne sont plus publiées depuis décembre 2025", "highlight": "plus publiées", "sub": f"dernier chiffre : 2,2 Md$ · {UP}"}])
t = cur()
beat(two("11", "Paris"),
 [{"type": "stock", "key": "CAP", "name": "Capgemini", "sub": "Paris · depuis le 1er janv. · au 15 déc.", "pct": "−13,0 %", "up": False, "size": "big", "y": 1480, "at_word": w(t, "Capgemini")},
  {"type": "source", "text": f"cours au 15 déc. 2026 · {UP}"}])
t = cur()
beat(scr("12"),
 [{"type": "screen_counter", "logo": "CAP", "kicker": "CAPGEMINI A SUIVI", "value_from": 0, "value_to": 6, "decimals": 0, "suffix": " / 8", "color": "gold", "pill": "LA DIRECTION D'ACCENTURE", "desc": f"8 publications depuis déc. 2024 · même sens le jour des résultats · {UP}"}])
t = cur()
beat(clip("13"),
 [{"type": "tickers", "title": "JOUR DES RÉSULTATS", "rows": [
   {"key": "ACN", "name": "18 juin", "pct": "−18 %", "up": False, "at_word": w(t, "Accenture")},
   {"key": "CAP", "name": "18 juin", "pct": "−8,9 %", "up": False, "at_word": w(t, "Capgemini")},
   {"key": "ACN", "name": "1er oct.", "pct": "+15,8 %", "up": True, "at_word": w(t, "octobre")},
   {"key": "CAP", "name": "1er oct.", "pct": "+7,4 %", "up": True, "at_word": w(t, "+7")}]},
  {"type": "source", "text": f"Accenture −17,97 % / +15,78 % · Capgemini −8,87 % / +7,38 % · {UP}"}])
t = cur()
beat(scr("14"),
 [{"type": "screen_counter", "logo": "ACN", "kicker": "MOUVEMENT ATTENDU", "value_from": 0, "value_to": 8, "decimals": 0, "prefix": "± ", "suffix": " %", "color": "gold", "pill": "OUVERTURE DE WALL STREET · 15 H 30", "desc": f"options sur Accenture : environ 8 %, à la hausse comme à la baisse · {IZ}"}])
t = cur()
beat(two("15", "vider"),
 [{"type": "bigtitle", "lines": ["L'IA VA VIDER", "LE CONSEIL…", "OU LE REMPLIR ?"], "at_word": w(t, "vider")}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Accenture : mon analyse des résultats est en ligne", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
 cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep117_accenture_ia", "date_label": "17 décembre 2026", "brand": "Invest Family Fr", "hook_type": "chip",
 "hook_formula": "contre-intuitif", "cta_angle": "Plus de 22 000 personnes ont déjà une longueur d'avance. Il ne manque que toi.",
 "cta_type": "notif_scroll", "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.sec.gov/Archives/edgar/data/0001467373/000146737326000056/q1fy27earnings8-kexhibit.htm",
  "https://finance.yahoo.com/markets/stocks/articles/accenture-reports-first-quarter-fiscal-113800121.html",
  "https://www.upside24.com/articles/accenture-resultats-17-decembre-capgemini",
  "https://ca.investing.com/news/stock-market-news/why-is-accenture-stock-sliding-today-93CH-5017282",
  "https://invezz.com/fr/actualites/2026/12/17/le-nasdaq-100-gagne-460-points-en-preouverture-5-reperes-avant-wall-street/"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
