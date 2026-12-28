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
EN = "AFP via Euronews · 26 déc. 2026"
BO = "AFP via Boursorama · 26 déc. 2026"
CO = "ICE Endex via Cotidianul · 24 déc. 2026"
GI = "TradingView via Gilaver · 9 déc. 2026"
AK = "aktiencheck · 22 déc. 2026"
# 0 hook headline
t = cur()
beat(two("0", "0b", "Et"),
 [{"type": "date", "text": "SAMEDI 26 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 1},
  {"type": "news", "at_word": w(t, "Et"), "left": "UKRAINE · RUSSIE", "right": "26 DÉC. 2026", "tag": "FIN DE LA TRÊVE",
   "headline": "Kiev visée par des missiles balistiques une heure après la fin de la trêve de Noël",
   "highlight": "une heure après", "sub": f"trêve de 48 h, la première des trois prévues · {BO}"}])
# 1
t = cur()
beat(scr("1"), [{"type": "screen_counter", "kicker": "KIEV · NUIT DU 25 AU 26 DÉC.", "value_from": 0, "value_to": 11, "decimals": 0,
   "prefix": "", "suffix": "", "color": "red", "pill": "BLESSÉS AU MOINS · EAU COUPÉE", "desc": f"administration militaire de Kiev · {EN}"}])
# 2 Kremlin
t = cur()
beat(clip("2"), [{"type": "bigtitle", "lines": ["PROLONGATION", "REFUSÉE"], "at_word": w(t, "refuse")},
  {"type": "source", "text": f"Kremlin, vendredi 25 déc. · {EN}"}])
# 3 violations
t = cur()
beat(scr("3"), [{"type": "screen_duo", "a": {"kicker": "VIOLATIONS · SELON KIEV", "value_to": 7380, "decimals": 0, "prefix": "> ", "suffix": "", "color": "red",
   "desc": f"surtout des drones · {EN}"}, "b_at_word": w(t, "plus", 1),
   "b": {"kicker": "VIOLATIONS · SELON MOSCOU", "value_to": 3000, "decimals": 0, "prefix": "> ", "suffix": "", "color": "red", "desc": f"chiffres non vérifiés · {EN}"}}])
# 4 centrale
t = cur()
beat(clip("4"), [{"type": "news", "at_word": 0, "left": "MINISTÈRE RUSSE DE LA DÉFENSE", "right": "26 DÉC. 2026", "tag": "MOSCOU REVENDIQUE",
   "headline": "Frappe sur une centrale électrique qui alimente des sites de production militaire",
   "highlight": "centrale électrique", "sub": EN}])
# 5
t = cur()
beat(clip("5"), [{"type": "bigtitle", "lines": ["QUI GAGNE,", "QUI PERD ?"], "at_word": w(t, "qui")}])
# 6 CTA court
t = cur()
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 7 gaz
t = cur()
beat(scr("7"), [{"type": "screen_counter", "logo": "EUR", "kicker": "GAZ EUROPÉEN · TTF", "value_from": 0, "value_to": -7.8, "decimals": 1,
   "prefix": "", "suffix": " %", "color": "red", "pill": "EN DEUX SÉANCES · 22 → 24 DÉC.", "desc": CO}])
# 8
t = cur()
beat(scr("8"), [{"type": "screen_duo", "a": {"kicker": "MAR. 22 DÉC.", "logo": "EUR", "value_to": 70.09, "decimals": 2, "suffix": " €", "color": "green",
   "desc": f"le mégawattheure · contrat janvier · {CO}"}, "b_at_word": w(t, "contre"),
   "b": {"kicker": "JEU. 24 DÉC. · PLUS BAS", "logo": "EUR", "value_to": 64.66, "decimals": 2, "suffix": " €", "color": "red", "desc": f"≈ −7,8 % en deux séances · {CO}"}}])
# 9 défense
t = cur()
beat(clip("9"), [{"type": "bigtitle", "lines": ["LA PAIX AVANCE ?", "LA DÉFENSE RECULE"], "at_word": w(t, "Ces")},
  {"type": "source", "text": f"souvent −1 à −3 % ces jours-là · {GI}"}])
# 10 Saab Thales
t = cur()
beat(clip("10"), [{"type": "tickers", "title": "DÉFENSE · DEPUIS JANVIER · AU 8 DÉC.", "rows": [
   {"name": "Saab", "pct": "+28 %", "at_word": w(t, "Saab"), "up": True, "key": "SAAB"},
   {"name": "Thales", "pct": "+13 %", "at_word": w(t, "Thales"), "up": True, "key": "HO"}]},
  {"type": "source", "text": GI}])
# 11 Rheinmetall
t = cur()
beat(clip("11"), [{"type": "stock", "key": "RHM", "name": "Rheinmetall", "sub": "depuis janvier · au 8 déc. 2026", "pct": "−51 %", "up": False, "size": "big", "y": 1500, "at_word": 0},
  {"type": "bigtitle", "lines": ["SES PROPRES", "RETARDS"], "at_word": w(t, "faute")},
  {"type": "source", "text": f"objectif de ventes 2026 abaissé le 5 nov. · {GI}"}])
# 12 lundi
t = cur()
beat(clip("12"), [{"type": "date", "text": "LUNDI 28 DÉCEMBRE · RÉOUVERTURE", "until_beat": 0},
  {"type": "bigtitle", "lines": ["LUNDI,", "PREMIER TEST"], "at_word": w(t, "premier")}])
# 13 trêves
t = cur()
beat(clip("13"), [{"type": "ticket", "at_word": 0, "title": "À SURVEILLER", "subtitle": "trêves de 48 h",
   "rows": [["31 déc. → 2 janv.", "Nouvel An", ""], ["6 → 8 janv.", "Noël orthodoxe", ""], ["Gaz TTF", "< 65 €/MWh", "EUR"]],
   "total": ["Défense", "lundi 28 déc.", "RHM"]},
  {"type": "source", "text": f"{BO} · {AK}"}])
# 14
t = cur()
beat(clip("14"), [{"type": "bigtitle", "lines": ["PAUSE DES FÊTES…", "OU VRAIE PAIX ?"], "at_word": 0}])
# 15 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Kiev, gaz, défense : la suite avant l'ouverture de lundi",
   "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
   cta="long", endcard={"duration": 1.2, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
spec = {"id": "ep141_kiev_treve", "date_label": "26 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "headline", "hook_formula": "chiffre choc",
 "cta_angle": "La guerre ne prend pas de vacances, les marchés non plus",
 "cta_type": "notif_scroll", "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.boursorama.com/actualite-economique/actualites/kiev-frappee-par-des-missiles-russes-des-la-fin-de-la-treve-de-noel-def026337e8856531e7b6af90e34c384",
  "https://fr.euronews.com/2026/12/26/la-russie-frappe-kyiv-avec-des-missiles-balistiques-a-lexpiration-de-la-treve-de-noel",
  "https://www.presse-evasion.fr/article/revue-presse-26-12-2026",
  "https://aktiencheck.de/en/artikel/weihnachtswaffenruhe-ukraine-drei-feuerpausen-null-frieden-was-das-fuer",
  "https://gilaver.com/research/defence-stocks-valuation-december-2026",
  "https://cotidianul.md/en/45200/Natural-gas-is-getting-cheaper-on-European-stock-exchanges-on-Christmas-Eve--TTF-quotes-below-65-euros-MWH--what-could-it-mean-for-the-Republic-of-Moldova/"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
