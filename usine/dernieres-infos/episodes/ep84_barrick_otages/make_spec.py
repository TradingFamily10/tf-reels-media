import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep84_barrick_otages'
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

RT = "Reuters · 5 déc. 2026"
MM = "AFP via Malay Mail · 5 déc. 2026"
DP = "Daily Pakistan · 30 sept. 2026"
RIO = "The Rio Times · 5 déc. 2026"
CA = "CryptoActu · 5 déc. 2026"

# 0 — accroche headline, formule « personne n'en parle »
t = "Tout le monde regarde le bitcoin. Le vrai choc de la nuit vise une mine à 9 milliards."
beat(t, "Tout le monde regarde le bitcoin... Le vrai choc de la nuit vise une mine à neuf milliards de dollars.",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "vrai"))]},
     [{"type": "date", "text": "SAMEDI 5 DÉCEMBRE 2026 · PAKISTAN", "until_beat": 1},
      {"type": "news", "at_word": w(t, "vrai"), "left": "PAKISTAN · MINES", "right": "5 DÉC.", "tag": "ATTAQUE",
       "headline": "Attaque armée contre la mine géante de Barrick : des otages étrangers",
       "highlight": "des otages étrangers", "sub": f"{RT} · {MM}"}])

t = "Et ce n'est pas le pire : des étrangers ont été pris en otage sur le site."
beat(t, "Et ce n'est pas le pire... des étrangers ont été pris en otage sur le site.",
     clip("1"),
     [{"type": "bigtitle", "lines": ["DES OTAGES", "ÉTRANGERS"], "at_word": w(t, "étrangers")},
      {"type": "source", "text": f"{RT} · {MM}"}])

t = "La cible : Reko Diq, l'un des plus grands gisements de cuivre et d'or inexploités au monde."
beat(t, "La cible... Réko Dik, l'un des plus grands gisements de cuivre et d'or inexploités au monde.",
     scr("2"),
     [{"type": "screen_counter", "kicker": "REKO DIQ · COÛT DU PROJET", "value_from": 0, "value_to": 9, "decimals": 0,
       "prefix": "≈ ", "suffix": " Md$", "color": "gold", "pill": "CUIVRE + OR · BALOUTCHISTAN", "desc": f"{DP} · {RT}"}])

t = "Le site est détenu à 50 % par Barrick, un géant canadien de l'or."
beat(t, "Le site est détenu à moitié par Barrik, un géant canadien de l'or.",
     clip("3"),
     [{"type": "stock", "key": "GOLD", "name": "Barrick", "sub": "Détient 50 % de Reko Diq", "pct": "50 %", "up": True,
       "size": "big", "y": 1480, "at_word": w(t, "Barrick")},
      {"type": "source", "text": f"{RT} · {MM}"}])

t = "Sur 37 ans, la mine doit sortir 13 millions de tonnes de cuivre. Et près de 18 millions d'onces d'or."
beat(t, "Sur trente-sept ans, la mine doit sortir treize millions de tonnes de cuivre... Et près de dix-huit millions d'onces d'or.",
     scr("4"),
     [{"type": "screen_duo",
       "a": {"kicker": "CUIVRE · SUR 37 ANS", "value_to": 13.1, "decimals": 1, "prefix": "", "suffix": " Mt", "color": "gold",
             "desc": "millions de tonnes"},
       "b_at_word": w(t, "onces") - 2,
       "b": {"kicker": "OR · SUR 37 ANS", "value_to": 17.9, "decimals": 1, "prefix": "", "suffix": " M oz", "color": "gold",
             "desc": f"{DP}"}}])

t = "Alors pourquoi des séparatistes s'attaquent-ils à ce trésor ?"
beat(t, "Alors... pourquoi des séparatistes s'attaquent-ils à ce trésor ?",
     clip("5"),
     [{"type": "bigtitle", "lines": ["POURQUOI", "CE TRÉSOR ?"], "at_word": 1}])

t = "Cette crise, je la suis en temps réel sur mon Telegram. Lien en bio."
beat(t, t, clip("6"),
     [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Le Baloutchistan est la province la plus pauvre du Pakistan. Les séparatistes y visent les mines et les chantiers."
beat(t, "Le Baloutchistan est la province la plus pauvre du Pakistan... Les séparatistes y visent les mines et les chantiers.",
     {"shots": [clip("7"), dict(clip("7b"), at_word=w(t, "séparatistes"))]},
     [{"type": "bigtitle", "lines": ["LA PROVINCE", "LA PLUS PAUVRE"], "at_word": w(t, "pauvre")},
      {"type": "source", "text": f"{MM}"}])

t = "Islamabad accuse l'Armée de libération du Baloutchistan. Et pointe l'Inde, qui dément."
beat(t, "Islamabad accuse l'Armée de libération du Baloutchistan... Et pointe l'Inde, qui dément.",
     clip("8"),
     [{"type": "news", "at_word": 1, "left": "PAKISTAN · INDE", "right": "5 DÉC.", "tag": "REVENDICATION",
       "headline": "Islamabad dénonce une « procuration indienne », New Delhi nie tout soutien aux séparatistes",
       "highlight": "New Delhi nie", "sub": f"{MM} · {RT}"}])

t = "Et ce n'est pas un coup isolé : la semaine dernière, onze mineurs enlevés ont été tués dans la province."
beat(t, "Et ce n'est pas un coup isolé... la semaine dernière, onze mineurs enlevés ont été tués dans la province.",
     scr("9"),
     [{"type": "screen_counter", "kicker": "MINEURS TUÉS · KOHLU", "value_from": 0, "value_to": 11, "decimals": 0,
       "prefix": "", "suffix": "", "color": "red", "pill": "LA SEMAINE DERNIÈRE", "desc": f"{MM}"}])

t = "Barrick avait déjà ralenti le chantier, et repoussé son réexamen à mi-2027."
beat(t, "Barrik avait déjà ralenti le chantier, et repoussé son réexamen à la mi-deux mille vingt-sept.",
     clip("10"),
     [{"type": "stock", "key": "GOLD", "name": "Barrick", "sub": "Réexamen de Reko Diq repoussé", "pct": "MI-2027", "up": False,
       "y": 1460, "at_word": 0},
      {"type": "source", "text": f"{RT} · {DP}"}])

t = "La première production, prévue fin 2028, pourrait glisser à 2029 ou plus tard."
beat(t, "La première production, prévue fin deux mille vingt-huit, pourrait glisser à deux mille vingt-neuf, ou plus tard.",
     scr("11"),
     [{"type": "screen_duo",
       "a": {"kicker": "PRÉVU AU DÉPART", "value_to": 2028, "decimals": 0, "prefix": "FIN ", "suffix": "", "color": "gold",
             "desc": "première production"},
       "b_at_word": w(t, "glisser"),
       "b": {"kicker": "DÉSORMAIS", "value_to": 2029, "decimals": 0, "prefix": "", "suffix": " +", "color": "red",
             "desc": f"{DP} · {MM}"}}])

t = "Pourquoi ça te concerne ? Le cuivre, c'est le métal des voitures électriques, des réseaux et de l'IA."
beat(t, "Pourquoi ça te concerne ?... Le cuivre, c'est le métal des voitures électriques, des réseaux, et de l'I.A.",
     {"shots": [clip("12"), dict(clip("12b"), at_word=w(t, "réseaux"))]},
     [{"type": "bigtitle", "lines": ["LE MÉTAL", "DE L'ÉLECTRIFICATION"], "at_word": w(t, "cuivre")}])

t = "L'action Barrick cédait moins de 1 % après la clôture. L'once d'or, elle, finissait à 3 784 dollars."
beat(t, "L'action Barrik cédait moins d'un pour cent après la clôture... L'once d'or, elle, finissait à trois mille sept cent quatre-vingt-quatre dollars.",
     scr("14"),
     [{"type": "tickers", "title": "VEN. 4/12 · APRÈS LA CLÔTURE", "rows": [
        {"name": "Barrick", "pct": "< −1 %", "at_word": w(t, "Barrick"), "key": "GOLD"},
        {"name": "Or (once)", "pct": "+0,61 %", "at_word": w(t, "once"), "key": "XAU", "up": True}]},
      {"type": "source", "text": f"{RT} · {RIO}"}])

t = "Prochain rendez-vous : lundi, à la réouverture des marchés."
beat(t, "Prochain rendez-vous : lundi, à la réouverture des marchés.",
     clip("15"),
     [{"type": "date", "text": "LUNDI : RÉOUVERTURE DES MARCHÉS", "at_word": 0}])

t = "Et toi : une mine géante en zone de conflit, chance pour le pays ou bombe à retardement ?"
beat(t, "Et toi... une mine géante en zone de conflit, chance pour le pays, ou bombe à retardement ?",
     clip("16"),
     [{"type": "bigtitle", "lines": ["CHANCE", "OU BOMBE ?"], "at_word": 9}])

t = ("22 000 personnes ont déjà une longueur d'avance. Il ne manque que toi. Sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées et mes opportunités en temps réel. Le lien est en bio.")
say = ("Plus de vingt-deux mille personnes ont déjà une longueur d'avance... Il ne manque que toi. Sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, "
       "mes analyses d'actions détaillées et mes opportunités en temps réel. Le lien est en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Pakistan : ce que je surveille lundi", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "5 décembre 2026", "brand": "Invest Family Fr", "hook_type": "headline",
        "hook_formula": "personne n'en parle", "cta_angle": "22 000 personnes ont déjà une longueur d'avance. Il ne manque que toi.",
        "cta_type": "notif_scroll",
        "voice": {"engine": "supertonic3", "sid": 6, "speed": 1.16, "note": "Hedra : 1 crédit restant, voix de secours"},
        "sources": ["https://www.yahoo.com/news/articles/militants-attack-barricks-reko-diq-212800719.html",
                    "https://srnnews.com/militants-attack-barricks-reko-diq-project-in-pakistan-take-hostages/",
                    "https://www.malaymail.com/news/world/2026/12/05/pakistan-militants-seize-foreign-hostages-in-attack-on-canadian-run-mine/246025",
                    "https://en.dailypakistan.com.pk/30-Sep-2026/mining-giant-barrick-slows-9-billion-reko-diq-project-citing-balochistan-security-situation",
                    "https://riotimesonline.com/global-economy-briefing-december-5-2026",
                    "https://cryptoactu.com/lecture-marche-2026-12-05/"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "car.")
