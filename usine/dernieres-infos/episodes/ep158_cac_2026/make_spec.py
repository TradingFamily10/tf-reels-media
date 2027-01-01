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


II = "Idéal Investisseur · 31 déc. 2026"
FE = "France Épargne · 31 déc. 2026"
BO = "Boursorama · 31 déc. 2026"
# 0 hook question
t = cur()
beat(two("0", "0b", "gagné"), [{"type": "date", "text": "VENDREDI 1ER JANVIER 2027 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "bigtitle", "lines": ["TON PEA A-T-IL", "VRAIMENT GAGNÉ ?"], "at_word": 0},
  {"type": "stock", "key": "CAC", "name": "CAC 40", "sub": "bilan 2026 · hors dividendes", "pct": "+2,80 %", "up": True, "size": "big", "y": 1520, "at_word": w(t, "gagné")}])
# 1
t = cur()
beat(scr("1"), [{"type": "screen_counter", "logo": "CAC", "kicker": "LE CAC 40 EN 2026", "value_from": 0, "value_to": 2.8, "decimals": 1,
   "prefix": "+", "suffix": " %", "color": "green", "pill": "CLÔTURE DU 31/12 : 8 377,92 POINTS", "desc": "hors dividendes · " + II}])
# 2
t = cur()
beat(scr("2"), [{"type": "screen_duo", "a": {"kicker": "CAC 40 EN 2026", "logo": "CAC", "value_to": 2.8, "decimals": 1, "prefix": "+", "suffix": " %", "color": "green", "desc": "Paris · " + II},
  "b_at_word": w(t, "européennes"), "b": {"kicker": "STOXX EUROPE 600", "logo": "EUR", "value_to": 11.9, "decimals": 1, "prefix": "+", "suffix": " %", "color": "green", "desc": "actions européennes · " + FE}}])
# 3
t = cur()
beat(clip("3"), [{"type": "bigtitle", "lines": ["QUI A PLOMBÉ", "LA BOURSE DE PARIS ?"], "at_word": w(t, "qui")}])
# 4 CTA court
t = cur()
beat(clip("4"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 5
t = cur()
beat(two("5", "5b", "LVMH"), [{"type": "tickers", "title": "LE LUXE EN 2026", "rows": [
  {"name": "LVMH", "key": "MC", "pct": "-43,0 %", "at_word": w(t, "LVMH"), "up": False},
  {"name": "Hermès", "key": "RMS", "pct": "-43,8 %", "at_word": w(t, "Hermès"), "up": False},
  {"name": "Kering", "key": "KER", "pct": "-51,7 %", "at_word": w(t, "Kering"), "up": False}]},
  {"type": "source", "text": "hors dividendes · " + II}])
# 6
t = cur()
beat(clip("6"), [{"type": "news", "at_word": w(t, "chinoise"), "left": "BILAN 2026 · LUXE", "right": "31/12", "tag": "CAC 40",
   "headline": "Le luxe plombé par le recul de la clientèle chinoise et du Golfe", "highlight": "clientèle chinoise et du Golfe", "sub": FE}])
# 7
t = cur()
beat(clip("7"), [{"type": "stock", "key": "STLA", "name": "Stellantis", "sub": "de 9,40 € à 2,886 € · pire valeur du CAC 40", "pct": "-69,3 %", "up": False, "size": "big", "y": 1480, "at_word": w(t, "Stellantis")},
  {"type": "source", "text": II}])
# 8
t = cur()
beat(scr("8"), [{"type": "screen_counter", "logo": "STLA", "kicker": "PERTE NETTE DE STELLANTIS EN 2025", "value_from": 0, "value_to": 22, "decimals": 0,
   "prefix": "-", "suffix": " Md€", "color": "red", "pill": "DIVIDENDE 2026 SUSPENDU", "desc": "22,3 Md€ · dont 25,4 Md€ de charges exceptionnelles · " + II}])
# 9
t = cur()
beat(two("9", "9b", "TotalEnergies"), [{"type": "tickers", "title": "LES GAGNANTS DU CAC 40", "rows": [
  {"name": "STMicro", "key": "STM", "pct": "+86,3 %", "at_word": w(t, "STMicro"), "up": True},
  {"name": "TotalEnergies", "key": "TTE", "pct": "+44,7 %", "at_word": w(t, "TotalEnergies"), "up": True}]},
  {"type": "source", "text": "hors dividendes · " + FE}])
# 10
t = cur()
beat(clip("10"), [{"type": "stock", "key": "SOI", "name": "Soitec", "sub": "n°1 du SBF 120 en 2026", "pct": "+375 %", "up": True, "size": "big", "y": 1480, "at_word": w(t, "Soitec")},
  {"type": "source", "text": II}])
# 11
t = cur()
beat(clip("11"), [{"type": "bigtitle", "lines": ["DETTE FRANÇAISE", "+ PRÉSIDENTIELLE 2027"], "at_word": w(t, "dette")},
  {"type": "source", "text": II}])
# 12
t = cur()
beat(clip("12"), [{"type": "stock", "key": "BRENT", "name": "Pétrole Brent", "sub": "≈ 90 $ le baril · depuis fin 2025", "pct": "+46 %", "up": True, "y": 1480, "at_word": w(t, "Brent")},
  {"type": "source", "text": II}])
# 13
t = cur()
beat(clip("13"), [{"type": "tickers", "title": "31/12 : 4E BAISSE D'AFFILÉE", "rows": [
  {"name": "Dow Jones", "key": "DJI", "pct": "-0,88 %", "at_word": w(t, "Wall"), "up": False},
  {"name": "S&P 500", "key": "SPX", "pct": "-0,90 %", "at_word": w(t, "quatrième"), "up": False},
  {"name": "Nasdaq", "key": "NDAQ", "pct": "-0,96 %", "at_word": w(t, "baisse"), "up": False}]},
  {"type": "source", "text": BO}])
# 14
t = cur()
beat(clip("14"), [{"type": "bigtitle", "lines": ["4/01 : PARIS ROUVRE", "8/01 : EMPLOI US"], "at_word": w(t, "réouverture")}])
# 15
t = cur()
beat(clip("15"), [{"type": "bigtitle", "lines": ["2027 : LE LUXE REBONDIT…", "OU PARIS À LA TRAÎNE ?"], "at_word": 0}])
# 16 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Bilan 2026 du CAC 40 : gagnants, perdants et pièges pour 2027",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
 cta="long", endcard={"duration": 1.2, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep158_cac_2026", "date_label": "1er janvier 2027", "brand": "Invest Family Fr", "hook_type": "question",
 "hook_formula": "question directe", "cta_angle": "En 2027, ne regarde plus ton PEA en fin d'année : suis-le avec nous", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.ideal-investisseur.fr/bourse-cryptos/bourse-280-pour-le-cac-40-375-pour-soitec-69-pour-stellantis-les-grands-ecarts-de-2026-34380.html",
  "https://www.france-epargne.fr/news/cac-40-paris-gagne-moins-de-3-en-2026-contre-pres-de-12-pour-les-actions-europeennes",
  "https://www.boursorama.com/bourse/actualites/les-bourses-americaines-terminent-2026-en-baisse-pour-une-quatrieme-seance-consecutive-64c3f37ce95b0ebe09817a73c11cf019"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
