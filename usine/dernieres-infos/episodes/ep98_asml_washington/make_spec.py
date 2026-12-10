import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep98_asml_washington'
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
def shots(n, text, word):
    return {"shots": [clip(n), dict(clip(n + "b"), at_word=w(text, word))]}
B = []
def beat(text, say, bg, overlays, **kw):
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return b

CLU = "Clubic · 9 déc. 2026"
RTE = "Reuters (Euronext) · 9 déc. 2026"
RTY = "Reuters (Yahoo Finance) · 10 déc. 2026"
BRS = "Boursorama · 10 déc. 2026"
TKP = "TokenPost · 9 déc. 2026"
AKC = "Aktiencheck · 10 déc. 2026"
NLT = "NL Times · 9 déc. 2026"

t = "La 1re entreprise d'Europe a perdu 12 % en un mois. Et le coupable n'est pas la Chine."
beat(t, "La première entreprise d'Europe a perdu douze pour cent en un mois... Et le coupable, ce n'est pas la Chine.",
     shots("0", t, "coupable"),
     [{"type": "date", "text": "JEUDI 10 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
      {"type": "hook_bignum", "value_to": 12, "prefix": "−", "suffix": " %", "unit": "EN UN MOIS",
       "label": "la 1re entreprise d'Europe", "logos": ["ASML", "ASML", "ASML", "ASML"],
       "reveal_at_word": w(t, "mois"), "count_dur": 1.0}])

t = "Elle s'appelle ASML. Plus de 460 milliards d'euros en Bourse."
beat(t, "Elle s'appelle A.S.M.L. ... Plus de quatre cent soixante milliards d'euros en Bourse.",
     clip("1"),
     [{"type": "stock", "key": "ASML", "name": "ASML", "sub": "≈ 463 Md€ en Bourse · baisse sur 1 mois",
       "pct": "−12,4 %", "up": False, "size": "big", "y": 1480, "at_word": w(t, "ASML")},
      {"type": "source", "text": f"{BRS} · {TKP}"}])

t = "Et ce n'est pas fini : la tech européenne recule encore ce jeudi matin."
beat(t, "Et ce n'est pas fini... la tech européenne recule encore ce jeudi matin.",
     scr("2"),
     [{"type": "tickers", "title": "CE JEUDI 10 DÉCEMBRE · MATIN",
       "rows": [{"name": "ASML", "pct": "−1,2 %", "at_word": w(t, "tech"), "up": False},
                {"name": "Tech européenne", "pct": "−1,1 %", "at_word": w(t, "recule"), "up": False},
                {"name": "Stoxx 600", "pct": "−0,3 %", "at_word": w(t, "matin"), "up": False}]},
      {"type": "source", "text": f"{RTY} · {AKC}"}])

t = "Le coupable : un projet de loi américain, le MATCH Act."
beat(t, "Le coupable : un projet de loi américain... le Match Act.",
     clip("3"),
     [{"type": "news", "at_word": 0, "left": "CONGRÈS AMÉRICAIN", "right": "MARDI 8 DÉC.", "tag": "EXPORTATIONS",
       "headline": "Le MATCH Act veut durcir les ventes de machines à puces vers la Chine",
       "highlight": "MATCH Act", "sub": f"{RTE} · {CLU}"}])

t = "Il a été glissé mardi dans la grande loi annuelle de la Défense américaine."
beat(t, "Il a été glissé mardi dans la grande loi annuelle de la Défense américaine.",
     clip("4"),
     [{"type": "bigtitle", "lines": ["CACHÉ DANS LA LOI", "DE LA DÉFENSE"], "at_word": w(t, "glissé")},
      {"type": "source", "text": f"{RTE} · {CLU}"}])

t = "Son but : bloquer en Chine des machines qu'ASML a encore le droit d'y livrer."
beat(t, "Son but : bloquer en Chine des machines qu'A.S.M.L. a encore le droit d'y livrer.",
     clip("5"),
     [{"type": "stock", "key": "ASML", "name": "ASML", "sub": "machines DUV encore autorisées vers la Chine",
       "y": 1480, "at_word": w(t, "ASML")},
      {"type": "source", "text": f"{RTE} · {CLU}"}])

t = "Ses machines les plus avancées y sont déjà interdites. Cette fois, les plus anciennes sont visées."
beat(t, "Ses machines les plus avancées y sont déjà interdites... Cette fois, ce sont les plus anciennes qui sont visées.",
     shots("6", t, "fois"),
     [{"type": "bigtitle", "lines": ["LES ANCIENNES", "MACHINES VISÉES"], "at_word": w(t, "fois")}])

t = "Le problème : la Chine pèse environ 20 % de ses ventes cette année."
beat(t, "Le problème : la Chine pèse environ vingt pour cent de ses ventes cette année.",
     scr("7"),
     [{"type": "screen_counter", "kicker": "PART DE LA CHINE DANS LES VENTES D'ASML", "value_from": 0, "value_to": 20,
       "decimals": 0, "prefix": "≈ ", "suffix": " %", "color": "red", "pill": "1 EURO SUR 5 · ANNÉE 2026",
       "desc": f"{RTE} · {CLU}"}])

t = "Alors… combien ASML peut-elle perdre ?"
beat(t, "Alors... combien A.S.M.L. peut-elle perdre ?",
     clip("8"),
     [{"type": "bigtitle", "lines": ["COMBIEN ASML", "PEUT-ELLE PERDRE ?"], "at_word": 1}])

t = "Ce bras de fer, je le suis en direct sur mon Telegram. Lien en bio."
beat(t, "Ce bras de fer, je le suis en direct sur mon Télégrame. Lien en bio.",
     clip("9"),
     [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Selon JPMorgan, jusqu'à 10 % de ses ventes de 2028."
beat(t, "Selon J.P. Morgan... jusqu'à dix pour cent de ses ventes de deux mille vingt-huit.",
     scr("10"),
     [{"type": "screen_counter", "kicker": "VENTES 2028 MENACÉES · ESTIMATION", "value_from": 0, "value_to": 10,
       "decimals": 0, "prefix": "≈ ", "suffix": " %", "color": "red", "pill": "SELON JPMORGAN · SI LA LOI PASSE",
       "desc": f"{AKC} · {NLT}"}])

t = "Pourquoi maintenant ? L'affaire des puces Nvidia détournées vers la Chine a durci le Congrès."
beat(t, "Pourquoi maintenant ? L'affaire des puces Nvidia détournées vers la Chine a durci le Congrès.",
     clip("12"),
     [{"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "puces détournées vers la Chine : enquêtes en cours",
       "y": 1480, "at_word": w(t, "Nvidia")},
      {"type": "source", "text": f"{CLU} · {NLT}"}])

t = "Les Pays-Bas montent au front. Leur Premier ministre juge ces mesures « extrêmement imprudentes »."
beat(t, "Les Pays-Bas montent au front... Leur Premier ministre juge ces mesures extrêmement imprudentes.",
     clip("13"),
     [{"type": "news", "at_word": 0, "left": "LA HAYE", "right": "DÉCEMBRE 2026", "tag": "RIPOSTE",
       "headline": "Le Premier ministre néerlandais juge les mesures américaines « extrêmement imprudentes »",
       "highlight": "« extrêmement imprudentes »", "sub": f"{BRS} · {TKP}"}])

t = "Il compte en parler à Donald Trump la semaine prochaine, au sommet du G20 en Floride."
beat(t, "Il compte en parler à Donald Trump la semaine prochaine, au sommet du G. vingt, en Floride.",
     clip("14"),
     [{"type": "bigtitle", "lines": ["RENDEZ-VOUS", "AU G20"], "at_word": w(t, "G20")},
      {"type": "source", "text": f"{RTE} · {CLU}"}])

t = "Pour toi, c'est concret : si tu as un ETF Europe dans ton PEA, ASML en fait sûrement partie."
beat(t, "Pour toi, c'est concret... si tu as un E.T.F. Europe dans ton P.E.A., A.S.M.L. en fait sûrement partie.",
     clip("15"),
     [{"type": "stock", "key": "ASML", "name": "ASML", "sub": "1re capitalisation d'Europe",
       "y": 1480, "at_word": w(t, "ASML")},
      {"type": "source", "text": f"{RTE} · {BRS}"}])

t = "Alors : simple bras de fer politique… ou début d'une guerre des puces qui touche l'Europe ?"
beat(t, "Alors... simple bras de fer politique... ou début d'une guerre des puces qui touche l'Europe ?",
     clip("16"),
     [{"type": "bigtitle", "lines": ["BRAS DE FER…", "OU GUERRE DES PUCES ?"], "at_word": 2}])

t = ("Washington décide souvent la nuit. Sur mon canal Telegram gratuit, tu l'as au réveil : l'actu géopolitique et "
     "financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de 22 000 "
     "personnes y sont déjà. Le lien est en bio.")
say = ("Washington décide souvent la nuit... Sur mon canal Télégrame gratuit, tu l'as au réveil : l'actu géopolitique et "
       "financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de vingt-deux mille "
       "personnes y sont déjà. Le lien est en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "ASML : ce que la loi américaine change pour l'Europe",
       "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760,
       "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "10 décembre 2026", "brand": "Invest Family Fr",
        "hook_type": "bignum", "hook_formula": "coupable inattendu",
        "cta_angle": "Washington décide la nuit : sur Telegram tu l'as au réveil", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": [
            "https://live.euronext.com/en/financial-news/asml-warns-us-bill-could-curb-its-china-sales",
            "https://www.clubic.com/actualite-643573-le-geant-europeen-asml-s-oppose-au-match-act-et-s-inquiete-des-restrictions-pour-toute-l-industrie-des-puces.html",
            "https://www.boursorama.com/cours/1rAASML/",
            "https://www.tokenpost.com/news/regulation/71678",
            "https://aktiencheck.de/artikel/asml-aktie-eurostoxx50-verlierer-am-morgen-2026-12-10",
            "https://finance.yahoo.com/markets/world-indices/articles/european-shares-slip-fed-signals-081830463.html",
            "https://nltimes.nl/2026/12/09/asml-warns-us-chip-export-restrictions-unintended-consequences"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats", sum(len(b["say"].split()) for b in B), "mots")
