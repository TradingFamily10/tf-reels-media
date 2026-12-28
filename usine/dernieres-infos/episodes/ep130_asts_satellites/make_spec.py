import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
D = '/home/claude/kit/episodes/ep130_asts_satellites'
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
def two(n, n2, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(n2), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)

FXL = "FX Leaders · 22 déc. 2026"; MM = "Money Morning · 22 déc. 2026"; IBT = "IBTimes · 21 déc. 2026"
INV = "Invezz · 21 déc. 2026"; PRO = "Proactive (Yahoo Finance) · 21 déc. 2026"; YF = "Yahoo Finance · 22 déc. 2026"
BZ = "Benzinga · 21 déc. 2026"

t = cur()
beat(scr("0"),
 [{"type": "date", "text": "MARDI 22 DÉCEMBRE 2026 · AVANT WALL STREET", "until_beat": 0},
  {"type": "screen_logos", "kicker": "AST SPACEMOBILE · LUNDI 21 DÉC.", "value_from": 0, "value_to": 17, "decimals": 0,
   "prefix": "+", "suffix": " %", "color": "green", "pill": "CHOISI PAR AT&T, VERIZON ET T-MOBILE",
   "keys": ["ASTS", "T", "VZ", "TMUS"], "desc": "+16,75 % à la clôture · " + FXL + " · " + MM}])
t = cur()
beat(scr("1"),
 [{"type": "screen_duo", "a": {"kicker": "VENDREDI 18 DÉC.", "logo": "ASTS", "value_to": 28.12, "decimals": 2, "suffix": " $", "color": "gold", "desc": "clôture · " + IBT},
   "b_at_word": w(t, "clôturé"), "b": {"kicker": "LUNDI 21 DÉC.", "logo": "ASTS", "value_to": 32.83, "decimals": 2, "suffix": " $", "color": "green", "desc": "plus haut 35,46 $ · " + FXL}}])
t = cur()
beat(clip("2"),
 [{"type": "tickers", "title": "LA CO-ENTREPRISE DES 3 OPÉRATEURS", "rows": [
    {"name": "AT&T", "pct": "associé", "up": True, "at_word": w(t, "trois"), "key": "T"},
    {"name": "Verizon", "pct": "associé", "up": True, "at_word": w(t, "rivaux"), "key": "VZ"},
    {"name": "T-Mobile", "pct": "associé", "up": True, "at_word": w(t, "alliés"), "key": "TMUS"}]},
  {"type": "source", "text": "co-entreprise annoncée en mai · " + INV}])
t = cur()
beat(clip("3"),
 [{"type": "bigtitle", "lines": ["LÀ OÙ TON TÉLÉPHONE", "NE CAPTE RIEN"], "at_word": w(t, "cible")}])
t = cur()
beat({"shots": [clip("5"), dict(clip("5b"), at_word=w(t, "océan"))]},
 [{"type": "ticket", "at_word": w(t, "reste"), "title": "LES ZONES BLANCHES DES ÉTATS-UNIS", "subtitle": "≈ 500 000 miles² ≈ 1,3 million de km²",
   "rows": [["Routes rurales", "pas de réseau terrestre", "USD"], ["Parcs nationaux", "montagnes, forêts", "USD"], ["Océan", "côtes, eaux ouvertes", "USD"]],
   "total": ["Solution visée", "satellite → smartphone"]},
  {"type": "source", "text": INV + " · " + PRO}])
t = cur()
beat(clip("6"),
 [{"type": "bigtitle", "lines": ["CE PETIT ACTEUR…", "PLUTÔT QUE LE GÉANT ?"], "at_word": w(t, "pourquoi")}])
t = cur()
beat(clip("7"),
 [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(clip("8"),
 [{"type": "stock", "key": "SPCX", "name": "SpaceX", "sub": "plans dévoilés en août · rival possible", "pct": "Starlink", "up": True, "size": "big", "y": 1440, "at_word": w(t, "SpaceX")},
  {"type": "source", "text": "accord non exclusif : SpaceX, Amazon Leo, Viasat restent en lice · " + INV}])
t = cur()
beat(scr("9"),
 [{"type": "screen_duo", "a": {"kicker": "EN ORBITE AUJOURD'HUI", "logo": "ASTS", "value_to": 13, "decimals": 0, "suffix": "", "color": "gold", "desc": "satellites BlueBird · " + BZ},
   "b_at_word": w(t, "vise"), "b": {"kicker": "OBJECTIF MI-2027", "logo": "ASTS", "value_to": 45, "decimals": 0, "suffix": "", "color": "green", "desc": "satellites · " + FXL}}])
t = cur()
beat(scr("11"),
 [{"type": "screen_duo", "a": {"kicker": "CA · 3e TRIM. 2025", "logo": "ASTS", "value_to": 14.7, "decimals": 1, "suffix": " M$", "color": "gold", "desc": IBT},
   "b_at_word": w(t, "bondi"), "b": {"kicker": "CA · 3e TRIM. 2026", "logo": "ASTS", "value_to": 42.3, "decimals": 1, "suffix": " M$", "color": "green", "desc": "+187 % sur un an · " + IBT}}])
t = cur()
beat(clip("12"),
 [{"type": "news", "at_word": 0, "left": "CO-ENTREPRISE AT&T · VERIZON · T-MOBILE", "right": "21 DÉC. 2026", "tag": "À SAVOIR",
   "headline": "Un accord de principe, non exclusif : les contrats restent à signer", "highlight": "non exclusif",
   "sub": "service commercial visé en 2027 · " + PRO + " · " + INV}])
t = cur()
beat(clip("13"),
 [{"type": "stock", "key": "ASTS", "name": "AST SpaceMobile", "sub": "vs record de mai (133,86 $)", "pct": "≈ −74 %", "up": False, "size": "big", "y": 1440, "at_word": w(t, "action")},
  {"type": "source", "text": "plus de −55 % depuis le 1er janvier · " + IBT + " · " + PRO}])
t = cur()
beat(clip("15"),
 [{"type": "ticket", "at_word": 0, "title": "À SURVEILLER", "subtitle": "heure de Paris",
   "rows": [["Mardi 22 · 15 h 30", "ouverture de Wall Street", "NDAQ"], ["Mardi 22 · 16 h", "confiance des consommateurs US", "USD"], ["Mercredi 23 · 14 h 30", "inflation PCE de novembre", "USD"]],
   "total": ["Futures Nasdaq ce matin", "−1 %"]},
  {"type": "source", "text": YF}])
t = cur()
beat({"shots": [clip("16"), dict(clip("16b"), at_word=w(t, "géant"))]},
 [{"type": "bigtitle", "lines": ["LE PETIT CHALLENGER…", "FACE AU GÉANT ?"], "at_word": 1}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Satellites : qui gagne la course au réseau depuis l'espace ?", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
   "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
 cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep130_asts_satellites", "date_label": "22 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "logowall", "hook_formula": "chiffre choc",
 "cta_angle": "Les vrais coups de théâtre se jouent en coulisses", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.fxleaders.com/news/2026/12/22/asts-stock-news-satellite-partnership-att-verizon-tmobile/",
  "https://moneymorning.com/2026/12/22/ast-spacemobile-att-verizon-tmobile-jv-partner-december-2026",
  "https://www.ibtimes.com.au/ast-spacemobile-shares-carrier-satellite-partner-1881355",
  "https://invezz.com/en-ae/news/2026/12/21/ast-spacemobile-stock-surges-24percent-after-atandampt-verizon-and-t-mobile-deal/",
  "https://finance.yahoo.com/technology/articles/ast-spacemobile-shares-surge-21-155800536.html",
  "https://www.benzinga.com/trading-ideas/movers/26/12/64341602/ast-spacemobile-stock-soars-monday-heres-why",
  "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-december-22-dow-sp-500-nasdaq-chip-stocks-090406995.html"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
