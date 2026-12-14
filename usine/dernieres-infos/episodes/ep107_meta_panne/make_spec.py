import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep107_meta_panne'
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
def clip(n, ss=None, cx=None):
    return {"clip": f"b{n}.mp4", "ss": SS.get(n, 1) if ss is None else ss, "cx": CX.get(n, 0.5) if cx is None else cx}
def scr(n): return {"screen": True, "under": clip(n)}
B = []; i = iter(enumerate(T))
def beat(bg, overlays, **kw):
    k, (text, say) = next(i)
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return text
SE = "Selectra · 14 déc. 2026"; TNW = "The Next Web · 14 déc. 2026"; INV = "Investing.com · 14 déc. 2026"; GF = "GuruFocus · 14 déc. 2026"
KOG = "Reuters via KingOfGeek · 14 déc. 2026"; META = "Meta, résultats annuels 2025 (janv. 2026)"; EUN = "Euronews · 13 nov. 2026"
ZB = "Zonebourse / Boursorama · 14 déc. 2026"; EN = "Euronews · 14 déc. 2026"; ABC = "ABC Bourse · 14 déc. 2026"

t = T[0][0]
beat({"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "planté"))]},
     [{"type": "date", "text": "LUNDI 14 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 1},
      {"type": "news", "at_word": 0, "left": "PANNE MONDIALE", "right": "14 DÉC. 2026", "tag": "META",
       "headline": "Instagram, WhatsApp et Facebook coupés dans le monde entier", "highlight": "coupés dans le monde entier",
       "sub": f"{SE} · {TNW} · {INV}"}])
t = T[1][0]
beat(scr("1"),
     [{"type": "screen_counter", "kicker": "SIGNALEMENTS · INSTAGRAM · USA", "logo": "META", "value_from": 0, "value_to": 32900, "decimals": 0,
       "prefix": "+ ", "suffix": "", "color": "red", "pill": "EN 36 MINUTES · DOWNDETECTOR", "desc": f"pic vers 5 h 36, heure de Paris · {SE} · {TNW}"}])
t = T[2][0]
beat({"shots": [clip("2"), dict(clip("2b"), at_word=w(t, "vrai"))]},
     [{"type": "bigtitle", "lines": ["LE VRAI SUJET", "EST AILLEURS"], "at_word": w(t, "vrai")}])
t = T[3][0]
beat({"shots": [clip("3"), dict(clip("3b"), at_word=w(t, "5"))]},
     [{"type": "bigtitle", "lines": ["FRANCE : + DE 1 000", "SIGNALEMENTS"], "at_word": w(t, "000")},
      {"type": "source", "text": f"Instagram, dès 5 h du matin · Downdetector via {SE}"}])
t = T[4][0]
beat({"shots": [clip("4"), dict(clip("4b"), at_word=w(t, "tombé"))]},
     [{"type": "stock", "key": "META", "name": "Meta", "sub": "outils publicitaires en panne", "size": "big", "y": 1480, "at_word": w(t, "publicités")},
      {"type": "source", "text": f"Ads Manager et API marketing « en panne sévère » · {INV} · {GF} · {TNW}"}])
t = T[5][0]
beat({"shots": [clip("5"), dict(clip("5b"), at_word=w(t, "argent"))]},
     [{"type": "bigtitle", "lines": ["ET TON ARGENT", "DANS TOUT ÇA ?"], "at_word": w(t, "compte")}])
t = T[6][0]
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[7][0]
beat(scr("7"),
     [{"type": "screen_duo", "a": {"kicker": "PUBLICITÉ", "logo": "META", "value_to": 196, "decimals": 0, "prefix": "", "suffix": " Md$", "color": "gold", "desc": "revenus publicitaires 2025"},
       "b_at_word": w(t, "201"), "b": {"kicker": "CHIFFRE D'AFFAIRES TOTAL", "value_to": 201, "decimals": 0, "prefix": "", "suffix": " Md$", "color": "gold", "desc": f"{META}"}}])
t = T[8][0]
beat(scr("8"),
     [{"type": "screen_counter", "kicker": "CHIFFRE D'AFFAIRES DE META", "value_from": 0, "value_to": 23, "decimals": 0, "prefix": "≈ ", "suffix": " M$", "color": "gold",
       "pill": "PAR HEURE, EN MOYENNE", "desc": f"calcul : 201 Md$ ÷ 8 760 heures · {META}"}])
t = T[9][0]
beat({"shots": [clip("9"), dict(clip("9b"), at_word=w(t, "personnes"))]},
     [{"type": "bigtitle", "lines": ["3,58 MILLIARDS", "D'UTILISATEURS / JOUR"], "at_word": w(t, "3,58")},
      {"type": "source", "text": f"moyenne de décembre 2025 · {META}"}])
t = T[10][0]
beat({"shots": [clip("10"), dict(clip("10b"), at_word=w(t, "Outlook"))]},
     [{"type": "stock", "key": "MSFT", "name": "Microsoft", "sub": "panne mondiale le 13 novembre", "size": "big", "y": 1480, "at_word": w(t, "Microsoft")},
      {"type": "bigtitle", "lines": ["74 PAYS", "SANS OUTLOOK NI TEAMS"], "at_word": w(t, "74")},
      {"type": "source", "text": f"{EUN}"}])
t = T[11][0]
beat({"shots": [clip("11"), dict(clip("11b"), at_word=w(t, "suspendus"))]},
     [{"type": "tickers", "title": "UN MOIS, DEUX PANNES GÉANTES", "rows": [
         {"key": "MSFT", "name": "Microsoft", "pct": "13 nov.", "at_word": w(t, "danger"), "up": False},
         {"key": "META", "name": "Meta", "pct": "14 déc.", "at_word": w(t, "milliards"), "up": False}]},
      {"type": "source", "text": f"{EUN} · {SE} · {TNW}"}])
t = T[12][0]
beat({"shots": [clip("12"), dict(clip("1b"), at_word=w(t, "morceau"))]},
     [{"type": "bigtitle", "lines": ["TON ETF MONDE ?", "ILS SONT DEDANS"], "at_word": w(t, "ETF")},
      {"type": "source", "text": "Meta et Microsoft font partie des plus grosses capitalisations des indices mondiaux"}])
t = T[13][0]
beat(scr("13"),
     [{"type": "screen_counter", "kicker": "SIGNALEMENTS · INSTAGRAM · USA", "logo": "META", "value_from": 34000, "value_to": 400, "decimals": 0,
       "prefix": "", "suffix": "", "color": "gold", "pill": "À 8 H 31 · CAUSE TOUJOURS INCONNUE", "desc": f"≈ 34 000 au pic · {KOG} · {SE}"}])
t = T[14][0]
beat({"shots": [clip("14")]},
     [{"type": "date", "text": "CE SOIR · RÉSULTATS D'ORACLE", "at_word": 0},
      {"type": "stock", "key": "ORCL", "name": "Oracle", "sub": "résultats trimestriels ce lundi soir", "size": "big", "y": 1480, "at_word": w(t, "Oracle")},
      {"type": "source", "text": f"« la tech reste sous surveillance » · {ZB} · {EN} · {ABC}"}])
t = T[15][0]
beat(clip("15"), [{"type": "bigtitle", "lines": ["SIMPLE PANNE…", "OU TALON D'ACHILLE ?"], "at_word": 1}])
t = T[16][0]
beat({"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Panne mondiale chez Meta : ce que ça révèle", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
spec = {"id": EP, "date_label": "14 décembre 2026", "brand": "Invest Family Fr", "hook_type": "headline", "hook_formula": "personne n'en parle",
        "cta_angle": "Si tu veux comprendre avant les autres au lieu de subir", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://selectra.info/telecom/actualites/marche/panne-instagram-whatsapp-2026-facebook-meta",
                    "https://thenextweb.com/news/meta-outage-down-worldwide",
                    "https://www.investing.com/news/stock-market-news/metas-instagram-facebook-and-whatsapp-hit-by-widespread-outage-5084505",
                    "https://www.gurufocus.com/news/9254325/meta-meta-outage-disrupts-instagram-facebook-whatsapp-and-muse-ai",
                    "https://www.kingofgeek.com/2026/12/panne-instagram-whatsapp-facebook-meta-14-decembre-2026-retablissement/",
                    "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Fourth-Quarter-and-Full-Year-2025-Results/default.aspx",
                    "https://fr.euronews.com/2026/11/13/panne-mondiale-de-microsoft-outlook-et-teams-inaccessibles-dans-74-pays",
                    "https://www.boursorama.com/bourse/actualites/vers-une-fin-d-annee-compliquee-pour-les-marches-3a3154bb0c0acce903c0678686e90bda",
                    "https://fr.euronews.com/2026/12/14/les-bourses-europeennes-repartent-en-legere-hausse-tirees-par-les-banques-et-lauto",
                    "https://www.abcbourse.com/marches/cac-40-la-bourse-de-paris-en-hausse-la-tech-reste-sous-surveillance_707566"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
