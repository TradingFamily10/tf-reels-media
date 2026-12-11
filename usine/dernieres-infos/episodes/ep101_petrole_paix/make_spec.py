import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
from beats import B as T
EP = 'ep101_petrole_paix'; D = f'/home/claude/kit/episodes/{EP}'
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
AOF = "AOF (Boursorama) · 11 déc. 2026"; GE = "GlobalEye24 · 11 déc. 2026"; RTY = "Reuters (Yahoo Finance) · 11 déc. 2026"
IL = "investingLive · 11 déc. 2026"; AN = "Antigua News · 11 déc. 2026"; II = "Idéal Investisseur · 11 déc. 2026, 10 h 17"
PDC = "prix-du-carburant.com · 8 déc. 2026"; PDC1 = "prix-du-carburant.com · 1er déc. 2026"
B = []
def beat(i, bg, ov, **kw):
    t, s = T[i]; b = {"text": t, "say": s, "bg": bg, "overlays": ov}; b.update(kw); B.append(b); return t
t = T[0][0]
beat(0, scr("0"), [
 {"type": "date", "text": "VENDREDI 11 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
 {"type": "screen_logos", "kicker": "BRENT · CE VENDREDI MATIN", "value_from": 0, "value_to": 5, "decimals": 0, "prefix": "≈ −", "suffix": " %", "color": "red",
  "pill": "ET LA GUERRE N'EST PAS FINIE", "keys": ["TTE", "SHEL", "BP", "XOM", "ARAMCO"],
  "desc": "GlobalEye24 · AOF (Boursorama) · 11 déc. 2026"}])
t = T[1][0]
beat(1, scr("1"), [{"type": "screen_counter", "kicker": "BRENT · PRIX DU BARIL", "value_from": 90, "value_to": 86, "decimals": 0,
  "prefix": "", "suffix": " $", "color": "red", "pill": "PLUS BAS DEPUIS AOÛT", "desc": f"Plus de 90 $ mardi · {AOF} · {GE} · {AN}"}])
t = T[2][0]
beat(2, clip("2"), [{"type": "ticket", "at_word": w(t, "TotalEnergies"), "title": "BOURSE DE PARIS · VEN. 11/12", "subtitle": "En séance, vers 10 h 20",
  "rows": [["TotalEnergies", "−3,5 %", "TTE"], ["SBF 120", "−1,9 %"]], "total": ["CAC 40", "≈ −2 %"]},
 {"type": "source", "text": f"{II} · Boursorama · 11 déc. 2026"}])
t = T[3][0]
beat(3, clip("3"), [{"type": "news", "at_word": 0, "left": "WASHINGTON", "right": "JEU. 10 DÉC.", "tag": "GUERRE EN IRAN",
  "headline": "La Chambre vote pour stopper la guerre contre l'Iran sans feu vert du Congrès", "highlight": "stopper la guerre",
  "sub": f"{RTY} · {AOF}"}])
t = T[4][0]
beat(4, scr("4"), [{"type": "screen_duo",
  "a": {"kicker": "POUR", "value_to": 213, "decimals": 0, "prefix": "", "suffix": " voix", "color": "gold", "desc": "dont 4 républicains"},
  "b_at_word": w(t, "contre"),
  "b": {"kicker": "CONTRE", "value_to": 208, "decimals": 0, "prefix": "", "suffix": " voix", "color": "red", "desc": f"4e vote de ce type · {IL} · {AN}"}}])
t = T[5][0]
beat(5, clip("5"), [{"type": "bigtitle", "lines": ["QUI A VRAIMENT FAIT", "PLONGER LE PÉTROLE ?"], "at_word": w(t, "qui")}])
t = T[6][0]
beat(6, clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[7][0]
beat(7, clip("7"), [{"type": "bigtitle", "lines": ["NETANYAHU", "ÉVINCÉ"], "at_word": w(t, "Netanyahu")},
 {"type": "source", "text": f"{RTY} · {AOF}"}])
t = T[8][0]
beat(8, clip("8"), [{"type": "news", "at_word": 0, "left": "ISRAËL", "right": "JEU. 10 DÉC.", "tag": "NOUVEAU GOUVERNEMENT",
  "headline": "Gadi Eisenkot évince Netanyahu avec un gouvernement minoritaire fragile", "highlight": "évince Netanyahu",
  "sub": f"{RTY} · {AOF}"}])
t = T[9][0]
beat(9, clip("9"), [{"type": "news", "at_word": 0, "left": "ANALYSE", "right": "VEN. 11 DÉC.", "tag": "CITATION",
  "headline": "« Les marchés intègrent la possibilité de la paix, pas la paix elle-même »", "highlight": "pas la paix elle-même",
  "sub": f"Priyanka Sachdeva, Phillip Nova · {RTY}"}])
t = T[10][0]
beat(10, scr("10"), [{"type": "screen_counter", "kicker": "BARILS / JOUR · NOVEMBRE", "value_from": 0, "value_to": 3.2, "decimals": 1,
  "prefix": "", "suffix": " M", "color": "gold", "pill": "HORS MARCHÉ · 1,8 M EN OCTOBRE", "desc": f"EIA via {AN} · Ormuz pas revenu à la normale : {RTY}"}])
t = T[11][0]
beat(11, scr("11"), [{"type": "screen_counter", "kicker": "GAZOLE · FRANCE · 7 DÉC.", "value_from": 0, "value_to": 2.035, "decimals": 3,
  "prefix": "", "suffix": " €", "color": "gold", "pill": "LE LITRE DE GAZOLE · MÉDIANE : 2,002 €/L", "desc": f"Carbu, iTransports via {PDC} · 2,053 € au 1er déc. ({PDC1})"}])
t = T[12][0]
beat(12, scr("12"), [{"type": "screen_duo",
  "a": {"kicker": "GAZOLE · 7 NOV.", "value_to": 2.195, "decimals": 3, "prefix": "", "suffix": " €", "color": "red", "desc": "baromètre Skenta, 7 143 stations"},
  "b_at_word": w(t, "8"),
  "b": {"kicker": "GAZOLE · 7 DÉC.", "value_to": 2.031, "decimals": 3, "prefix": "", "suffix": " €", "color": "gold", "desc": f"−16 centimes · ≈ −8 € le plein de 50 L (calcul) · {PDC}"}}])
t = T[13][0]
beat(13, clip("13"), [{"type": "bigtitle", "lines": ["PROCHAIN TEST :", "LE SÉNAT AMÉRICAIN"], "at_word": w(t, "Sénat")},
 {"type": "source", "text": f"Texte précédent rejeté en novembre · {IL}"}])
t = T[14][0]
beat(14, clip("14"), [{"type": "bigtitle", "lines": ["DÉSESCALADE…", "OU SIMPLE RÉPIT ?"], "at_word": w(t, "désescalade")}])
t = T[15][0]
beat(15, {"blur_prev": True}, [{"type": "cta_telegram", "notif": "Pétrole −5 % : ce que ça change pour ton plein", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
  "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}], cta="long",
  endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
spec = {"id": EP, "date_label": "11 décembre 2026", "brand": "Invest Family Fr", "hook_type": "logowall", "hook_formula": "contre-intuitif",
        "cta_angle": "Le pétrole peut se retourner en une nuit : je te préviens avant que ça touche ton plein", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://www.boursorama.com/bourse/actualites/la-geopolitique-et-les-doutes-sur-la-croissance-font-plonger-le-petrole-18ec5d99c740454e954f365fc5c06f9c",
                    "https://globaleye24.com/news/oil-slumps-5-pct-on-hopes-of-iran-de-escalation-4845",
                    "https://ca.finance.yahoo.com/news/oil-falls-us-house-vote-021031317.html",
                    "https://investinglive.com/commodities/oil-dips-as-us-house-votes-again-to-curb-iran-war-but-the-senate-is-the-real-test/",
                    "https://antigua.news/2026/12/11/brent-crude-oil-price-us-house-iran-war-vote-hormuz-eisenkot",
                    "https://www.ideal-investisseur.fr/bourse-cryptos/le-cac-40-decroche-de-pres-de-2-en-milieu-de-matinee-le-risque-de-censure-et-linflation-americaine-reveillent-la-peur-sur-les-marches-34235.html",
                    "https://www.boursorama.com/bourse/actualites/l-europe-vue-dans-le-rouge-apres-de-nouvelles-turbulences-dans-l-ia-e8d9b01e61264e91849eed6a8ec060b7",
                    "https://prix-du-carburant.com/actualites/gazole-seuil-2-euros-decembre-2026-12-08/",
                    "https://prix-du-carburant.com/actualites/prix-carburants-baisse-1-decembre-2026/"],
        "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats", sum(len(b["say"].split()) for b in B))
