import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep80_or_decroche'
D = f'/home/claude/kit/episodes/{EP}'
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = json.load(open(f'{D}/cx.json')) if os.path.exists(f'{D}/cx.json') else {}
SS = json.load(open(f'{D}/ss.json')) if os.path.exists(f'{D}/ss.json') else {}
INS = json.load(open(f'{D}/inset.json')) if os.path.exists(f'{D}/inset.json') else {}
def clip(n, ss=None, cx=None):
    d = {"clip": f"b{n}.mp4", "ss": SS.get(n, 1) if ss is None else ss, "cx": CX.get(n, 0.5) if cx is None else cx}
    if n in INS: d["inset"] = INS[n]
    return d
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def beat(text, say, bg, overlays, **kw):
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return b

AA = "Anadolu via ua.news · 4 déc. 2026"
AN = "ANC (cotations Swissquote) · 4 déc. 2026"
KC = "KuCoin News · 4 déc. 2026"
BF = "Le Blog Finance (record du 28 janv.)"
CME = "CME FedWatch via Reuters"

t = "Tout le monde regarde le bitcoin. Ce matin, l'or chute de 2,25 %."
beat(t, "Tout le monde regarde le bitcoin... Ce matin, c'est l'or qui chute de plus de deux pour cent.",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "matin"))]},
     [{"type": "date", "text": "VENDREDI 4 DÉCEMBRE 2026 · MATIN", "until_beat": 0},
      {"type": "bigtitle", "lines": ["L'OR", "DÉCROCHE"], "at_word": w(t, "matin")},
      {"type": "stock", "key": "XAU", "name": "Or (once)", "sub": "≈ 3 650 $ · 6 h 53 (Paris)", "pct": "−2,25 %", "up": False,
       "size": "big", "y": 1520, "at_word": w(t, "chute")}])

t = "Et ce n'est pas le pire : l'argent, lui, plonge de près de 5 %."
beat(t, "Et ce n'est pas le pire... l'argent, lui, plonge de près de cinq pour cent.",
     scr("1"),
     [{"type": "screen_counter", "kicker": "ARGENT · ONCE", "value_from": 45.56, "value_to": 43.30, "decimals": 2,
       "prefix": "", "suffix": " $", "color": "red", "pill": "−4,96 % CE MATIN", "desc": f"{AA} · {AN}", "logo": "XAG"}])

t = "L'once d'or retombe autour de 3 650 dollars."
beat(t, "L'once d'or retombe autour de trois mille six cent cinquante dollars.",
     scr("2"),
     [{"type": "screen_counter", "kicker": "OR · ONCE", "value_from": 3734, "value_to": 3650, "decimals": 0,
       "prefix": "", "suffix": " $", "color": "red", "pill": "≈ −84 $ EN QUELQUES HEURES", "desc": f"{AA} · {AN}", "logo": "XAU"}])

t = "Pourtant, hier encore, l'or et l'argent grimpaient de plus de 3 %."
beat(t, "Pourtant, hier encore, l'or et l'argent grimpaient de plus de trois pour cent.",
     clip("3"),
     [{"type": "tickers", "title": "HIER · JEU. 3 DÉC.", "rows": [
        {"name": "Or", "pct": "> +3 %", "at_word": w(t, "or"), "key": "XAU", "up": True},
        {"name": "Argent", "pct": "+4,5 %", "at_word": w(t, "argent"), "key": "XAG", "up": True}]},
      {"type": "source", "text": f"{AN} · {AA}"}])

t = "Alors, qui a fait tomber la valeur refuge en une seule matinée ?"
beat(t, "Alors... qui a fait tomber la valeur refuge en une seule matinée ?",
     clip("4"),
     [{"type": "bigtitle", "lines": ["QUI A FAIT", "TOMBER L'OR ?"], "at_word": 1}])

t = "Ce décrochage, je le suis en direct sur mon Telegram. Lien en bio."
beat(t, "Ce décrochage, je le suis en direct sur mon Telegram. Lien en bio.",
     clip("5"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Premier coupable : le dollar, au plus haut depuis 21 mois."
beat(t, "Premier coupable... le dollar, au plus haut depuis vingt et un mois.",
     clip("6"),
     [{"type": "news", "at_word": 0, "left": "MARCHÉS · DEVISES", "right": "4 DÉC.", "tag": "DOLLAR",
       "headline": "L'or recule, le dollar au plus haut depuis 21 mois avant l'emploi américain",
       "highlight": "plus haut depuis 21 mois", "sub": f"{AN} · {KC}"}])

t = "Son indice touche 105, sa sixième semaine de hausse d'affilée."
beat(t, "Son indice touche cent cinq... sa sixième semaine de hausse d'affilée.",
     scr("7"),
     [{"type": "screen_counter", "kicker": "INDICE DOLLAR", "value_from": 104.08, "value_to": 105.23, "decimals": 2,
       "prefix": "", "suffix": "", "color": "green", "pill": "PLUS HAUT DEPUIS MARS 2025", "desc": f"{AN} · {KC} : +1,1 % sur la semaine"}])

t = "Or l'or se paie en dollars : quand le dollar monte, il coûte plus cher au reste du monde."
beat(t, "Or, l'or se paie en dollars... quand le dollar monte, il coûte plus cher au reste du monde.",
     {"shots": [clip("8"), dict(clip("8b"), at_word=w(t, "quand"))]},
     [{"type": "source", "text": f"{AN} · {AA}"}])

t = "Deuxième coupable : la Fed. Mercredi, une hausse de taux est attendue à plus de 90 %."
beat(t, "Deuxième coupable : la Fède. Mercredi, une hausse de taux est attendue à plus de quatre-vingt-dix pour cent.",
     scr("9"),
     [{"type": "screen_counter", "kicker": "FED · MER. 9 DÉC.", "value_from": 0, "value_to": 92.5, "decimals": 1,
       "prefix": "", "suffix": " %", "color": "gold", "pill": "PROBABILITÉ D'UNE HAUSSE DE 0,25 POINT", "desc": f"{CME} · {AN}"}])

t = "Et l'or ne rapporte aucun intérêt : quand les taux montent, il perd de son attrait."
beat(t, "Et l'or ne rapporte aucun intérêt... quand les taux montent, il perd de son attrait.",
     clip("10"),
     [{"type": "bigtitle", "lines": ["0 INTÉRÊT", "TAUX EN HAUSSE"], "at_word": w(t, "taux")}])

t = "Troisième coupable : les prises de bénéfices avant l'emploi américain."
beat(t, "Troisième coupable : les prises de bénéfices... avant l'emploi américain.",
     scr("11"),
     [{"type": "screen_duo", "a": {"kicker": "EMPLOIS US · OCTOBRE", "value_to": 165000, "prefix": "+", "suffix": "", "color": "cyan",
        "desc": "Chiffre précédent"}, "b_at_word": w(t, "avant"),
       "b": {"kicker": "NOVEMBRE · ATTENDU", "value_to": 90000, "prefix": "+", "suffix": "", "color": "red", "desc": "Publication à 14 h 30"}},
      {"type": "source", "text": f"Consensus · {AN}"}])

t = "Résultat : depuis janvier, l'or a perdu plus de 15 %."
beat(t, "Résultat : depuis janvier, l'or a perdu plus de quinze pour cent.",
     clip("12"),
     [{"type": "stock", "key": "XAU", "name": "Or", "sub": "Depuis le 1er janvier 2026", "pct": "> −15 %", "up": False,
       "y": 420, "at_word": w(t, "janvier")},
      {"type": "source", "text": AA}])

t = "Il évolue un tiers sous son record de fin janvier : plus de 5 400 dollars."
beat(t, "Il évolue un tiers sous son record de fin janvier... plus de cinq mille quatre cents dollars.",
     scr("13"),
     [{"type": "screen_counter", "kicker": "OR · DEPUIS LE RECORD", "value_from": 5420, "value_to": 3650, "decimals": 0,
       "prefix": "", "suffix": " $", "color": "red", "pill": "≈ −33 % · RECORD DU 28 JANV. 2026", "desc": f"{BF} · {AA} · calcul", "logo": "XAU"}])

t = "Prochain test : l'emploi américain à 14 h 30. Puis la Fed, mercredi."
beat(t, "Prochain test : l'emploi américain à quatorze heures trente... Puis la Fède, mercredi.",
     clip("15"),
     [{"type": "date", "text": "AUJ. 14 H 30 : EMPLOI US · MER. 9/12 : FED", "at_word": 0},
      {"type": "source", "text": f"{AN} · {CME}"}])

t = "Et toi : simple trou d'air, ou l'or a-t-il perdu son statut de refuge ?"
beat(t, "Et toi... simple trou d'air, ou l'or a-t-il perdu son statut de refuge ?",
     clip("16"),
     [{"type": "bigtitle", "lines": ["TROU D'AIR", "OU FIN DU REFUGE ?"], "at_word": 1}])

t = ("Si tu veux comprendre avant les autres au lieu de subir, rejoins mon canal Telegram gratuit : l'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées, mes opportunités en temps réel. Plus de 22 000 personnes y sont déjà. Le lien est en bio.")
say = ("Si tu veux comprendre avant les autres au lieu de subir, rejoins mon canal Telegram gratuit : l'actu géopolitique et financière décortiquée, "
       "mes analyses d'actions détaillées, mes opportunités en temps réel. Plus de vingt-deux mille personnes y sont déjà... Le lien est en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "L'or −2 %, l'argent −5 % : ce qui se passe", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "4 décembre 2026", "brand": "Invest Family Fr", "hook_type": "chip",
        "hook_formula": "personne n'en parle", "cta_angle": "Si tu veux comprendre avant les autres au lieu de subir",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad",
                  "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://ancstockinvestments.com/blog/2026/12/04/gold-falls-before-payrolls-dollar-21-month-high/",
                    "https://ua.news/en/dovkolo-svitu/zoloto-podeshevshalo-na-2-25-do-3650-dolariv-za-untsiiu-anadolu-agency",
                    "https://www.kucoin.com/fr/news/flash/dollar-hits-21-month-high-amid-fed-tightening-expectations",
                    "https://www.goodreturns.in/news/gold-silver-rate-today-live-4-december-2026-comex-mcx-gold-price-silver-price-24k-22k-18k-gold-rates-1551391.html",
                    "https://www.leblogfinance.fr/le-prix-de-lor-efface-les-gains-de-2026-alors-que-les-paris-sur-une-hausse-de-la-fed-grimpent-a-70-largent-glisse/",
                    "https://www.moneyvox.fr/bourse/actualites/111558/le-cac-40-en-plein-doute-ce-vendredi-4-decembre"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "car.", sum(len(b["say"].split()) for b in B), "mots")
