import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep113_lvmh_chine'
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
BO = "Reuters via Boursorama · 15 déc. 2026"; OF = "Option Finance · 15 déc. 2026"; YF = "Yahoo Finance · 15 déc. 2026"
ZB = "Zonebourse · 15 déc. 2026"; OF = "Option Finance · 15 déc. 2026"; EE = "L'Essentiel de l'Éco · 5 nov. 2026"
AC = "ActuCrypto Finance · 16 déc. 09h19"; II = "Idéal Investisseur · 16 déc. 10h38"; AB = "ABC Bourse · 16 déc. 2026"
BR = "Boursorama / AFP · 16 déc. 2026"; RT = "Reuters · 15 déc. 2026"; ING = "ING via US News America · 15 déc. 2026"
IV = "Idéal Investisseur · 15 déc. 2026"; BFM = "BFM Bourse · 15 déc. 2026"

t = T[0][0]
beat(two("0", "Pourtant"),
     [{"type": "date", "text": "MERCREDI 16 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
      {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["LVMH AU PLUS BAS", "DEPUIS 2020", "VOICI POURQUOI"]},
      {"type": "stock", "key": "MC", "name": "LVMH", "sub": "depuis le 1er janvier · plus bas depuis août 2020", "pct": "−42 %", "up": False, "size": "big", "y": 1520, "at_word": 0}])
t = T[1][0]
beat(two("1", "pas"),
     [{"type": "bigtitle", "lines": ["−42 % EN 2026", "ET CE N'EST PAS LE PIRE"], "at_word": 0},
      {"type": "source", "text": f"−42,57 % au 15 déc. · {ZB} · {OF}"}])
t = T[2][0]
beat(scr("2"),
     [{"type": "screen_duo",
       "a": {"kicker": "LVMH · AVRIL 2023", "value_to": 454, "decimals": 0, "suffix": " Md€", "color": "gold", "desc": "capitalisation record"},
       "b_at_word": w(t, "Aujourd"),
       "b": {"kicker": "LVMH · AUJOURD'HUI", "value_to": 183, "decimals": 0, "prefix": "≈ ", "suffix": " Md€", "color": "red", "desc": f"{EE} · {ZB}"}}])
t = T[3][0]
beat(two("3", "envolés"),
     [{"type": "screen_counter", "kicker": "VALEUR EFFACÉE DEPUIS LE RECORD", "value_from": 0, "value_to": 270, "decimals": 0,
       "prefix": "≈ −", "suffix": " Md€", "color": "red", "pill": "LVMH · AVRIL 2023 → DÉC. 2026", "desc": f"calcul : 454 − 183 · {EE} · {ZB}"}])
t = T[4][0]
beat(scr("4"),
     [{"type": "tickers", "title": "LUXE · CE MERCREDI MATIN", "rows": [
         {"name": "Kering", "key": "KER", "pct": "−3,5 %", "at_word": w(t, "Kering"), "up": False},
         {"name": "Essilor", "key": "EL", "pct": "−3,7 %", "at_word": w(t, "EssilorLuxottica"), "up": False},
         {"name": "LVMH", "key": "MC", "pct": "−2 %", "at_word": w(t, "luxe"), "up": False}]},
      {"type": "source", "text": f"{II} · {AC} · {BR}"}])
t = T[5][0]
beat(two("5", "glisse"),
     [{"type": "tickers", "title": "CAC 40 · CE MERCREDI", "rows": [
         {"name": "Vers 10 h", "pct": "≈ 8 050 pts", "at_word": w(t, "CAC"), "up": False},
         {"name": "Sur la séance", "pct": "≈ −0,8 %", "at_word": w(t, "glisse"), "up": False}]},
      {"type": "source", "text": f"{AB} · {BR}"}])
t = T[6][0]
beat(two("6", "tomber"), [{"type": "bigtitle", "lines": ["QUI FAIT TOMBER", "LE ROI DU LUXE ?"], "at_word": w(t, "qui")}])
t = T[7][0]
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[8][0]
beat(two("8", "a"),
     [{"type": "bigtitle", "lines": ["LE CLIENT CHINOIS", "DÉPENSE MOINS"], "at_word": w(t, "client")}])
t = T[9][0]
beat(scr("9"),
     [{"type": "screen_counter", "kicker": "VENTES AU DÉTAIL · CHINE", "value_from": 0, "value_to": 0.5, "decimals": 1,
       "prefix": "+", "suffix": " %", "color": "red", "pill": "NOVEMBRE 2026 · SUR UN AN", "desc": f"0,7 % attendu (sondage Reuters) · {RT} · {ING}"}])
t = T[10][0]
beat(two("10", "Et"),
     [{"type": "news", "at_word": 0, "left": "CHINE", "right": "15 DÉC. 2026", "tag": "IMMOBILIER",
       "headline": "Les prix des logements neufs continuent de baisser", "highlight": "continuent de baisser",
       "sub": f"ventes au détail sous les attentes · {RT} · {BFM}"}])
t = T[11][0]
beat(two("11", "ventes"),
     [{"type": "stock", "key": "MC", "name": "LVMH", "sub": "ventes sur 9 mois : 57,1 Md€", "size": "big", "y": 1480, "at_word": w(t, "LVMH"), "pct": "−1,6 %", "up": False},
      {"type": "source", "text": f"Chine et effet de change en cause · {IV}"}])
t = T[12][0]
beat(two("12", "objectif"),
     [{"type": "tickers", "title": "BARCLAYS SUR LVMH · LUNDI 14 DÉC.", "rows": [
         {"name": "Avis", "pct": "abaissé", "at_word": w(t, "recommandation"), "up": False},
         {"name": "Objectif", "pct": "470 → 410 €", "at_word": w(t, "470"), "up": False}]},
      {"type": "source", "text": f"{OF} · {IV}"}])
t = T[13][0]
beat(two("13", "sans"),
     [{"type": "news", "at_word": 0, "left": "ALPHAVALUE", "right": "15 DÉC. 2026", "tag": "CITATION",
       "headline": "« La Chine continue de peser sur la croissance, sans signe tangible de reprise »", "highlight": "sans signe tangible de reprise",
       "sub": f"analyste Jie Zhang · {OF}"}])
t = T[14][0]
beat(two("14", "chute"),
     [{"type": "bigtitle", "lines": ["TON ETF CAC 40", "AUSSI CONCERNÉ"], "at_word": w(t, "ETF")}])
t = T[15][0]
beat(two("15", "BCE"),
     [{"type": "date", "text": "JEUDI 17 DÉCEMBRE · 14 H 15", "until_beat": 0},
      {"type": "bigtitle", "lines": ["DÉCISION DE LA BCE", "HAUSSE ATTENDUE"], "at_word": w(t, "BCE")},
      {"type": "source", "text": f"taux de dépôt actuel 2,50 % · {AC} · {BR}"}])
t = T[16][0]
beat(two("16", "fin"), [{"type": "bigtitle", "lines": ["TROU D'AIR…", "OU FIN D'UNE ÉPOQUE ?"], "at_word": w(t, "simple")}])
t = T[17][0]
beat({"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Le luxe vacille : on garde la tête froide, ensemble", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
B = [b for i, b in enumerate(B) if i not in (3, 10, 13)]
spec = {"id": EP, "date_label": "16 décembre 2026", "brand": "Invest Family Fr", "hook_type": "breaking", "hook_formula": "contre-intuitif",
        "cta_angle": "Pendant que le luxe vacille, sur mon Telegram on garde la tête froide", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://www.zonebourse.com/cours/action/LVMH-4669/",
                    "https://www.optionfinance.fr/info-financiere-en-continu/d/2026-12-15-toujours-pas-de-repit-pour-lvmh-qui-revient-a-des-plus-bas-de-six-ans.html",
                    "https://lessentieldeleco.fr/9214-lvmh-lempire-du-luxe-qui-a-perdu-sa-couronne-a-la-bourse-de-paris/",
                    "https://www.ideal-investisseur.fr/actions-b/laction-lvmh-tombe-a-son-plus-bas-annuel-et-recule-plus-quhermes-et-kering/31733.html",
                    "https://www.tradingsat.com/cac-40-FR0003500008/actualites/cac-40-plombe-par-le-recul-des-valeurs-du-luxe-et-de-totalenergies-le-cac-40-termine-en-repli-de-11-1175685.html",
                    "https://actucrypto.info/finance/cac-40-bourse-paris-16-decembre-2026/",
                    "https://www.abcbourse.com/marches/cac-40-la-bourse-de-paris-evolue-en-nette-baisse-apres-le-nouveau-recul-de-wall_707720",
                    "https://www.boursorama.com/bourse/actualites/l-europe-vue-dans-le-rouge-l-ia-et-la-politique-monetaire-pesent-2e71349e2cd05176e3b061478a6bea39",
                    "https://www.abcbourse.com/marches/essilorluxottica-le-support-des-162-euros-cede-en-seance_707727",
                    "https://whtc.com/2026/12/14/chinas-factory-output-slows-in-november-retail-sales-pick-up-slightly/",
                    "https://usnewsamerica.com/china-industrial-output-rises-4-6-percent-in-november-as-retail-sales-grow-0-5-percent-and-investment-falls-8-9-percent/"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats OK")
