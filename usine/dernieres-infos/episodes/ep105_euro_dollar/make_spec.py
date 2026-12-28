import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep105_euro_dollar'
D = f'/home/claude/kit/episodes/{EP}'
exec(open(f'{D}/beats_text.py').read())
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = json.load(open(f'{D}/cx.json')); SS = json.load(open(f'{D}/ss.json')) if os.path.exists(f'{D}/ss.json') else {}
def clip(n, ss=None, cx=None):
    return {"clip": f"b{n}.mp4", "ss": SS.get(n, 1) if ss is None else ss, "cx": CX.get(n, 0.5) if cx is None else cx}
def scr(n): return {"screen": True, "under": clip(n)}
B = []; i = iter(T)
def beat(bg, overlays, **kw):
    text, say = next(i)
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return text
MT = "taux BCE · Médiaterranée · 10 déc. 2026"; XR = "Exchange-Rates.org"; CE = "Continuum Economics · 11 déc. 2026"; WV = "Wisevoter · 11 déc. 2026"
FS = "FinScans / FXStreet · 11 déc. 2026"; TE = "Trading Economics · 11 déc. 2026"; AB = "ABC Bourse / Fortune · 9 déc. 2026"; LL = "La Libre · 11 déc. 2026"

t = T[0][0]
beat({"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "68"))]},
     [{"type": "date", "text": "DIMANCHE 13 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
      {"type": "bigtitle", "lines": ["TON EURO", "A-T-IL FONDU ?"], "at_word": 0},
      {"type": "ticket", "title": "1 000 $ EN EUROS", "subtitle": "au taux de la BCE", "rows": [["2 janvier 2026", "853 €"], ["10 décembre 2026", "921 €"]],
       "total": ["Tu paies en plus", "+68 €"], "at_word": w(t, "68")}])
t = T[1][0]
beat(scr("1"),
     [{"type": "screen_duo", "a": {"kicker": "1 EURO LE 2 JANVIER", "value_to": 1.1721, "decimals": 4, "prefix": "", "suffix": " $", "color": "gold", "desc": f"{MT}"},
       "b_at_word": w(t, "dollar"), "b": {"kicker": "1 EURO LE 10 DÉCEMBRE", "value_to": 1.0855, "decimals": 4, "prefix": "", "suffix": " $", "color": "red", "desc": "−7,4 % depuis janvier"}}])
t = T[2][0]
beat(scr("2"),
     [{"type": "screen_counter", "kicker": "1 EURO EN DOLLARS", "value_from": 1.17, "value_to": 1.075, "decimals": 3, "prefix": "", "suffix": " $", "color": "red",
       "pill": "PLUS BAS DEPUIS 20 MOIS", "desc": f"plus bas de l'année : 1,0754 $ · {CE} · {WV}"}])
t = T[3][0]
beat({"shots": [clip("3"), dict(clip("1b"), at_word=w(t, "fort"))]},
     [{"type": "bigtitle", "lines": ["DOLLAR : PLUS HAUT", "DEPUIS MARS 2025"], "at_word": w(t, "dollar")},
      {"type": "source", "text": f"indice du dollar ≈ 105,5 · {FS}"}])
t = T[4][0]
beat({"shots": [clip("4"), dict(clip("4b"), at_word=w(t, "prévoit"))]},
     [{"type": "tickers", "title": "LA FED SERRE LA VIS", "rows": [
         {"name": "Taux Fed · 9 déc.", "pct": "+0,25 pt", "at_word": w(t, "monté"), "up": True},
         {"name": "Prévu en 2027", "pct": "+2 hausses", "at_word": w(t, "prévoit"), "up": True}]},
      {"type": "source", "text": f"Fed 4-4,25 % · {AB} · {FS}"}])
t = T[5][0]
beat(scr("5"),
     [{"type": "screen_counter", "kicker": "INFLATION US SOUS-JACENTE", "value_from": 0, "value_to": 2.9, "decimals": 1, "prefix": "", "suffix": " %", "color": "red",
       "pill": "PLUS HAUT DEPUIS 5 MOIS", "desc": f"hors énergie et alimentation, novembre, sur un an · {TE} · {FS}"}])
t = T[6][0]
beat({"shots": [clip("6"), dict(clip("6b"), at_word=w(t, "concrètement"))]},
     [{"type": "bigtitle", "lines": ["CONCRÈTEMENT,", "POUR TOI ?"], "at_word": w(t, "concrètement")}])
t = T[7][0]
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_38e4f34b.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[8][0]
beat({"shots": [clip("8"), dict(clip("8b"), at_word=w(t, "achat"))]},
     [{"type": "bigtitle", "lines": ["+8 %", "SUR TES ACHATS EN $"], "at_word": w(t, "8")},
      {"type": "source", "text": f"1 000 $ : 853 € → 921 € · {MT}"}])
t = T[9][0]
beat({"shots": [clip("9"), dict(clip("9b"), at_word=w(t, "pompe"))]},
     [{"type": "bigtitle", "lines": ["LE BARIL SE PAIE", "EN DOLLARS"], "at_word": w(t, "dollars")}])
t = T[10][0]
beat({"shots": [clip("10"), dict(clip("10b"), at_word=w(t, "TotalEnergies"))]},
     [{"type": "tickers", "title": "ILS VENDENT EN DOLLARS", "rows": [
         {"name": "Safran", "key": "SAF", "pct": "$ → €", "up": True, "at_word": w(t, "Safran")},
         {"name": "TotalEnergies", "key": "TTE", "pct": "$ → €", "up": True, "at_word": w(t, "TotalEnergies")}]}])
t = T[11][0]
beat({"shots": [clip("11b"), dict(clip("0", ss=5), at_word=w(t, "amorti"))]},
     [{"type": "bigtitle", "lines": ["WALL STREET CHUTE,", "LE DOLLAR AMORTIT"], "at_word": w(t, "amorti")},
      {"type": "source", "text": f"S&P 500 à plus de 10 % sous son record · {LL}"}])
t = T[12][0]
beat({"shots": [clip("12"), dict(clip("12b"), at_word=w(t, "BCE"))]},
     [{"type": "date", "text": "JEUDI 17 DÉCEMBRE · DÉCISION DE LA BCE", "at_word": 0},
      {"type": "bigtitle", "lines": ["3E HAUSSE", "DE L'ANNÉE ?"], "at_word": w(t, "3e")},
      {"type": "source", "text": f"hausse attendue jeudi · {TE}"}])
t = T[13][0]
beat(clip("13"), [{"type": "bigtitle", "lines": ["COUP DE FROID…", "OU GLISSADE ?"], "at_word": 1}])
t = T[14][0]
beat({"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Euro / dollar : nouveau plus bas, mon analyse", "imgs": ["tg_4b2fa9a8.jpg", "tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
spec = {"id": EP, "date_label": "13 décembre 2026", "brand": "Invest Family Fr", "hook_type": "question", "hook_formula": "chiffre choc",
        "cta_angle": "Ce que je viens de te montrer, mes abonnés l'ont lu avant tout le monde", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://www.mediaterranee.com/1042026-un-achat-de-1-000-dollars-coute-68-euros-de-plus-quau-debut-de-lannee.html",
                    "https://www.exchange-rates.org/fr/historique/eur-usd-2026",
                    "https://continuumeconomics.com/a/0043151d/chart-eurusd-update-break-to-fresh-year-low",
                    "https://wisevoter.com/world/2026/12/11/euro-rebounds-against-dollar-dec-2026",
                    "https://finscans.com/fr/news/2026/12/11/le-dollar-americain-se-maintient-pres-dun-plus-haut-de-21-2",
                    "https://tradingeconomics.com/euro-area/currency/news/600806",
                    "https://lalibre.be/economie/placements/2026/12/11/revue-boursiere-les-grandes-bourses-ont-abandonne-leurs-gains-de-2026-USW73VOQQRGK7LDSIWJFIO3ZRY"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
