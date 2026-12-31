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

HM = "historyofmarket.com · clôture du 30 déc. 2026"
IV = "Investing.com · 31 déc. 2026"
FF = "FinanceFeeds · 25 déc. 2026"
XT = "XTB · 31 déc. 2026"
# 0 hook chip
t = cur()
beat(two("0", "0b", "pourtant"), [{"type": "date", "text": "JEUDI 31 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "bigtitle", "lines": ["2026, L'ANNÉE", "DE L'IA… ET POURTANT"], "at_word": 0},
  {"type": "stock", "key": "MRNA", "name": "Moderna", "sub": "n°1 du S&P 500 en 2026 · " + HM, "pct": "+781 %", "up": True, "size": "big", "y": 1520, "at_word": w(t, "meilleure")}])
# 1
t = cur()
beat(scr("1"), [{"type": "screen_counter", "logo": "MRNA", "kicker": "MODERNA DEPUIS LE 1ER JANVIER", "value_from": 0, "value_to": 781, "decimals": 0,
   "prefix": "+", "suffix": " %", "color": "green", "pill": "MEILLEURE ACTION DU S&P 500 EN 2026", "desc": "dividendes réinvestis · " + HM}])
# 2
t = cur()
beat(clip("2"), [{"type": "stock", "key": "DJI", "name": "Dow Jones", "sub": "49 962 points · clôture mer. 30/12", "pct": "-0,98 %", "up": False, "y": 1480, "at_word": w(t, "Dow")},
  {"type": "source", "text": IV}])
# 3
t = cur()
beat(scr("3"), [{"type": "screen_duo", "a": {"kicker": "S&P 500 EN 2026", "logo": "SPX", "value_to": 7.1, "decimals": 1, "prefix": "+", "suffix": " %", "color": "green", "desc": "à une séance de la fin d'année · " + IV},
  "b_at_word": w(t, "165"), "b": {"kicker": "ACTIONS EN BAISSE EN 2026", "logo": "SPX", "value_to": 165, "decimals": 0, "prefix": "", "suffix": "", "color": "red", "desc": "sur 497 sociétés classées · " + HM}}])
# 4
t = cur()
beat(two("4", "4b", "Dell"), [{"type": "tickers", "title": "LE PODIUM DERRIÈRE MODERNA", "rows": [
  {"name": "Okta", "key": "OKTA", "pct": "+193,8 %", "at_word": w(t, "Okta"), "up": True},
  {"name": "Dell", "key": "DELL", "pct": "+188,5 %", "at_word": w(t, "Dell"), "up": True},
  {"name": "Sandisk", "key": "SNDK", "pct": "+188,3 %", "at_word": w(t, "Sandisk"), "up": True}]},
  {"type": "source", "text": "depuis le 1er janvier · " + HM}])
# 5
t = cur()
beat(clip("5"), [{"type": "bigtitle", "lines": ["UN LABO DU COVID", "DEVANT L'IA ?"], "at_word": w(t, "comment")}])
# 6 CTA court
t = cur()
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 7
t = cur()
beat(clip("7"), [{"type": "tickers", "title": "LE VACCIN CONTRE LE MÉLANOME", "rows": [
  {"name": "Moderna", "key": "MRNA", "pct": "ARN messager", "at_word": w(t, "vaccin"), "up": True},
  {"name": "Merck", "key": "MRK", "pct": "partenaire", "at_word": w(t, "Merck"), "up": True}]},
  {"type": "source", "text": "intismeran autogene · " + FF}])
# 8
t = cur()
beat(clip("8"), [{"type": "stock", "key": "MRNA", "name": "Moderna", "sub": "en une séance · 19 août 2026 · résultats de phase 3", "pct": "+177 %", "up": True, "size": "big", "y": 1480, "at_word": w(t, "bondir")},
  {"type": "source", "text": FF}])
# 9
t = cur()
beat(scr("9"), [{"type": "screen_counter", "logo": "MRK", "kicker": "RISQUE DE RÉCIDIVE OU DE DÉCÈS", "value_from": 0, "value_to": 42, "decimals": 0,
   "prefix": "-", "suffix": " %", "color": "green", "pill": "AVEC KEYTRUDA · ESSAI DE 1 137 PATIENTS", "desc": "par rapport au Keytruda seul · Reuters via " + FF}])
# 10
t = cur()
beat(clip("10"), [{"type": "news", "at_word": w(t, "FDA"), "left": "FDA · ÉTATS-UNIS", "right": "22/12", "tag": "EXAMEN PRIORITAIRE",
   "headline": "Le vaccin de Moderna et Merck obtient un examen prioritaire, décision d'ici le 28 juin 2027", "highlight": "examen prioritaire", "sub": FF}])
# 11
t = cur()
beat(clip("11"), [{"type": "stock", "key": "FICO", "name": "Fair Isaac (FICO)", "sub": "dernière du S&P 500 en 2026 · clôture 30/12", "pct": "-64,2 %", "up": False, "size": "big", "y": 1480, "at_word": w(t, "Fair")},
  {"type": "source", "text": HM}])
# 12
t = cur()
beat(clip("12"), [{"type": "tickers", "title": "LE BAS DU CLASSEMENT 2026", "rows": [
  {"name": "Fair Isaac", "key": "FICO", "pct": "-64,2 %", "at_word": 0, "up": False},
  {"name": "Coinbase", "key": "COIN", "pct": "-58,7 %", "at_word": w(t, "Coinbase"), "up": False},
  {"name": "Intuit", "key": "INTU", "pct": "-57,8 %", "at_word": w(t, "Intuit"), "up": False}]},
  {"type": "source", "text": "depuis le 1er janvier · " + HM}])
# 13
t = cur()
beat(clip("13"), [{"type": "bigtitle", "lines": ["8 JANVIER : L'EMPLOI US", "26-27 JANVIER : LA FED"], "at_word": w(t, "8")},
  {"type": "source", "text": "Wall Street fermée le 1er janvier · " + XT}])
# 14
t = cur()
beat(clip("14"), [{"type": "bigtitle", "lines": ["2027 : OÙ SERONT", "LES GAGNANTS ?"], "at_word": 0}])
# 15 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Bilan 2026 : gagnants et perdants de Wall Street décortiqués",
   "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
 cta="long", endcard={"duration": 1.2, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep157_bilan_2026", "date_label": "31 décembre 2026", "brand": "Invest Family Fr", "hook_type": "chip",
 "hook_formula": "contre-intuitif", "cta_angle": "En 2027, ne découvre plus les gagnants le 31 décembre", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://historyofmarket.com/sp500/best-performing-stocks/",
  "https://fr.investing.com/news/stock-market-news/le-dow-jones-repasse-sous-50000-pts-avant-la-derniere-seance-de-2026-la-fed-inquiete-3748272",
  "https://financefeeds.com/fr/action-moderna-en-hausse-751-pourcent-2026-melanome/",
  "https://www.xtb.com/fr/analyses-marches/calendrier-economique-brent-chomage-usa-31-12-2026",
  "https://www.tikr.com/blog/coinbase-is-down-57-in-2026-and-got-hacked-on-christmas-is-it-time-to-sell-or-load-up"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
