import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep64_yen_160'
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
SF = "Startup Fortune · 27 nov. 2026"
FT = "FatTail · 27 nov. 2026"
BG = "BigGo Finance · 27 nov. 2026"
AS = "Asia Business Daily · 27 nov. 2026"
XT = "XTB · 27 nov. 2026"

# 0 — accroche (headline, formule « personne n'en parle »)
t = "Tout le monde regarde l'OPEP ce dimanche. Le vrai danger, lui, est au Japon."
beat(t, "Tout le monde regarde l'OPEP ce dimanche... Le vrai danger, lui, est au Japon.",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "vrai"))]},
     [{"type": "date", "text": "Dimanche 29 novembre 2026 · Tokyo", "until_beat": 0},
      {"type": "news", "at_word": w(t, "vrai"), "left": "YEN · BANQUE DU JAPON", "right": "27 NOV.", "tag": "PERSONNE N'EN PARLE",
       "headline": "Le yen frôle les 160 pour un dollar, la Banque du Japon envisage une hausse de taux en décembre",
       "highlight": "160 pour un dollar", "sub": f"{SF} · {BG}"}])

t = "Et ce n'est pas le pire : il faut désormais près de 160 yens pour un seul dollar."
beat(t, "Et ce n'est pas le pire... il faut désormais près de cent soixante yens pour un seul dollar.",
     scr("1"),
     [{"type": "screen_counter", "kicker": "DOLLAR / YEN · VEN. 27 NOV.", "value_from": 140, "value_to": 159.3, "decimals": 1,
       "prefix": "", "suffix": " ¥", "color": "red", "pill": "AU-DESSUS DE 160 LES 12 ET 13 NOV.",
       "desc": f"1 dollar ≈ 159,3 yens · {SF} · {FT}"}])

t = "Cette barre, Tokyo la connaît : cet été, le Japon a dépensé plus de 15 000 milliards de yens pour défendre sa monnaie."
beat(t, "Cette barre, Tokyo la connaît... cet été, le Japon a dépensé plus de quinze mille milliards de yens pour défendre sa monnaie.",
     scr("2"),
     [{"type": "screen_counter", "kicker": "TOKYO DÉFEND LE YEN · ÉTÉ 2026", "value_from": 0, "value_to": 96, "decimals": 0,
       "prefix": "≈ ", "suffix": " MDS $", "color": "gold", "pill": "15 400 MDS DE YENS",
       "desc": f"Record · 30 juil.–26 août · opération conjointe avec les États-Unis, le yen à près de 164 · AFP via {SF}"}])

t = "Et à Tokyo, les prix repartent : l'inflation hors produits frais grimpe à 2,9 %, contre 2,6 % en octobre."
beat(t, "Et à Tokyo, les prix repartent... l'inflation hors produits frais grimpe à près de trois pour cent.",
     scr("3"),
     [{"type": "screen_duo",
       "a": {"kicker": "INFLATION TOKYO · OCTOBRE", "value_to": 2.6, "decimals": 1, "prefix": "", "suffix": " %", "color": "gold",
             "desc": "Hors produits frais, sur un an"},
       "b_at_word": w(t, "2,9"),
       "b": {"kicker": "INFLATION TOKYO · NOVEMBRE", "value_to": 2.9, "decimals": 1, "prefix": "", "suffix": " %", "color": "red",
             "desc": f"Estimation provisoire · {FT} · {SF}"}}])

t = "Résultat : à la Banque du Japon, un membre du conseil, Tamura, veut accélérer les hausses de taux."
beat(t, "Résultat... à la Banque du Japon, un membre du conseil, Tamura, veut accélérer les hausses de taux.",
     clip("4"),
     [{"type": "news", "at_word": w(t, "Tamura"), "left": "BANQUE DU JAPON · YAMANASHI", "right": "26 NOV.", "tag": "CITATION",
       "headline": "« Répondre rapidement aux signes de dérapage des prix, y compris en accélérant le rythme des hausses de taux »",
       "highlight": "accélérant le rythme", "sub": f"Naoki Tamura, membre du conseil · {FT} · {AS}"}])

t = "Alors, pourquoi ça te concerne, toi ?"
beat(t, "Alors... pourquoi ça te concerne, toi ?",
     clip("5"),
     [{"type": "bigtitle", "lines": ["ALORS, POURQUOI", "ÇA TE CONCERNE ?"], "at_word": 1}])

t = "Le discours de lundi, je le décortique en direct sur mon Telegram. Lien en bio."
beat(t, "Le discours de lundi, je le décortique en direct sur mon Telegram. Lien en bio.",
     clip("6"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Pendant des années, la planète a emprunté en yens pour presque rien, et placé cet argent ailleurs."
beat(t, "Pendant des années, la planète a emprunté en yens pour presque rien... et placé cet argent ailleurs.",
     clip("7"),
     [{"type": "bigtitle", "lines": ["LE CARRY TRADE", "EMPRUNTER EN YENS"], "at_word": w(t, "emprunté")}])

t = "Le jour où ce mécanisme s'est grippé, le 5 août 2024, la Bourse de Tokyo a chuté de 12 % en une seule séance."
beat(t, "Le jour où ce mécanisme s'est grippé, le cinq août deux mille vingt-quatre, la Bourse de Tokyo a chuté de douze pour cent... en une seule séance.",
     scr("9"),
     [{"type": "screen_counter", "kicker": "TOPIX · 5 AOÛT 2024", "value_from": 0, "value_to": 12, "decimals": 0,
       "prefix": "−", "suffix": " %", "color": "red", "pill": "EN UNE SÉANCE",
       "desc": f"Débouclage du carry trade · {SF}"}])

t = "Toyota, Nissan, SoftBank : à 160, les géants japonais voient leurs bénéfices bouger."
beat(t, "Toyota, Nissan, SoftBank... à cent soixante, les géants japonais voient leurs bénéfices bouger.",
     scr("10"),
     [{"type": "screen_logos", "kicker": "LE SEUIL DES 160 YENS", "value_from": 140, "value_to": 160, "decimals": 0,
       "prefix": "", "suffix": " ¥", "color": "red", "pill": "PRIX IMPORTÉS & BÉNÉFICES",
       "keys": ["TM", "NSANY", "SFTBY"], "desc": f"Fourchette attendue 158–161 cette semaine · {BG}"}])

t = "En face, la Fed : les marchés voient à 94 % une hausse de ses taux le 9 décembre."
beat(t, "En face, la Fed... les marchés voient à plus de neuf chances sur dix une hausse de ses taux, le neuf décembre.",
     scr("11"),
     [{"type": "screen_gauge", "kicker": "HAUSSE DE LA FED LE 9 DÉC. ?", "pill": "94,4 % SELON RATEWATCH",
       "desc": f"27 nov., 9 h 05 (New York) · {FT} · 97-98 % selon le CME FedWatch · {SF}"}])

t = "Et pour une hausse de la Banque du Japon le 18 décembre, les paris dépassent déjà 70 %."
beat(t, "Et pour une hausse de la Banque du Japon le dix-huit décembre, les paris dépassent déjà soixante-dix pour cent.",
     scr("12"),
     [{"type": "screen_counter", "kicker": "HAUSSE DE LA BANQUE DU JAPON · 18 DÉC.", "value_from": 0, "value_to": 70, "decimals": 0,
       "prefix": "> ", "suffix": " %", "color": "gold", "pill": "TAUX : 1,25 % → 1,50 % ?",
       "desc": f"{BG} · près de 80 % selon le Nikkei · {AS}"}])

t = "Prochain rendez-vous : lundi, 2 h 05 heure de Paris. Kazuo Ueda parle à Nagoya."
beat(t, "Prochain rendez-vous... lundi, deux heures cinq, heure de Paris. Kazuo Ueda parle à Nagoya.",
     clip("13"),
     [{"type": "news", "at_word": w(t, "rendez-vous"), "left": "AGENDA · JAPON", "right": "LUN. 30 NOV. · 2 H 05", "tag": "UEDA",
       "headline": "Le gouverneur de la Banque du Japon s'exprime à Nagoya, trois semaines avant la décision du 18 décembre",
       "highlight": "18 décembre", "sub": f"10 h 05 à Tokyo · {FT} · Admirals · 27 nov. 2026"}])

t = "Et toi : le yen peut-il refaire trembler les marchés mondiaux ? Dis-le en commentaire."
beat(t, "Et toi... le yen peut-il refaire trembler les marchés mondiaux ? Dis-le en commentaire.",
     clip("14"),
     [{"type": "bigtitle", "lines": ["LE YEN VA-T-IL", "REFAIRE TREMBLER ?"], "at_word": 2}])

t = "Chaque nuit, je fais le tri dans le bruit pour toi. Sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de 22 000 personnes y sont déjà. Le lien est en bio."
beat(t, "Chaque nuit, je fais le tri dans le bruit pour toi... Sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de vingt-deux mille personnes y sont déjà... Le lien est en bio.",
     {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Yen à 160 : ce qu'Ueda peut changer lundi", "imgs": ["tg_4b2fa9a8.jpg", "tg_1eaa56f0.jpg", "tg_38e4f34b.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "29 novembre 2026", "brand": "Invest Family Fr", "hook_type": "headline",
        "hook_formula": "personne n'en parle", "cta_angle": "Chaque nuit, je fais le tri dans le bruit pour toi", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad", "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://startupfortune.com/tokyo-inflation-backs-a-bank-of-japan-hike-that-may-not-rescue-the-yen/",
                    "https://fattail.ai/global-tightening-wave-tokyo-cpi-boj-dec-18-ecb-bok-fed/",
                    "https://finance.biggo.com/news/e93be02c-7bc3-4c1b-942a-287a7745ed23",
                    "https://www.asiae.co.kr/en/article/2026112714481942303",
                    "https://www.xtb.com/fr/analyses-marches/sp-500-petrole-yen-marches-a-surveiller",
                    "https://admiralmarkets.com/fr/analyses/actualite-marches/bourse-lundi-30-novembre-2026-apercu-week-end"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "chars")
