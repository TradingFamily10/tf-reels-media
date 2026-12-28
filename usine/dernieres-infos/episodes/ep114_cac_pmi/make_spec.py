import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep114_cac_pmi'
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
def clip(n): return {"clip": f"b{n}.mp4", "ss": SS.get(n, 1), "cx": CX.get(n, 0.5)}
def scr(n): return {"screen": True, "under": clip(n)}
def two(n, word, k=0): return {"shots": [clip(n), dict(clip(n + "b"), at_word=w(t, word, k))]}
B = []; it = iter(T)
def beat(bg, overlays, **kw):
    text, say = next(it); b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)
ZB = "Zonebourse · 16 déc. 12h33"; AC = "ActuCrypto Finance · 16 déc. 09h19"; BR = "Boursorama · 16 déc. 10h30"
IV = "Investing.com · 16 déc. 09h34"; IL = "InvestingLive · 16 déc. 2026"; XT = "XTB · 16 déc. 2026"

t = T[0][0]
beat(two("0", "Et"),
     [{"type": "date", "text": "MERCREDI 16 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
      {"type": "bigtitle", "lines": ["−3,9 % EN 5 SÉANCES", "ET TON PEA ?"], "at_word": 0},
      {"type": "stock", "name": "CAC 40", "sub": "sur 5 séances · 16 déc. mi-journée", "pct": "−3,9 %", "up": False, "size": "big", "y": 1520, "at_word": 0}])
t = T[1][0]
beat(two("1", "points"),
     [{"type": "tickers", "title": "CAC 40 · CE MERCREDI", "rows": [
         {"name": "Vers 12 h 30", "pct": "8 049 pts", "at_word": w(t, "8"), "up": False},
         {"name": "Sur la séance", "pct": "−0,92 %", "at_word": w(t, "mi-journée"), "up": False}]},
      {"type": "source", "text": f"{ZB} · {BR}"}])
t = T[2][0]
beat(scr("2"),
     [{"type": "screen_counter", "kicker": "CAC 40 · DEPUIS LE 1ER JANVIER", "value_from": 0, "value_to": 1.2, "decimals": 1,
       "prefix": "−", "suffix": " %", "color": "red", "pill": "16 DÉC. 2026 · MI-JOURNÉE", "desc": f"hors dividendes · {ZB} · {AC}"}])
t = T[3][0]
beat(two("3", "reculaient"),
     [{"type": "bigtitle", "lines": ["33 VALEURS SUR 40", "DANS LE ROUGE"], "at_word": 0},
      {"type": "source", "text": f"à 9 h 19 · {AC}"}])
t = T[4][0]
beat(two("4", "Bourse"), [{"type": "bigtitle", "lines": ["QUI FAIT PLIER", "LA BOURSE DE PARIS ?"], "at_word": w(t, "qui")}])
t = T[5][0]
beat(clip("5"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[6][0]
beat(two("6", "l'économie"),
     [{"type": "bigtitle", "lines": ["COUPABLE N°1 :", "L'ÉCONOMIE FRANÇAISE"], "at_word": w(t, "coupable")}])
t = T[7][0]
beat(two("7", "rythme"),
     [{"type": "news", "at_word": 0, "left": "S&P GLOBAL", "right": "16 DÉC. 2026", "tag": "PMI FLASH FRANCE",
       "headline": "Le secteur privé français recule à son rythme le plus fort depuis mai", "highlight": "le plus fort depuis mai",
       "sub": f"{IV} · {IL}"}])
t = T[8][0]
beat(scr("8"),
     [{"type": "screen_duo",
       "a": {"kicker": "PMI COMPOSITE · NOVEMBRE", "value_to": 47.1, "decimals": 1, "color": "gold", "desc": "sous 50 = activité en recul"},
       "b_at_word": w(t, "tombe"),
       "b": {"kicker": "PMI COMPOSITE · DÉCEMBRE", "value_to": 46.0, "decimals": 1, "color": "red", "desc": f"47,7 attendu · {IV} · {IL}"}}])
t = T[9][0]
beat(two("9", "plus"),
     [{"type": "tickers", "title": "PMI FLASH FRANCE · DÉCEMBRE", "rows": [
         {"name": "Services", "pct": "45,9", "at_word": w(t, "services"), "up": False},
         {"name": "Industrie", "pct": "48,7", "at_word": w(t, "sept"), "up": False}]},
      {"type": "source", "text": f"services : plus bas depuis 7 mois · {IV} · {IL}"}])
t = T[10][0]
beat(two("10", "freinent"),
     [{"type": "bigtitle", "lines": ["LES PATRONS FREINENT", "AVANT 2027"], "at_word": w(t, "entreprises")},
      {"type": "source", "text": f"Joe Hayes, S&P Global Market Intelligence · {IV} · {BR}"}])
t = T[11][0]
beat(two("11", "Kering"),
     [{"type": "tickers", "title": "LUXE · CE MERCREDI", "rows": [
         {"name": "Essilor", "key": "EL", "pct": "−4,1 %", "at_word": w(t, "EssilorLuxottica"), "up": False},
         {"name": "Kering", "key": "KER", "pct": "−3,2 %", "at_word": w(t, "Kering"), "up": False}]},
      {"type": "source", "text": f"vers 12 h 30 · {ZB} · {AC}"}])
t = T[12][0]
beat(two("12", "contrat"),
     [{"type": "stock", "key": "STM", "name": "STMicro", "sub": "contrat pluriannuel avec AWS", "pct": "+6 %", "up": True, "size": "big", "y": 1480, "at_word": w(t, "STMicroelectronics")},
      {"type": "source", "text": f"« plusieurs milliards de dollars » · {BR} · {ZB}"}])
t = T[13][0]
beat(two("13", "Dow"),
     [{"type": "stock", "name": "Dow Jones", "sub": "mardi 15 déc. · 5e baisse d'affilée", "pct": "−1,6 %", "up": False, "size": "big", "y": 1480, "at_word": w(t, "Dow")},
      {"type": "source", "text": f"{XT} · Reuters via Boursorama · 15 déc."}])
t = T[14][0]
beat(two("14", "BCE"),
     [{"type": "date", "text": "JEUDI 17 DÉCEMBRE · 14 H 15", "until_beat": 0},
      {"type": "bigtitle", "lines": ["DÉCISION DE LA BCE", "HAUSSE ATTENDUE"], "at_word": w(t, "BCE")},
      {"type": "source", "text": f"{BR} · {AC}"}])
t = T[15][0]
beat(two("15", "hiver"), [{"type": "bigtitle", "lines": ["COUP DE FROID…", "OU VRAI HIVER ?"], "at_word": w(t, "simple")}])
t = T[16][0]
beat({"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Comprendre avant les autres, au lieu de subir", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
DROP = json.load(open(f'{D}/drop.json')) if os.path.exists(f'{D}/drop.json') else []
B = [b for i, b in enumerate(B) if i not in DROP]
spec = {"id": EP, "date_label": "16 décembre 2026", "brand": "Invest Family Fr", "hook_type": "question", "hook_formula": "question directe",
        "cta_angle": "Si tu veux comprendre avant les autres au lieu de subir", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://www.zonebourse.com/actualite-bourse/cac-40-la-bourse-de-paris-evolue-en-nette-baisse-apres-le-nouveau-recul-de-wall-street-ce7850dfde8df721",
                    "https://actucrypto.info/finance/cac-40-bourse-paris-16-decembre-2026/",
                    "https://www.boursorama.com/bourse/actualites/la-bourse-de-paris-en-baisse-avant-la-bce-516d477acad1da88ba272c03380da74e",
                    "https://fr.investing.com/news/economic-indicators/le-secteur-prive-francais-se-contracte-au-rythme-le-plus-rapide-depuis-mai-93CH-3737918",
                    "https://investinglive.com/news/french-economy-stumbles-further-in-december-as-services-activity-deteriorates-pmi-data/",
                    "https://www.xtb.com/fr/analyses-marches/sp-500-plus-bas-avril-ouverture-16-12-2026"],
        "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats OK")
