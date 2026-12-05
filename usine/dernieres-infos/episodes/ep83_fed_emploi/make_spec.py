import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep83_fed_emploi'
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



BD = "AFP · Zonebourse (Bourse Direct) · 4 déc. 2026"
FS = "FinScans · 4 déc. 2026"
W7 = "24/7 Wall St. · 4 déc. 2026"
YF = "Yahoo Finance · 4 déc. 2026"
DN = "Deseret News · 4 déc. 2026"
BO = "Boursorama (Reuters) · 4 déc. 2026"

# 0 — accroche breaking, formule « contre-intuitif »
t = "L'Amérique perd 6 000 emplois. Et la Fed va quand même monter ses taux."
beat(t, "L'Amérique perd six mille emplois... Et la Fède va quand même monter ses taux.",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "Fed"))]},
     [{"type": "date", "text": "SAMEDI 5 DÉCEMBRE 2026 · LE DOSSIER DE LA SEMAINE", "until_beat": 0},
      {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["−6 000 EMPLOIS", "ET LA FED", "VA MONTER SES TAUX"]}])

t = "Et ce n'est pas le pire : 78 000 emplois effacés des deux mois précédents."
beat(t, "Et ce n'est pas le pire... soixante-dix-huit mille emplois effacés des deux mois précédents.",
     scr("1"),
     [{"type": "screen_counter", "kicker": "RÉVISIONS · SEPT. + OCT.", "value_from": 0, "value_to": 78000, "decimals": 0,
       "prefix": "−", "suffix": "", "color": "red", "pill": "SEPTEMBRE : +3 000 SEULEMENT", "desc": f"{W7} · {YF}"}])

t = "Les économistes attendaient 90 000 créations en novembre. Résultat : 6 000 postes détruits."
beat(t, "Les économistes attendaient quatre-vingt-dix mille créations en novembre... Résultat : six mille postes détruits.",
     scr("2"),
     [{"type": "screen_duo",
       "a": {"kicker": "ATTENDUS · NOVEMBRE", "value_to": 90000, "decimals": 0, "prefix": "+", "suffix": "", "color": "gold",
             "desc": "consensus des économistes"},
       "b_at_word": w(t, "Résultat") + 1,
       "b": {"kicker": "RÉALITÉ", "value_to": 6000, "decimals": 0, "prefix": "−", "suffix": "", "color": "red",
             "desc": f"{BD} · {FS}"}}])

t = "Vendredi, Wall Street a encaissé : le Nasdaq a perdu 2,37 %."
beat(t, "Vendredi, Wall Street a encaissé... le Nasdaq a perdu plus de deux pour cent.",
     scr("3"),
     [{"type": "tickers", "title": "CLÔTURE · VEN. 4/12", "rows": [
        {"name": "Nasdaq", "pct": "−2,37 %", "at_word": w(t, "Nasdaq")},
        {"name": "S&P 500", "pct": "−1,47 %", "at_word": w(t, "Nasdaq") + 1},
        {"name": "CAC 40", "pct": "−0,22 %", "at_word": w(t, "2,37")}]},
      {"type": "source", "text": f"{BO} · {BD}"}])

t = "Alors pourquoi la Fed veut-elle serrer la vis maintenant ?"
beat(t, "Alors... pourquoi la Fède veut-elle serrer la vis maintenant ?",
     clip("4"),
     [{"type": "bigtitle", "lines": ["POURQUOI SERRER", "LA VIS MAINTENANT ?"], "at_word": 1}])

t = "La décision de mercredi, je la décortique en direct sur mon Telegram. Lien en bio."
beat(t, t, clip("5"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "La réponse tient en un chiffre : 3,8 %. L'inflation américaine en octobre."
beat(t, "La réponse tient en un chiffre... près de quatre pour cent. L'inflation américaine en octobre.",
     scr("6"),
     [{"type": "screen_counter", "kicker": "INFLATION US · OCTOBRE", "value_from": 0, "value_to": 3.8, "decimals": 1,
       "prefix": "+", "suffix": " %", "color": "red", "pill": "OBJECTIF DE LA FED : 2 %", "desc": f"{FS} · {DN}"}])

t = "Presque le double de l'objectif. Et les salaires, eux, ne montent que de 3 %."
beat(t, "Presque le double de l'objectif... Et les salaires, eux, ne montent que de trois pour cent.",
     scr("7"),
     [{"type": "screen_duo",
       "a": {"kicker": "PRIX · SUR UN AN", "value_to": 3.8, "decimals": 1, "prefix": "+", "suffix": " %", "color": "red",
             "desc": "inflation d'octobre"},
       "b_at_word": w(t, "salaires"),
       "b": {"kicker": "SALAIRES · SUR UN AN", "value_to": 3, "decimals": 0, "prefix": "+", "suffix": " %", "color": "gold",
             "desc": f"{W7} · {DN}"}}])

t = "Les prix courent plus vite que les payes. Pour la Fed, c'est l'ennemi numéro un."
beat(t, "Les prix courent plus vite que les payes... Pour la Fède, c'est l'ennemi numéro un.",
     clip("8"),
     [{"type": "bigtitle", "lines": ["LES PRIX DÉPASSENT", "LES PAYES"], "at_word": 1}])

t = "Conséquence : 94,6 % des investisseurs parient sur une hausse mercredi."
beat(t, "Conséquence... plus de neuf investisseurs sur dix parient sur une hausse mercredi.",
     scr("9"),
     [{"type": "screen_counter", "kicker": "PROBA. HAUSSE FED · 9 DÉC.", "value_from": 0, "value_to": 94.6, "decimals": 1,
       "prefix": "", "suffix": " %", "color": "gold", "pill": "+0,25 POINT ATTENDU", "desc": f"CME FedWatch via {BD} · {FS}"}])

t = "Son taux directeur passerait au-dessus de 4 %."
beat(t, "Son taux directeur passerait au-dessus de quatre pour cent.",
     scr("10"),
     [{"type": "screen_duo",
       "a": {"kicker": "AUJOURD'HUI", "value_to": 4, "decimals": 2, "prefix": "3,75 – ", "suffix": " %", "color": "gold",
             "desc": "fourchette des Fed funds"},
       "b_at_word": w(t, "4"),
       "b": {"kicker": "APRÈS LE 9 DÉC. ?", "value_to": 4.25, "decimals": 2, "prefix": "4 – ", "suffix": " %", "color": "red",
             "desc": f"{FS} · {YF}"}}])

t = "Et ce ne serait pas une première : en juillet, l'emploi avait déjà reculé. La Fed avait monté ses taux en septembre."
beat(t, "Et ce ne serait pas une première... en juillet, l'emploi avait déjà reculé. La Fède avait monté ses taux en septembre.",
     clip("11"),
     [{"type": "news", "at_word": w(t, "juillet"), "left": "ÉTATS-UNIS · BANQUE CENTRALE", "right": "16 SEPT.", "tag": "PRÉCÉDENT",
       "headline": "Malgré un recul de l'emploi en juillet, la Fed relève ses taux d'un quart de point en septembre",
       "highlight": "relève ses taux", "sub": f"{W7} · {DN}"}])

t = "Et pour toi, en France ? Le dollar a touché son plus haut depuis mars 2025."
beat(t, "Et pour toi, en France ?... Le dollar a touché son plus haut depuis mars deux mille vingt-cinq.",
     clip("12"),
     [{"type": "bigtitle", "lines": ["DOLLAR AU PLUS HAUT", "DEPUIS MARS 2025"], "at_word": w(t, "dollar")},
      {"type": "source", "text": "Reuters · Saxo · KuCoin News · 4 déc. 2026"}])

t = "Un dollar plus fort, c'est un baril et des produits importés plus chers en euros."
beat(t, "Un dollar plus fort, c'est un baril et des produits importés plus chers en euros.",
     {"shots": [clip("13"), dict(clip("13b"), at_word=w(t, "produits"))]}, [])

t = "Mercredi 9 décembre, la Fed tranche. Et tous les marchés retiendront leur souffle."
beat(t, "Mercredi neuf décembre, la Fède tranche... Et tous les marchés retiendront leur souffle.",
     clip("14"),
     [{"type": "date", "text": "MER. 9/12 : DÉCISION DE LA FED", "at_word": 0}])

t = "Et toi : la Fed a raison de combattre les prix, ou elle va casser l'emploi ?"
beat(t, "Et toi... la Fède a raison de combattre les prix, ou elle va casser l'emploi ?",
     clip("15"),
     [{"type": "bigtitle", "lines": ["COMBATTRE LES PRIX", "OU CASSER L'EMPLOI ?"], "at_word": 3}])

t = ("La prochaine secousse, tu veux la subir ou la voir venir ? Sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de 22 000 personnes y sont déjà. Le lien est en bio.")
say = ("La prochaine secousse, tu veux la subir... ou la voir venir ? Sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, "
       "mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de vingt-deux mille personnes y sont déjà... Le lien est en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Fed : mon scénario pour mercredi", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "5 décembre 2026", "brand": "Invest Family Fr", "hook_type": "breaking",
        "hook_formula": "contre-intuitif", "cta_angle": "La prochaine secousse, tu veux la subir ou la voir venir ?",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad",
                  "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://www.boursedirect.fr/fr/actualites/categorie/analyse-de-la-tendance-des-marches/le-cac-40-stoppe-sa-serie-l-ia-questionne-encore-zone-bourse-ed566b2b2d016fd544af48fa9f052aa21b7fda7f",
                    "https://finscans.com/news/2026/12/04/us-economy-sheds-6000-jobs-in-november-as-fed-rate-hike",
                    "https://247wallst.com/investing/2026/12/04/jobs-report-today-shows-the-u-s-lost-6000-jobs-in-november-the-last-time-payrolls-fell-kevin-warshs-fed-raised-rates-anyway/",
                    "https://finance.yahoo.com/economy/policy/articles/us-jobs-shock-wont-stop-163419704.html",
                    "https://www.deseret.com/business/2026/12/04/employment-market-us-jobs-sector-losses-wages-inflation-interest-rates-federal-reserve/",
                    "https://www.boursorama.com/bourse/actualites/wall-street-recule-et-cloture-une-semaine-mouvementee-la-ou-elle-avait-commence-d6f295fc75efbb4b30627e4b98588bb7",
                    "https://www.investing.com/news/economy-news/asian-shares-rise-on-tech-rally-bitcoin-extends-fall-on-encryption-fear-5065978",
                    "https://www.home.saxo/en-sg/content/articles/macro/asia-market-quick-take--4-december-2026-04122026",
                    "https://www.kucoin.com/fr/news/flash/dollar-hits-21-month-high-amid-fed-tightening-expectations"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "car.")
